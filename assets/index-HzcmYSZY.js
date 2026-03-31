(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))r(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const f of p.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function l(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function r(d){if(d.ep)return;d.ep=!0;const p=l(d);fetch(d.href,p)}})();var zc={exports:{}},ls={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rg;function Zx(){if(rg)return ls;rg=1;var a=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function l(r,d,p){var f=null;if(p!==void 0&&(f=""+p),d.key!==void 0&&(f=""+d.key),"key"in d){p={};for(var g in d)g!=="key"&&(p[g]=d[g])}else p=d;return d=p.ref,{$$typeof:a,type:r,key:f,ref:d!==void 0?d:null,props:p}}return ls.Fragment=s,ls.jsx=l,ls.jsxs=l,ls}var lg;function Jx(){return lg||(lg=1,zc.exports=Zx()),zc.exports}var N=Jx(),Oc={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cg;function Wx(){if(cg)return ne;cg=1;var a=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),f=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),y=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),w=Symbol.iterator;function C(S){return S===null||typeof S!="object"?null:(S=w&&S[w]||S["@@iterator"],typeof S=="function"?S:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,V={};function H(S,O,Y){this.props=S,this.context=O,this.refs=V,this.updater=Y||D}H.prototype.isReactComponent={},H.prototype.setState=function(S,O){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,O,"setState")},H.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function _(){}_.prototype=H.prototype;function B(S,O,Y){this.props=S,this.context=O,this.refs=V,this.updater=Y||D}var I=B.prototype=new _;I.constructor=B,L(I,H.prototype),I.isPureReactComponent=!0;var F=Array.isArray;function se(){}var $={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function ae(S,O,Y){var Z=Y.ref;return{$$typeof:a,type:S,key:O,ref:Z!==void 0?Z:null,props:Y}}function ee(S,O){return ae(S.type,O,S.props)}function ge(S){return typeof S=="object"&&S!==null&&S.$$typeof===a}function be(S){var O={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(Y){return O[Y]})}var We=/\/+/g;function _e(S,O){return typeof S=="object"&&S!==null&&S.key!=null?be(""+S.key):O.toString(36)}function Le(S){switch(S.status){case"fulfilled":return S.value;case"rejected":throw S.reason;default:switch(typeof S.status=="string"?S.then(se,se):(S.status="pending",S.then(function(O){S.status==="pending"&&(S.status="fulfilled",S.value=O)},function(O){S.status==="pending"&&(S.status="rejected",S.reason=O)})),S.status){case"fulfilled":return S.value;case"rejected":throw S.reason}}throw S}function j(S,O,Y,Z,oe){var de=typeof S;(de==="undefined"||de==="boolean")&&(S=null);var Te=!1;if(S===null)Te=!0;else switch(de){case"bigint":case"string":case"number":Te=!0;break;case"object":switch(S.$$typeof){case a:case s:Te=!0;break;case b:return Te=S._init,j(Te(S._payload),O,Y,Z,oe)}}if(Te)return oe=oe(S),Te=Z===""?"."+_e(S,0):Z,F(oe)?(Y="",Te!=null&&(Y=Te.replace(We,"$&/")+"/"),j(oe,O,Y,"",function(gn){return gn})):oe!=null&&(ge(oe)&&(oe=ee(oe,Y+(oe.key==null||S&&S.key===oe.key?"":(""+oe.key).replace(We,"$&/")+"/")+Te)),O.push(oe)),1;Te=0;var rt=Z===""?".":Z+":";if(F(S))for(var Ve=0;Ve<S.length;Ve++)Z=S[Ve],de=rt+_e(Z,Ve),Te+=j(Z,O,Y,de,oe);else if(Ve=C(S),typeof Ve=="function")for(S=Ve.call(S),Ve=0;!(Z=S.next()).done;)Z=Z.value,de=rt+_e(Z,Ve++),Te+=j(Z,O,Y,de,oe);else if(de==="object"){if(typeof S.then=="function")return j(Le(S),O,Y,Z,oe);throw O=String(S),Error("Objects are not valid as a React child (found: "+(O==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":O)+"). If you meant to render a collection of children, use an array instead.")}return Te}function G(S,O,Y){if(S==null)return S;var Z=[],oe=0;return j(S,Z,"","",function(de){return O.call(Y,de,oe++)}),Z}function X(S){if(S._status===-1){var O=S._result;O=O(),O.then(function(Y){(S._status===0||S._status===-1)&&(S._status=1,S._result=Y)},function(Y){(S._status===0||S._status===-1)&&(S._status=2,S._result=Y)}),S._status===-1&&(S._status=0,S._result=O)}if(S._status===1)return S._result.default;throw S._result}var le=typeof reportError=="function"?reportError:function(S){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var O=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof S=="object"&&S!==null&&typeof S.message=="string"?String(S.message):String(S),error:S});if(!window.dispatchEvent(O))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",S);return}console.error(S)},he={map:G,forEach:function(S,O,Y){G(S,function(){O.apply(this,arguments)},Y)},count:function(S){var O=0;return G(S,function(){O++}),O},toArray:function(S){return G(S,function(O){return O})||[]},only:function(S){if(!ge(S))throw Error("React.Children.only expected to receive a single React element child.");return S}};return ne.Activity=v,ne.Children=he,ne.Component=H,ne.Fragment=l,ne.Profiler=d,ne.PureComponent=B,ne.StrictMode=r,ne.Suspense=y,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$,ne.__COMPILER_RUNTIME={__proto__:null,c:function(S){return $.H.useMemoCache(S)}},ne.cache=function(S){return function(){return S.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(S,O,Y){if(S==null)throw Error("The argument must be a React element, but you passed "+S+".");var Z=L({},S.props),oe=S.key;if(O!=null)for(de in O.key!==void 0&&(oe=""+O.key),O)!W.call(O,de)||de==="key"||de==="__self"||de==="__source"||de==="ref"&&O.ref===void 0||(Z[de]=O[de]);var de=arguments.length-2;if(de===1)Z.children=Y;else if(1<de){for(var Te=Array(de),rt=0;rt<de;rt++)Te[rt]=arguments[rt+2];Z.children=Te}return ae(S.type,oe,Z)},ne.createContext=function(S){return S={$$typeof:f,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null},S.Provider=S,S.Consumer={$$typeof:p,_context:S},S},ne.createElement=function(S,O,Y){var Z,oe={},de=null;if(O!=null)for(Z in O.key!==void 0&&(de=""+O.key),O)W.call(O,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(oe[Z]=O[Z]);var Te=arguments.length-2;if(Te===1)oe.children=Y;else if(1<Te){for(var rt=Array(Te),Ve=0;Ve<Te;Ve++)rt[Ve]=arguments[Ve+2];oe.children=rt}if(S&&S.defaultProps)for(Z in Te=S.defaultProps,Te)oe[Z]===void 0&&(oe[Z]=Te[Z]);return ae(S,de,oe)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(S){return{$$typeof:g,render:S}},ne.isValidElement=ge,ne.lazy=function(S){return{$$typeof:b,_payload:{_status:-1,_result:S},_init:X}},ne.memo=function(S,O){return{$$typeof:m,type:S,compare:O===void 0?null:O}},ne.startTransition=function(S){var O=$.T,Y={};$.T=Y;try{var Z=S(),oe=$.S;oe!==null&&oe(Y,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(se,le)}catch(de){le(de)}finally{O!==null&&Y.types!==null&&(O.types=Y.types),$.T=O}},ne.unstable_useCacheRefresh=function(){return $.H.useCacheRefresh()},ne.use=function(S){return $.H.use(S)},ne.useActionState=function(S,O,Y){return $.H.useActionState(S,O,Y)},ne.useCallback=function(S,O){return $.H.useCallback(S,O)},ne.useContext=function(S){return $.H.useContext(S)},ne.useDebugValue=function(){},ne.useDeferredValue=function(S,O){return $.H.useDeferredValue(S,O)},ne.useEffect=function(S,O){return $.H.useEffect(S,O)},ne.useEffectEvent=function(S){return $.H.useEffectEvent(S)},ne.useId=function(){return $.H.useId()},ne.useImperativeHandle=function(S,O,Y){return $.H.useImperativeHandle(S,O,Y)},ne.useInsertionEffect=function(S,O){return $.H.useInsertionEffect(S,O)},ne.useLayoutEffect=function(S,O){return $.H.useLayoutEffect(S,O)},ne.useMemo=function(S,O){return $.H.useMemo(S,O)},ne.useOptimistic=function(S,O){return $.H.useOptimistic(S,O)},ne.useReducer=function(S,O,Y){return $.H.useReducer(S,O,Y)},ne.useRef=function(S){return $.H.useRef(S)},ne.useState=function(S){return $.H.useState(S)},ne.useSyncExternalStore=function(S,O,Y){return $.H.useSyncExternalStore(S,O,Y)},ne.useTransition=function(){return $.H.useTransition()},ne.version="19.2.4",ne}var dg;function Md(){return dg||(dg=1,Oc.exports=Wx()),Oc.exports}var P=Md(),Lc={exports:{}},cs={},Vc={exports:{}},Hc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ug;function $x(){return ug||(ug=1,(function(a){function s(j,G){var X=j.length;j.push(G);e:for(;0<X;){var le=X-1>>>1,he=j[le];if(0<d(he,G))j[le]=G,j[X]=he,X=le;else break e}}function l(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var G=j[0],X=j.pop();if(X!==G){j[0]=X;e:for(var le=0,he=j.length,S=he>>>1;le<S;){var O=2*(le+1)-1,Y=j[O],Z=O+1,oe=j[Z];if(0>d(Y,X))Z<he&&0>d(oe,Y)?(j[le]=oe,j[Z]=X,le=Z):(j[le]=Y,j[O]=X,le=O);else if(Z<he&&0>d(oe,X))j[le]=oe,j[Z]=X,le=Z;else break e}}return G}function d(j,G){var X=j.sortIndex-G.sortIndex;return X!==0?X:j.id-G.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;a.unstable_now=function(){return p.now()}}else{var f=Date,g=f.now();a.unstable_now=function(){return f.now()-g}}var y=[],m=[],b=1,v=null,w=3,C=!1,D=!1,L=!1,V=!1,H=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function I(j){for(var G=l(m);G!==null;){if(G.callback===null)r(m);else if(G.startTime<=j)r(m),G.sortIndex=G.expirationTime,s(y,G);else break;G=l(m)}}function F(j){if(L=!1,I(j),!D)if(l(y)!==null)D=!0,se||(se=!0,be());else{var G=l(m);G!==null&&Le(F,G.startTime-j)}}var se=!1,$=-1,W=5,ae=-1;function ee(){return V?!0:!(a.unstable_now()-ae<W)}function ge(){if(V=!1,se){var j=a.unstable_now();ae=j;var G=!0;try{e:{D=!1,L&&(L=!1,_($),$=-1),C=!0;var X=w;try{t:{for(I(j),v=l(y);v!==null&&!(v.expirationTime>j&&ee());){var le=v.callback;if(typeof le=="function"){v.callback=null,w=v.priorityLevel;var he=le(v.expirationTime<=j);if(j=a.unstable_now(),typeof he=="function"){v.callback=he,I(j),G=!0;break t}v===l(y)&&r(y),I(j)}else r(y);v=l(y)}if(v!==null)G=!0;else{var S=l(m);S!==null&&Le(F,S.startTime-j),G=!1}}break e}finally{v=null,w=X,C=!1}G=void 0}}finally{G?be():se=!1}}}var be;if(typeof B=="function")be=function(){B(ge)};else if(typeof MessageChannel<"u"){var We=new MessageChannel,_e=We.port2;We.port1.onmessage=ge,be=function(){_e.postMessage(null)}}else be=function(){H(ge,0)};function Le(j,G){$=H(function(){j(a.unstable_now())},G)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(j){j.callback=null},a.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<j?Math.floor(1e3/j):5},a.unstable_getCurrentPriorityLevel=function(){return w},a.unstable_next=function(j){switch(w){case 1:case 2:case 3:var G=3;break;default:G=w}var X=w;w=G;try{return j()}finally{w=X}},a.unstable_requestPaint=function(){V=!0},a.unstable_runWithPriority=function(j,G){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var X=w;w=j;try{return G()}finally{w=X}},a.unstable_scheduleCallback=function(j,G,X){var le=a.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?le+X:le):X=le,j){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=X+he,j={id:b++,callback:G,priorityLevel:j,startTime:X,expirationTime:he,sortIndex:-1},X>le?(j.sortIndex=X,s(m,j),l(y)===null&&j===l(m)&&(L?(_($),$=-1):L=!0,Le(F,X-le))):(j.sortIndex=he,s(y,j),D||C||(D=!0,se||(se=!0,be()))),j},a.unstable_shouldYield=ee,a.unstable_wrapCallback=function(j){var G=w;return function(){var X=w;w=G;try{return j.apply(this,arguments)}finally{w=X}}}})(Hc)),Hc}var fg;function e0(){return fg||(fg=1,Vc.exports=$x()),Vc.exports}var Bc={exports:{}},ot={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pg;function t0(){if(pg)return ot;pg=1;var a=Md();function s(y){var m="https://react.dev/errors/"+y;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)m+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+y+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(){}var r={d:{f:l,r:function(){throw Error(s(522))},D:l,C:l,L:l,m:l,X:l,S:l,M:l},p:0,findDOMNode:null},d=Symbol.for("react.portal");function p(y,m,b){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:v==null?null:""+v,children:y,containerInfo:m,implementation:b}}var f=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(y,m){if(y==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,ot.createPortal=function(y,m){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(s(299));return p(y,m,null,b)},ot.flushSync=function(y){var m=f.T,b=r.p;try{if(f.T=null,r.p=2,y)return y()}finally{f.T=m,r.p=b,r.d.f()}},ot.preconnect=function(y,m){typeof y=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(y,m))},ot.prefetchDNS=function(y){typeof y=="string"&&r.d.D(y)},ot.preinit=function(y,m){if(typeof y=="string"&&m&&typeof m.as=="string"){var b=m.as,v=g(b,m.crossOrigin),w=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;b==="style"?r.d.S(y,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:w,fetchPriority:C}):b==="script"&&r.d.X(y,{crossOrigin:v,integrity:w,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},ot.preinitModule=function(y,m){if(typeof y=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var b=g(m.as,m.crossOrigin);r.d.M(y,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&r.d.M(y)},ot.preload=function(y,m){if(typeof y=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var b=m.as,v=g(b,m.crossOrigin);r.d.L(y,b,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},ot.preloadModule=function(y,m){if(typeof y=="string")if(m){var b=g(m.as,m.crossOrigin);r.d.m(y,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else r.d.m(y)},ot.requestFormReset=function(y){r.d.r(y)},ot.unstable_batchedUpdates=function(y,m){return y(m)},ot.useFormState=function(y,m,b){return f.H.useFormState(y,m,b)},ot.useFormStatus=function(){return f.H.useHostTransitionStatus()},ot.version="19.2.4",ot}var mg;function i0(){if(mg)return Bc.exports;mg=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(s){console.error(s)}}return a(),Bc.exports=t0(),Bc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gg;function a0(){if(gg)return cs;gg=1;var a=e0(),s=Md(),l=i0();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){var t=e,i=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(i=t.return),e=t.return;while(e)}return t.tag===3?i:null}function f(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function g(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function y(e){if(p(e)!==e)throw Error(r(188))}function m(e){var t=e.alternate;if(!t){if(t=p(e),t===null)throw Error(r(188));return t!==e?null:e}for(var i=e,n=t;;){var o=i.return;if(o===null)break;var c=o.alternate;if(c===null){if(n=o.return,n!==null){i=n;continue}break}if(o.child===c.child){for(c=o.child;c;){if(c===i)return y(o),e;if(c===n)return y(o),t;c=c.sibling}throw Error(r(188))}if(i.return!==n.return)i=o,n=c;else{for(var u=!1,h=o.child;h;){if(h===i){u=!0,i=o,n=c;break}if(h===n){u=!0,n=o,i=c;break}h=h.sibling}if(!u){for(h=c.child;h;){if(h===i){u=!0,i=c,n=o;break}if(h===n){u=!0,n=c,i=o;break}h=h.sibling}if(!u)throw Error(r(189))}}if(i.alternate!==n)throw Error(r(190))}if(i.tag!==3)throw Error(r(188));return i.stateNode.current===i?e:t}function b(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=b(e),t!==null)return t;e=e.sibling}return null}var v=Object.assign,w=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),D=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),V=Symbol.for("react.strict_mode"),H=Symbol.for("react.profiler"),_=Symbol.for("react.consumer"),B=Symbol.for("react.context"),I=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),$=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),ae=Symbol.for("react.activity"),ee=Symbol.for("react.memo_cache_sentinel"),ge=Symbol.iterator;function be(e){return e===null||typeof e!="object"?null:(e=ge&&e[ge]||e["@@iterator"],typeof e=="function"?e:null)}var We=Symbol.for("react.client.reference");function _e(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===We?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case L:return"Fragment";case H:return"Profiler";case V:return"StrictMode";case F:return"Suspense";case se:return"SuspenseList";case ae:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case D:return"Portal";case B:return e.displayName||"Context";case _:return(e._context.displayName||"Context")+".Consumer";case I:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $:return t=e.displayName||null,t!==null?t:_e(e.type)||"Memo";case W:t=e._payload,e=e._init;try{return _e(e(t))}catch{}}return null}var Le=Array.isArray,j=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X={pending:!1,data:null,method:null,action:null},le=[],he=-1;function S(e){return{current:e}}function O(e){0>he||(e.current=le[he],le[he]=null,he--)}function Y(e,t){he++,le[he]=e.current,e.current=t}var Z=S(null),oe=S(null),de=S(null),Te=S(null);function rt(e,t){switch(Y(de,t),Y(oe,e),Y(Z,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Rm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Rm(t),e=Dm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}O(Z),Y(Z,e)}function Ve(){O(Z),O(oe),O(de)}function gn(e){e.memoizedState!==null&&Y(Te,e);var t=Z.current,i=Dm(t,e.type);t!==i&&(Y(oe,e),Y(Z,i))}function Cs(e){oe.current===e&&(O(Z),O(oe)),Te.current===e&&(O(Te),ns._currentValue=X)}var yr,su;function Zi(e){if(yr===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);yr=t&&t[1]||"",su=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yr+e+su}var br=!1;function vr(e,t){if(!e||br)return"";br=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(R){var M=R}Reflect.construct(e,[],z)}else{try{z.call()}catch(R){M=R}e.call(z.prototype)}}else{try{throw Error()}catch(R){M=R}(z=e())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(R){if(R&&M&&typeof R.stack=="string")return[R.stack,M.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=n.DetermineComponentFrameRoot(),u=c[0],h=c[1];if(u&&h){var x=u.split(`
`),E=h.split(`
`);for(o=n=0;n<x.length&&!x[n].includes("DetermineComponentFrameRoot");)n++;for(;o<E.length&&!E[o].includes("DetermineComponentFrameRoot");)o++;if(n===x.length||o===E.length)for(n=x.length-1,o=E.length-1;1<=n&&0<=o&&x[n]!==E[o];)o--;for(;1<=n&&0<=o;n--,o--)if(x[n]!==E[o]){if(n!==1||o!==1)do if(n--,o--,0>o||x[n]!==E[o]){var U=`
`+x[n].replace(" at new "," at ");return e.displayName&&U.includes("<anonymous>")&&(U=U.replace("<anonymous>",e.displayName)),U}while(1<=n&&0<=o);break}}}finally{br=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?Zi(i):""}function Ab(e,t){switch(e.tag){case 26:case 27:case 5:return Zi(e.type);case 16:return Zi("Lazy");case 13:return e.child!==t&&t!==null?Zi("Suspense Fallback"):Zi("Suspense");case 19:return Zi("SuspenseList");case 0:case 15:return vr(e.type,!1);case 11:return vr(e.type.render,!1);case 1:return vr(e.type,!0);case 31:return Zi("Activity");default:return""}}function ou(e){try{var t="",i=null;do t+=Ab(e,i),i=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var xr=Object.prototype.hasOwnProperty,wr=a.unstable_scheduleCallback,Tr=a.unstable_cancelCallback,Eb=a.unstable_shouldYield,Mb=a.unstable_requestPaint,bt=a.unstable_now,Rb=a.unstable_getCurrentPriorityLevel,ru=a.unstable_ImmediatePriority,lu=a.unstable_UserBlockingPriority,Ns=a.unstable_NormalPriority,Db=a.unstable_LowPriority,cu=a.unstable_IdlePriority,jb=a.log,Ub=a.unstable_setDisableYieldValue,hn=null,vt=null;function vi(e){if(typeof jb=="function"&&Ub(e),vt&&typeof vt.setStrictMode=="function")try{vt.setStrictMode(hn,e)}catch{}}var xt=Math.clz32?Math.clz32:Ob,qb=Math.log,zb=Math.LN2;function Ob(e){return e>>>=0,e===0?32:31-(qb(e)/zb|0)|0}var As=256,Es=262144,Ms=4194304;function Ji(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Rs(e,t,i){var n=e.pendingLanes;if(n===0)return 0;var o=0,c=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var h=n&134217727;return h!==0?(n=h&~c,n!==0?o=Ji(n):(u&=h,u!==0?o=Ji(u):i||(i=h&~e,i!==0&&(o=Ji(i))))):(h=n&~c,h!==0?o=Ji(h):u!==0?o=Ji(u):i||(i=n&~e,i!==0&&(o=Ji(i)))),o===0?0:t!==0&&t!==o&&(t&c)===0&&(c=o&-o,i=t&-t,c>=i||c===32&&(i&4194048)!==0)?t:o}function yn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Lb(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function du(){var e=Ms;return Ms<<=1,(Ms&62914560)===0&&(Ms=4194304),e}function Sr(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function bn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Vb(e,t,i,n,o,c){var u=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var h=e.entanglements,x=e.expirationTimes,E=e.hiddenUpdates;for(i=u&~i;0<i;){var U=31-xt(i),z=1<<U;h[U]=0,x[U]=-1;var M=E[U];if(M!==null)for(E[U]=null,U=0;U<M.length;U++){var R=M[U];R!==null&&(R.lane&=-536870913)}i&=~z}n!==0&&uu(e,n,0),c!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=c&~(u&~t))}function uu(e,t,i){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-xt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|i&261930}function fu(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var n=31-xt(i),o=1<<n;o&t|e[n]&t&&(e[n]|=t),i&=~o}}function pu(e,t){var i=t&-t;return i=(i&42)!==0?1:kr(i),(i&(e.suspendedLanes|t))!==0?0:i}function kr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Cr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function mu(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:eg(e.type))}function gu(e,t){var i=G.p;try{return G.p=e,t()}finally{G.p=i}}var xi=Math.random().toString(36).slice(2),$e="__reactFiber$"+xi,ut="__reactProps$"+xi,wa="__reactContainer$"+xi,Nr="__reactEvents$"+xi,Hb="__reactListeners$"+xi,Bb="__reactHandles$"+xi,hu="__reactResources$"+xi,vn="__reactMarker$"+xi;function Ar(e){delete e[$e],delete e[ut],delete e[Nr],delete e[Hb],delete e[Bb]}function Ta(e){var t=e[$e];if(t)return t;for(var i=e.parentNode;i;){if(t=i[wa]||i[$e]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=Vm(e);e!==null;){if(i=e[$e])return i;e=Vm(e)}return t}e=i,i=e.parentNode}return null}function Sa(e){if(e=e[$e]||e[wa]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function xn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(r(33))}function ka(e){var t=e[hu];return t||(t=e[hu]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Ze(e){e[vn]=!0}var yu=new Set,bu={};function Wi(e,t){Ca(e,t),Ca(e+"Capture",t)}function Ca(e,t){for(bu[e]=t,e=0;e<t.length;e++)yu.add(t[e])}var _b=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vu={},xu={};function Pb(e){return xr.call(xu,e)?!0:xr.call(vu,e)?!1:_b.test(e)?xu[e]=!0:(vu[e]=!0,!1)}function Ds(e,t,i){if(Pb(t))if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+i)}}function js(e,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+i)}}function ti(e,t,i,n){if(n===null)e.removeAttribute(i);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(t,i,""+n)}}function Mt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function wu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ib(e,t,i){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,c=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(u){i=""+u,c.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(u){i=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Er(e){if(!e._valueTracker){var t=wu(e)?"checked":"value";e._valueTracker=Ib(e,t,""+e[t])}}function Tu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),n="";return e&&(n=wu(e)?e.checked?"true":"false":e.value),e=n,e!==i?(t.setValue(e),!0):!1}function Us(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Gb=/[\n"\\]/g;function Rt(e){return e.replace(Gb,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Mr(e,t,i,n,o,c,u,h){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Mt(t)):e.value!==""+Mt(t)&&(e.value=""+Mt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?Rr(e,u,Mt(t)):i!=null?Rr(e,u,Mt(i)):n!=null&&e.removeAttribute("value"),o==null&&c!=null&&(e.defaultChecked=!!c),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?e.name=""+Mt(h):e.removeAttribute("name")}function Su(e,t,i,n,o,c,u,h){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.type=c),t!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||t!=null)){Er(e);return}i=i!=null?""+Mt(i):"",t=t!=null?""+Mt(t):i,h||t===e.value||(e.value=t),e.defaultValue=t}n=n??o,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=h?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),Er(e)}function Rr(e,t,i){t==="number"&&Us(e.ownerDocument)===e||e.defaultValue===""+i||(e.defaultValue=""+i)}function Na(e,t,i,n){if(e=e.options,t){t={};for(var o=0;o<i.length;o++)t["$"+i[o]]=!0;for(i=0;i<e.length;i++)o=t.hasOwnProperty("$"+e[i].value),e[i].selected!==o&&(e[i].selected=o),o&&n&&(e[i].defaultSelected=!0)}else{for(i=""+Mt(i),t=null,o=0;o<e.length;o++){if(e[o].value===i){e[o].selected=!0,n&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function ku(e,t,i){if(t!=null&&(t=""+Mt(t),t!==e.value&&(e.value=t),i==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=i!=null?""+Mt(i):""}function Cu(e,t,i,n){if(t==null){if(n!=null){if(i!=null)throw Error(r(92));if(Le(n)){if(1<n.length)throw Error(r(93));n=n[0]}i=n}i==null&&(i=""),t=i}i=Mt(t),e.defaultValue=i,n=e.textContent,n===i&&n!==""&&n!==null&&(e.value=n),Er(e)}function Aa(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var Yb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nu(e,t,i){var n=t.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,i):typeof i!="number"||i===0||Yb.has(t)?t==="float"?e.cssFloat=i:e[t]=(""+i).trim():e[t]=i+"px"}function Au(e,t,i){if(t!=null&&typeof t!="object")throw Error(r(62));if(e=e.style,i!=null){for(var n in i)!i.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var o in t)n=t[o],t.hasOwnProperty(o)&&i[o]!==n&&Nu(e,o,n)}else for(var c in t)t.hasOwnProperty(c)&&Nu(e,c,t[c])}function Dr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Fb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qs(e){return Fb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ii(){}var jr=null;function Ur(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ea=null,Ma=null;function Eu(e){var t=Sa(e);if(t&&(e=t.stateNode)){var i=e[ut]||null;e:switch(e=t.stateNode,t.type){case"input":if(Mr(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+Rt(""+t)+'"][type="radio"]'),t=0;t<i.length;t++){var n=i[t];if(n!==e&&n.form===e.form){var o=n[ut]||null;if(!o)throw Error(r(90));Mr(n,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(t=0;t<i.length;t++)n=i[t],n.form===e.form&&Tu(n)}break e;case"textarea":ku(e,i.value,i.defaultValue);break e;case"select":t=i.value,t!=null&&Na(e,!!i.multiple,t,!1)}}}var qr=!1;function Mu(e,t,i){if(qr)return e(t,i);qr=!0;try{var n=e(t);return n}finally{if(qr=!1,(Ea!==null||Ma!==null)&&(To(),Ea&&(t=Ea,e=Ma,Ma=Ea=null,Eu(t),e)))for(t=0;t<e.length;t++)Eu(e[t])}}function wn(e,t){var i=e.stateNode;if(i===null)return null;var n=i[ut]||null;if(n===null)return null;i=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(r(231,t,typeof i));return i}var ai=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zr=!1;if(ai)try{var Tn={};Object.defineProperty(Tn,"passive",{get:function(){zr=!0}}),window.addEventListener("test",Tn,Tn),window.removeEventListener("test",Tn,Tn)}catch{zr=!1}var wi=null,Or=null,zs=null;function Ru(){if(zs)return zs;var e,t=Or,i=t.length,n,o="value"in wi?wi.value:wi.textContent,c=o.length;for(e=0;e<i&&t[e]===o[e];e++);var u=i-e;for(n=1;n<=u&&t[i-n]===o[c-n];n++);return zs=o.slice(e,1<n?1-n:void 0)}function Os(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ls(){return!0}function Du(){return!1}function ft(e){function t(i,n,o,c,u){this._reactName=i,this._targetInst=o,this.type=n,this.nativeEvent=c,this.target=u,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(i=e[h],this[h]=i?i(c):c[h]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ls:Du,this.isPropagationStopped=Du,this}return v(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Ls)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Ls)},persist:function(){},isPersistent:Ls}),t}var $i={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vs=ft($i),Sn=v({},$i,{view:0,detail:0}),Qb=ft(Sn),Lr,Vr,kn,Hs=v({},Sn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Br,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kn&&(kn&&e.type==="mousemove"?(Lr=e.screenX-kn.screenX,Vr=e.screenY-kn.screenY):Vr=Lr=0,kn=e),Lr)},movementY:function(e){return"movementY"in e?e.movementY:Vr}}),ju=ft(Hs),Kb=v({},Hs,{dataTransfer:0}),Zb=ft(Kb),Jb=v({},Sn,{relatedTarget:0}),Hr=ft(Jb),Wb=v({},$i,{animationName:0,elapsedTime:0,pseudoElement:0}),$b=ft(Wb),ev=v({},$i,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),tv=ft(ev),iv=v({},$i,{data:0}),Uu=ft(iv),av={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ov(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=sv[e])?!!t[e]:!1}function Br(){return ov}var rv=v({},Sn,{key:function(e){if(e.key){var t=av[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Os(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?nv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Br,charCode:function(e){return e.type==="keypress"?Os(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Os(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),lv=ft(rv),cv=v({},Hs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qu=ft(cv),dv=v({},Sn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Br}),uv=ft(dv),fv=v({},$i,{propertyName:0,elapsedTime:0,pseudoElement:0}),pv=ft(fv),mv=v({},Hs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gv=ft(mv),hv=v({},$i,{newState:0,oldState:0}),yv=ft(hv),bv=[9,13,27,32],_r=ai&&"CompositionEvent"in window,Cn=null;ai&&"documentMode"in document&&(Cn=document.documentMode);var vv=ai&&"TextEvent"in window&&!Cn,zu=ai&&(!_r||Cn&&8<Cn&&11>=Cn),Ou=" ",Lu=!1;function Vu(e,t){switch(e){case"keyup":return bv.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ra=!1;function xv(e,t){switch(e){case"compositionend":return Hu(t);case"keypress":return t.which!==32?null:(Lu=!0,Ou);case"textInput":return e=t.data,e===Ou&&Lu?null:e;default:return null}}function wv(e,t){if(Ra)return e==="compositionend"||!_r&&Vu(e,t)?(e=Ru(),zs=Or=wi=null,Ra=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return zu&&t.locale!=="ko"?null:t.data;default:return null}}var Tv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Tv[e.type]:t==="textarea"}function _u(e,t,i,n){Ea?Ma?Ma.push(n):Ma=[n]:Ea=n,t=Mo(t,"onChange"),0<t.length&&(i=new Vs("onChange","change",null,i,n),e.push({event:i,listeners:t}))}var Nn=null,An=null;function Sv(e){km(e,0)}function Bs(e){var t=xn(e);if(Tu(t))return e}function Pu(e,t){if(e==="change")return t}var Iu=!1;if(ai){var Pr;if(ai){var Ir="oninput"in document;if(!Ir){var Gu=document.createElement("div");Gu.setAttribute("oninput","return;"),Ir=typeof Gu.oninput=="function"}Pr=Ir}else Pr=!1;Iu=Pr&&(!document.documentMode||9<document.documentMode)}function Yu(){Nn&&(Nn.detachEvent("onpropertychange",Xu),An=Nn=null)}function Xu(e){if(e.propertyName==="value"&&Bs(An)){var t=[];_u(t,An,e,Ur(e)),Mu(Sv,t)}}function kv(e,t,i){e==="focusin"?(Yu(),Nn=t,An=i,Nn.attachEvent("onpropertychange",Xu)):e==="focusout"&&Yu()}function Cv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bs(An)}function Nv(e,t){if(e==="click")return Bs(t)}function Av(e,t){if(e==="input"||e==="change")return Bs(t)}function Ev(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var wt=typeof Object.is=="function"?Object.is:Ev;function En(e,t){if(wt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),n=Object.keys(t);if(i.length!==n.length)return!1;for(n=0;n<i.length;n++){var o=i[n];if(!xr.call(t,o)||!wt(e[o],t[o]))return!1}return!0}function Fu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qu(e,t){var i=Fu(e);e=0;for(var n;i;){if(i.nodeType===3){if(n=e+i.textContent.length,e<=t&&n>=t)return{node:i,offset:t-e};e=n}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Fu(i)}}function Ku(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ku(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Zu(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Us(e.document);t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=Us(e.document)}return t}function Gr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Mv=ai&&"documentMode"in document&&11>=document.documentMode,Da=null,Yr=null,Mn=null,Xr=!1;function Ju(e,t,i){var n=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Xr||Da==null||Da!==Us(n)||(n=Da,"selectionStart"in n&&Gr(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Mn&&En(Mn,n)||(Mn=n,n=Mo(Yr,"onSelect"),0<n.length&&(t=new Vs("onSelect","select",null,t,i),e.push({event:t,listeners:n}),t.target=Da)))}function ea(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var ja={animationend:ea("Animation","AnimationEnd"),animationiteration:ea("Animation","AnimationIteration"),animationstart:ea("Animation","AnimationStart"),transitionrun:ea("Transition","TransitionRun"),transitionstart:ea("Transition","TransitionStart"),transitioncancel:ea("Transition","TransitionCancel"),transitionend:ea("Transition","TransitionEnd")},Fr={},Wu={};ai&&(Wu=document.createElement("div").style,"AnimationEvent"in window||(delete ja.animationend.animation,delete ja.animationiteration.animation,delete ja.animationstart.animation),"TransitionEvent"in window||delete ja.transitionend.transition);function ta(e){if(Fr[e])return Fr[e];if(!ja[e])return e;var t=ja[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in Wu)return Fr[e]=t[i];return e}var $u=ta("animationend"),ef=ta("animationiteration"),tf=ta("animationstart"),Rv=ta("transitionrun"),Dv=ta("transitionstart"),jv=ta("transitioncancel"),af=ta("transitionend"),nf=new Map,Qr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qr.push("scrollEnd");function _t(e,t){nf.set(e,t),Wi(t,[e])}var _s=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Dt=[],Ua=0,Kr=0;function Ps(){for(var e=Ua,t=Kr=Ua=0;t<e;){var i=Dt[t];Dt[t++]=null;var n=Dt[t];Dt[t++]=null;var o=Dt[t];Dt[t++]=null;var c=Dt[t];if(Dt[t++]=null,n!==null&&o!==null){var u=n.pending;u===null?o.next=o:(o.next=u.next,u.next=o),n.pending=o}c!==0&&sf(i,o,c)}}function Is(e,t,i,n){Dt[Ua++]=e,Dt[Ua++]=t,Dt[Ua++]=i,Dt[Ua++]=n,Kr|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Zr(e,t,i,n){return Is(e,t,i,n),Gs(e)}function ia(e,t){return Is(e,null,null,t),Gs(e)}function sf(e,t,i){e.lanes|=i;var n=e.alternate;n!==null&&(n.lanes|=i);for(var o=!1,c=e.return;c!==null;)c.childLanes|=i,n=c.alternate,n!==null&&(n.childLanes|=i),c.tag===22&&(e=c.stateNode,e===null||e._visibility&1||(o=!0)),e=c,c=c.return;return e.tag===3?(c=e.stateNode,o&&t!==null&&(o=31-xt(i),e=c.hiddenUpdates,n=e[o],n===null?e[o]=[t]:n.push(t),t.lane=i|536870912),c):null}function Gs(e){if(50<Jn)throw Jn=0,sc=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var qa={};function Uv(e,t,i,n){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Tt(e,t,i,n){return new Uv(e,t,i,n)}function Jr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ni(e,t){var i=e.alternate;return i===null?(i=Tt(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&65011712,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function of(e,t){e.flags&=65011714;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,t=i.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ys(e,t,i,n,o,c){var u=0;if(n=e,typeof e=="function")Jr(e)&&(u=1);else if(typeof e=="string")u=Vx(e,i,Z.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ae:return e=Tt(31,i,t,o),e.elementType=ae,e.lanes=c,e;case L:return aa(i.children,o,c,t);case V:u=8,o|=24;break;case H:return e=Tt(12,i,t,o|2),e.elementType=H,e.lanes=c,e;case F:return e=Tt(13,i,t,o),e.elementType=F,e.lanes=c,e;case se:return e=Tt(19,i,t,o),e.elementType=se,e.lanes=c,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case B:u=10;break e;case _:u=9;break e;case I:u=11;break e;case $:u=14;break e;case W:u=16,n=null;break e}u=29,i=Error(r(130,e===null?"null":typeof e,"")),n=null}return t=Tt(u,i,t,o),t.elementType=e,t.type=n,t.lanes=c,t}function aa(e,t,i,n){return e=Tt(7,e,n,t),e.lanes=i,e}function Wr(e,t,i){return e=Tt(6,e,null,t),e.lanes=i,e}function rf(e){var t=Tt(18,null,null,0);return t.stateNode=e,t}function $r(e,t,i){return t=Tt(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var lf=new WeakMap;function jt(e,t){if(typeof e=="object"&&e!==null){var i=lf.get(e);return i!==void 0?i:(t={value:e,source:t,stack:ou(t)},lf.set(e,t),t)}return{value:e,source:t,stack:ou(t)}}var za=[],Oa=0,Xs=null,Rn=0,Ut=[],qt=0,Ti=null,Ft=1,Qt="";function si(e,t){za[Oa++]=Rn,za[Oa++]=Xs,Xs=e,Rn=t}function cf(e,t,i){Ut[qt++]=Ft,Ut[qt++]=Qt,Ut[qt++]=Ti,Ti=e;var n=Ft;e=Qt;var o=32-xt(n)-1;n&=~(1<<o),i+=1;var c=32-xt(t)+o;if(30<c){var u=o-o%5;c=(n&(1<<u)-1).toString(32),n>>=u,o-=u,Ft=1<<32-xt(t)+o|i<<o|n,Qt=c+e}else Ft=1<<c|i<<o|n,Qt=e}function el(e){e.return!==null&&(si(e,1),cf(e,1,0))}function tl(e){for(;e===Xs;)Xs=za[--Oa],za[Oa]=null,Rn=za[--Oa],za[Oa]=null;for(;e===Ti;)Ti=Ut[--qt],Ut[qt]=null,Qt=Ut[--qt],Ut[qt]=null,Ft=Ut[--qt],Ut[qt]=null}function df(e,t){Ut[qt++]=Ft,Ut[qt++]=Qt,Ut[qt++]=Ti,Ft=t.id,Qt=t.overflow,Ti=e}var et=null,Re=null,ye=!1,Si=null,zt=!1,il=Error(r(519));function ki(e){var t=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Dn(jt(t,e)),il}function uf(e){var t=e.stateNode,i=e.type,n=e.memoizedProps;switch(t[$e]=e,t[ut]=n,i){case"dialog":fe("cancel",t),fe("close",t);break;case"iframe":case"object":case"embed":fe("load",t);break;case"video":case"audio":for(i=0;i<$n.length;i++)fe($n[i],t);break;case"source":fe("error",t);break;case"img":case"image":case"link":fe("error",t),fe("load",t);break;case"details":fe("toggle",t);break;case"input":fe("invalid",t),Su(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":fe("invalid",t);break;case"textarea":fe("invalid",t),Cu(t,n.value,n.defaultValue,n.children)}i=n.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||t.textContent===""+i||n.suppressHydrationWarning===!0||Em(t.textContent,i)?(n.popover!=null&&(fe("beforetoggle",t),fe("toggle",t)),n.onScroll!=null&&fe("scroll",t),n.onScrollEnd!=null&&fe("scrollend",t),n.onClick!=null&&(t.onclick=ii),t=!0):t=!1,t||ki(e,!0)}function ff(e){for(et=e.return;et;)switch(et.tag){case 5:case 31:case 13:zt=!1;return;case 27:case 3:zt=!0;return;default:et=et.return}}function La(e){if(e!==et)return!1;if(!ye)return ff(e),ye=!0,!1;var t=e.tag,i;if((i=t!==3&&t!==27)&&((i=t===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||xc(e.type,e.memoizedProps)),i=!i),i&&Re&&ki(e),ff(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Re=Lm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Re=Lm(e)}else t===27?(t=Re,Vi(e.type)?(e=Cc,Cc=null,Re=e):Re=t):Re=et?Lt(e.stateNode.nextSibling):null;return!0}function na(){Re=et=null,ye=!1}function al(){var e=Si;return e!==null&&(ht===null?ht=e:ht.push.apply(ht,e),Si=null),e}function Dn(e){Si===null?Si=[e]:Si.push(e)}var nl=S(null),sa=null,oi=null;function Ci(e,t,i){Y(nl,t._currentValue),t._currentValue=i}function ri(e){e._currentValue=nl.current,O(nl)}function sl(e,t,i){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===i)break;e=e.return}}function ol(e,t,i,n){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var c=o.dependencies;if(c!==null){var u=o.child;c=c.firstContext;e:for(;c!==null;){var h=c;c=o;for(var x=0;x<t.length;x++)if(h.context===t[x]){c.lanes|=i,h=c.alternate,h!==null&&(h.lanes|=i),sl(c.return,i,e),n||(u=null);break e}c=h.next}}else if(o.tag===18){if(u=o.return,u===null)throw Error(r(341));u.lanes|=i,c=u.alternate,c!==null&&(c.lanes|=i),sl(u,i,e),u=null}else u=o.child;if(u!==null)u.return=o;else for(u=o;u!==null;){if(u===e){u=null;break}if(o=u.sibling,o!==null){o.return=u.return,u=o;break}u=u.return}o=u}}function Va(e,t,i,n){e=null;for(var o=t,c=!1;o!==null;){if(!c){if((o.flags&524288)!==0)c=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var u=o.alternate;if(u===null)throw Error(r(387));if(u=u.memoizedProps,u!==null){var h=o.type;wt(o.pendingProps.value,u.value)||(e!==null?e.push(h):e=[h])}}else if(o===Te.current){if(u=o.alternate,u===null)throw Error(r(387));u.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push(ns):e=[ns])}o=o.return}e!==null&&ol(t,e,i,n),t.flags|=262144}function Fs(e){for(e=e.firstContext;e!==null;){if(!wt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function oa(e){sa=e,oi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function tt(e){return pf(sa,e)}function Qs(e,t){return sa===null&&oa(e),pf(e,t)}function pf(e,t){var i=t._currentValue;if(t={context:t,memoizedValue:i,next:null},oi===null){if(e===null)throw Error(r(308));oi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else oi=oi.next=t;return i}var qv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(i,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(i){return i()})}},zv=a.unstable_scheduleCallback,Ov=a.unstable_NormalPriority,Pe={$$typeof:B,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rl(){return{controller:new qv,data:new Map,refCount:0}}function jn(e){e.refCount--,e.refCount===0&&zv(Ov,function(){e.controller.abort()})}var Un=null,ll=0,Ha=0,Ba=null;function Lv(e,t){if(Un===null){var i=Un=[];ll=0,Ha=uc(),Ba={status:"pending",value:void 0,then:function(n){i.push(n)}}}return ll++,t.then(mf,mf),t}function mf(){if(--ll===0&&Un!==null){Ba!==null&&(Ba.status="fulfilled");var e=Un;Un=null,Ha=0,Ba=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Vv(e,t){var i=[],n={status:"pending",value:null,reason:null,then:function(o){i.push(o)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var o=0;o<i.length;o++)(0,i[o])(t)},function(o){for(n.status="rejected",n.reason=o,o=0;o<i.length;o++)(0,i[o])(void 0)}),n}var gf=j.S;j.S=function(e,t){Wp=bt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Lv(e,t),gf!==null&&gf(e,t)};var ra=S(null);function cl(){var e=ra.current;return e!==null?e:Ee.pooledCache}function Ks(e,t){t===null?Y(ra,ra.current):Y(ra,t.pool)}function hf(){var e=cl();return e===null?null:{parent:Pe._currentValue,pool:e}}var _a=Error(r(460)),dl=Error(r(474)),Zs=Error(r(542)),Js={then:function(){}};function yf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function bf(e,t,i){switch(i=e[i],i===void 0?e.push(t):i!==t&&(t.then(ii,ii),t=i),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,xf(e),e;default:if(typeof t.status=="string")t.then(ii,ii);else{if(e=Ee,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var o=t;o.status="fulfilled",o.value=n}},function(n){if(t.status==="pending"){var o=t;o.status="rejected",o.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,xf(e),e}throw ca=t,_a}}function la(e){try{var t=e._init;return t(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(ca=i,_a):i}}var ca=null;function vf(){if(ca===null)throw Error(r(459));var e=ca;return ca=null,e}function xf(e){if(e===_a||e===Zs)throw Error(r(483))}var Pa=null,qn=0;function Ws(e){var t=qn;return qn+=1,Pa===null&&(Pa=[]),bf(Pa,e,t)}function zn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function $s(e,t){throw t.$$typeof===w?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function wf(e){function t(k,T){if(e){var A=k.deletions;A===null?(k.deletions=[T],k.flags|=16):A.push(T)}}function i(k,T){if(!e)return null;for(;T!==null;)t(k,T),T=T.sibling;return null}function n(k){for(var T=new Map;k!==null;)k.key!==null?T.set(k.key,k):T.set(k.index,k),k=k.sibling;return T}function o(k,T){return k=ni(k,T),k.index=0,k.sibling=null,k}function c(k,T,A){return k.index=A,e?(A=k.alternate,A!==null?(A=A.index,A<T?(k.flags|=67108866,T):A):(k.flags|=67108866,T)):(k.flags|=1048576,T)}function u(k){return e&&k.alternate===null&&(k.flags|=67108866),k}function h(k,T,A,q){return T===null||T.tag!==6?(T=Wr(A,k.mode,q),T.return=k,T):(T=o(T,A),T.return=k,T)}function x(k,T,A,q){var te=A.type;return te===L?U(k,T,A.props.children,q,A.key):T!==null&&(T.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===W&&la(te)===T.type)?(T=o(T,A.props),zn(T,A),T.return=k,T):(T=Ys(A.type,A.key,A.props,null,k.mode,q),zn(T,A),T.return=k,T)}function E(k,T,A,q){return T===null||T.tag!==4||T.stateNode.containerInfo!==A.containerInfo||T.stateNode.implementation!==A.implementation?(T=$r(A,k.mode,q),T.return=k,T):(T=o(T,A.children||[]),T.return=k,T)}function U(k,T,A,q,te){return T===null||T.tag!==7?(T=aa(A,k.mode,q,te),T.return=k,T):(T=o(T,A),T.return=k,T)}function z(k,T,A){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return T=Wr(""+T,k.mode,A),T.return=k,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case C:return A=Ys(T.type,T.key,T.props,null,k.mode,A),zn(A,T),A.return=k,A;case D:return T=$r(T,k.mode,A),T.return=k,T;case W:return T=la(T),z(k,T,A)}if(Le(T)||be(T))return T=aa(T,k.mode,A,null),T.return=k,T;if(typeof T.then=="function")return z(k,Ws(T),A);if(T.$$typeof===B)return z(k,Qs(k,T),A);$s(k,T)}return null}function M(k,T,A,q){var te=T!==null?T.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return te!==null?null:h(k,T,""+A,q);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case C:return A.key===te?x(k,T,A,q):null;case D:return A.key===te?E(k,T,A,q):null;case W:return A=la(A),M(k,T,A,q)}if(Le(A)||be(A))return te!==null?null:U(k,T,A,q,null);if(typeof A.then=="function")return M(k,T,Ws(A),q);if(A.$$typeof===B)return M(k,T,Qs(k,A),q);$s(k,A)}return null}function R(k,T,A,q,te){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return k=k.get(A)||null,h(T,k,""+q,te);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case C:return k=k.get(q.key===null?A:q.key)||null,x(T,k,q,te);case D:return k=k.get(q.key===null?A:q.key)||null,E(T,k,q,te);case W:return q=la(q),R(k,T,A,q,te)}if(Le(q)||be(q))return k=k.get(A)||null,U(T,k,q,te,null);if(typeof q.then=="function")return R(k,T,A,Ws(q),te);if(q.$$typeof===B)return R(k,T,A,Qs(T,q),te);$s(T,q)}return null}function Q(k,T,A,q){for(var te=null,ve=null,J=T,ce=T=0,me=null;J!==null&&ce<A.length;ce++){J.index>ce?(me=J,J=null):me=J.sibling;var xe=M(k,J,A[ce],q);if(xe===null){J===null&&(J=me);break}e&&J&&xe.alternate===null&&t(k,J),T=c(xe,T,ce),ve===null?te=xe:ve.sibling=xe,ve=xe,J=me}if(ce===A.length)return i(k,J),ye&&si(k,ce),te;if(J===null){for(;ce<A.length;ce++)J=z(k,A[ce],q),J!==null&&(T=c(J,T,ce),ve===null?te=J:ve.sibling=J,ve=J);return ye&&si(k,ce),te}for(J=n(J);ce<A.length;ce++)me=R(J,k,ce,A[ce],q),me!==null&&(e&&me.alternate!==null&&J.delete(me.key===null?ce:me.key),T=c(me,T,ce),ve===null?te=me:ve.sibling=me,ve=me);return e&&J.forEach(function(Ii){return t(k,Ii)}),ye&&si(k,ce),te}function ie(k,T,A,q){if(A==null)throw Error(r(151));for(var te=null,ve=null,J=T,ce=T=0,me=null,xe=A.next();J!==null&&!xe.done;ce++,xe=A.next()){J.index>ce?(me=J,J=null):me=J.sibling;var Ii=M(k,J,xe.value,q);if(Ii===null){J===null&&(J=me);break}e&&J&&Ii.alternate===null&&t(k,J),T=c(Ii,T,ce),ve===null?te=Ii:ve.sibling=Ii,ve=Ii,J=me}if(xe.done)return i(k,J),ye&&si(k,ce),te;if(J===null){for(;!xe.done;ce++,xe=A.next())xe=z(k,xe.value,q),xe!==null&&(T=c(xe,T,ce),ve===null?te=xe:ve.sibling=xe,ve=xe);return ye&&si(k,ce),te}for(J=n(J);!xe.done;ce++,xe=A.next())xe=R(J,k,ce,xe.value,q),xe!==null&&(e&&xe.alternate!==null&&J.delete(xe.key===null?ce:xe.key),T=c(xe,T,ce),ve===null?te=xe:ve.sibling=xe,ve=xe);return e&&J.forEach(function(Kx){return t(k,Kx)}),ye&&si(k,ce),te}function Ae(k,T,A,q){if(typeof A=="object"&&A!==null&&A.type===L&&A.key===null&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case C:e:{for(var te=A.key;T!==null;){if(T.key===te){if(te=A.type,te===L){if(T.tag===7){i(k,T.sibling),q=o(T,A.props.children),q.return=k,k=q;break e}}else if(T.elementType===te||typeof te=="object"&&te!==null&&te.$$typeof===W&&la(te)===T.type){i(k,T.sibling),q=o(T,A.props),zn(q,A),q.return=k,k=q;break e}i(k,T);break}else t(k,T);T=T.sibling}A.type===L?(q=aa(A.props.children,k.mode,q,A.key),q.return=k,k=q):(q=Ys(A.type,A.key,A.props,null,k.mode,q),zn(q,A),q.return=k,k=q)}return u(k);case D:e:{for(te=A.key;T!==null;){if(T.key===te)if(T.tag===4&&T.stateNode.containerInfo===A.containerInfo&&T.stateNode.implementation===A.implementation){i(k,T.sibling),q=o(T,A.children||[]),q.return=k,k=q;break e}else{i(k,T);break}else t(k,T);T=T.sibling}q=$r(A,k.mode,q),q.return=k,k=q}return u(k);case W:return A=la(A),Ae(k,T,A,q)}if(Le(A))return Q(k,T,A,q);if(be(A)){if(te=be(A),typeof te!="function")throw Error(r(150));return A=te.call(A),ie(k,T,A,q)}if(typeof A.then=="function")return Ae(k,T,Ws(A),q);if(A.$$typeof===B)return Ae(k,T,Qs(k,A),q);$s(k,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,T!==null&&T.tag===6?(i(k,T.sibling),q=o(T,A),q.return=k,k=q):(i(k,T),q=Wr(A,k.mode,q),q.return=k,k=q),u(k)):i(k,T)}return function(k,T,A,q){try{qn=0;var te=Ae(k,T,A,q);return Pa=null,te}catch(J){if(J===_a||J===Zs)throw J;var ve=Tt(29,J,null,k.mode);return ve.lanes=q,ve.return=k,ve}finally{}}}var da=wf(!0),Tf=wf(!1),Ni=!1;function ul(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function fl(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ai(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ei(e,t,i){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(we&2)!==0){var o=n.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),n.pending=t,t=Gs(e),sf(e,null,i),t}return Is(e,n,t,i),Gs(e)}function On(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,fu(e,i)}}function pl(e,t){var i=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,i===n)){var o=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var u={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?o=c=u:c=c.next=u,i=i.next}while(i!==null);c===null?o=c=t:c=c.next=t}else o=c=t;i={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:c,shared:n.shared,callbacks:n.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}var ml=!1;function Ln(){if(ml){var e=Ba;if(e!==null)throw e}}function Vn(e,t,i,n){ml=!1;var o=e.updateQueue;Ni=!1;var c=o.firstBaseUpdate,u=o.lastBaseUpdate,h=o.shared.pending;if(h!==null){o.shared.pending=null;var x=h,E=x.next;x.next=null,u===null?c=E:u.next=E,u=x;var U=e.alternate;U!==null&&(U=U.updateQueue,h=U.lastBaseUpdate,h!==u&&(h===null?U.firstBaseUpdate=E:h.next=E,U.lastBaseUpdate=x))}if(c!==null){var z=o.baseState;u=0,U=E=x=null,h=c;do{var M=h.lane&-536870913,R=M!==h.lane;if(R?(pe&M)===M:(n&M)===M){M!==0&&M===Ha&&(ml=!0),U!==null&&(U=U.next={lane:0,tag:h.tag,payload:h.payload,callback:null,next:null});e:{var Q=e,ie=h;M=t;var Ae=i;switch(ie.tag){case 1:if(Q=ie.payload,typeof Q=="function"){z=Q.call(Ae,z,M);break e}z=Q;break e;case 3:Q.flags=Q.flags&-65537|128;case 0:if(Q=ie.payload,M=typeof Q=="function"?Q.call(Ae,z,M):Q,M==null)break e;z=v({},z,M);break e;case 2:Ni=!0}}M=h.callback,M!==null&&(e.flags|=64,R&&(e.flags|=8192),R=o.callbacks,R===null?o.callbacks=[M]:R.push(M))}else R={lane:M,tag:h.tag,payload:h.payload,callback:h.callback,next:null},U===null?(E=U=R,x=z):U=U.next=R,u|=M;if(h=h.next,h===null){if(h=o.shared.pending,h===null)break;R=h,h=R.next,R.next=null,o.lastBaseUpdate=R,o.shared.pending=null}}while(!0);U===null&&(x=z),o.baseState=x,o.firstBaseUpdate=E,o.lastBaseUpdate=U,c===null&&(o.shared.lanes=0),Ui|=u,e.lanes=u,e.memoizedState=z}}function Sf(e,t){if(typeof e!="function")throw Error(r(191,e));e.call(t)}function kf(e,t){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)Sf(i[e],t)}var Ia=S(null),eo=S(0);function Cf(e,t){e=hi,Y(eo,e),Y(Ia,t),hi=e|t.baseLanes}function gl(){Y(eo,hi),Y(Ia,Ia.current)}function hl(){hi=eo.current,O(Ia),O(eo)}var St=S(null),Ot=null;function Mi(e){var t=e.alternate;Y(He,He.current&1),Y(St,e),Ot===null&&(t===null||Ia.current!==null||t.memoizedState!==null)&&(Ot=e)}function yl(e){Y(He,He.current),Y(St,e),Ot===null&&(Ot=e)}function Nf(e){e.tag===22?(Y(He,He.current),Y(St,e),Ot===null&&(Ot=e)):Ri()}function Ri(){Y(He,He.current),Y(St,St.current)}function kt(e){O(St),Ot===e&&(Ot=null),O(He)}var He=S(0);function to(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Sc(i)||kc(i)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var li=0,re=null,Ce=null,Ie=null,io=!1,Ga=!1,ua=!1,ao=0,Hn=0,Ya=null,Hv=0;function qe(){throw Error(r(321))}function bl(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!wt(e[i],t[i]))return!1;return!0}function vl(e,t,i,n,o,c){return li=c,re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,j.H=e===null||e.memoizedState===null?cp:ql,ua=!1,c=i(n,o),ua=!1,Ga&&(c=Ef(t,i,n,o)),Af(e),c}function Af(e){j.H=Pn;var t=Ce!==null&&Ce.next!==null;if(li=0,Ie=Ce=re=null,io=!1,Hn=0,Ya=null,t)throw Error(r(300));e===null||Ge||(e=e.dependencies,e!==null&&Fs(e)&&(Ge=!0))}function Ef(e,t,i,n){re=e;var o=0;do{if(Ga&&(Ya=null),Hn=0,Ga=!1,25<=o)throw Error(r(301));if(o+=1,Ie=Ce=null,e.updateQueue!=null){var c=e.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}j.H=dp,c=t(i,n)}while(Ga);return c}function Bv(){var e=j.H,t=e.useState()[0];return t=typeof t.then=="function"?Bn(t):t,e=e.useState()[0],(Ce!==null?Ce.memoizedState:null)!==e&&(re.flags|=1024),t}function xl(){var e=ao!==0;return ao=0,e}function wl(e,t,i){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i}function Tl(e){if(io){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}io=!1}li=0,Ie=Ce=re=null,Ga=!1,Hn=ao=0,Ya=null}function lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ie===null?re.memoizedState=Ie=e:Ie=Ie.next=e,Ie}function Be(){if(Ce===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=Ce.next;var t=Ie===null?re.memoizedState:Ie.next;if(t!==null)Ie=t,Ce=e;else{if(e===null)throw re.alternate===null?Error(r(467)):Error(r(310));Ce=e,e={memoizedState:Ce.memoizedState,baseState:Ce.baseState,baseQueue:Ce.baseQueue,queue:Ce.queue,next:null},Ie===null?re.memoizedState=Ie=e:Ie=Ie.next=e}return Ie}function no(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bn(e){var t=Hn;return Hn+=1,Ya===null&&(Ya=[]),e=bf(Ya,e,t),t=re,(Ie===null?t.memoizedState:Ie.next)===null&&(t=t.alternate,j.H=t===null||t.memoizedState===null?cp:ql),e}function so(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Bn(e);if(e.$$typeof===B)return tt(e)}throw Error(r(438,String(e)))}function Sl(e){var t=null,i=re.updateQueue;if(i!==null&&(t=i.memoCache),t==null){var n=re.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(o){return o.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),i===null&&(i=no(),re.updateQueue=i),i.memoCache=t,i=t.data[t.index],i===void 0)for(i=t.data[t.index]=Array(e),n=0;n<e;n++)i[n]=ee;return t.index++,i}function ci(e,t){return typeof t=="function"?t(e):t}function oo(e){var t=Be();return kl(t,Ce,e)}function kl(e,t,i){var n=e.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=i;var o=e.baseQueue,c=n.pending;if(c!==null){if(o!==null){var u=o.next;o.next=c.next,c.next=u}t.baseQueue=o=c,n.pending=null}if(c=e.baseState,o===null)e.memoizedState=c;else{t=o.next;var h=u=null,x=null,E=t,U=!1;do{var z=E.lane&-536870913;if(z!==E.lane?(pe&z)===z:(li&z)===z){var M=E.revertLane;if(M===0)x!==null&&(x=x.next={lane:0,revertLane:0,gesture:null,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null}),z===Ha&&(U=!0);else if((li&M)===M){E=E.next,M===Ha&&(U=!0);continue}else z={lane:0,revertLane:E.revertLane,gesture:null,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},x===null?(h=x=z,u=c):x=x.next=z,re.lanes|=M,Ui|=M;z=E.action,ua&&i(c,z),c=E.hasEagerState?E.eagerState:i(c,z)}else M={lane:z,revertLane:E.revertLane,gesture:E.gesture,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null},x===null?(h=x=M,u=c):x=x.next=M,re.lanes|=z,Ui|=z;E=E.next}while(E!==null&&E!==t);if(x===null?u=c:x.next=h,!wt(c,e.memoizedState)&&(Ge=!0,U&&(i=Ba,i!==null)))throw i;e.memoizedState=c,e.baseState=u,e.baseQueue=x,n.lastRenderedState=c}return o===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function Cl(e){var t=Be(),i=t.queue;if(i===null)throw Error(r(311));i.lastRenderedReducer=e;var n=i.dispatch,o=i.pending,c=t.memoizedState;if(o!==null){i.pending=null;var u=o=o.next;do c=e(c,u.action),u=u.next;while(u!==o);wt(c,t.memoizedState)||(Ge=!0),t.memoizedState=c,t.baseQueue===null&&(t.baseState=c),i.lastRenderedState=c}return[c,n]}function Mf(e,t,i){var n=re,o=Be(),c=ye;if(c){if(i===void 0)throw Error(r(407));i=i()}else i=t();var u=!wt((Ce||o).memoizedState,i);if(u&&(o.memoizedState=i,Ge=!0),o=o.queue,El(jf.bind(null,n,o,e),[e]),o.getSnapshot!==t||u||Ie!==null&&Ie.memoizedState.tag&1){if(n.flags|=2048,Xa(9,{destroy:void 0},Df.bind(null,n,o,i,t),null),Ee===null)throw Error(r(349));c||(li&127)!==0||Rf(n,t,i)}return i}function Rf(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=re.updateQueue,t===null?(t=no(),re.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function Df(e,t,i,n){t.value=i,t.getSnapshot=n,Uf(t)&&qf(e)}function jf(e,t,i){return i(function(){Uf(t)&&qf(e)})}function Uf(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!wt(e,i)}catch{return!0}}function qf(e){var t=ia(e,2);t!==null&&yt(t,e,2)}function Nl(e){var t=lt();if(typeof e=="function"){var i=e;if(e=i(),ua){vi(!0);try{i()}finally{vi(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ci,lastRenderedState:e},t}function zf(e,t,i,n){return e.baseState=i,kl(e,Ce,typeof n=="function"?n:ci)}function _v(e,t,i,n,o){if(co(e))throw Error(r(485));if(e=t.action,e!==null){var c={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){c.listeners.push(u)}};j.T!==null?i(!0):c.isTransition=!1,n(c),i=t.pending,i===null?(c.next=t.pending=c,Of(t,c)):(c.next=i.next,t.pending=i.next=c)}}function Of(e,t){var i=t.action,n=t.payload,o=e.state;if(t.isTransition){var c=j.T,u={};j.T=u;try{var h=i(o,n),x=j.S;x!==null&&x(u,h),Lf(e,t,h)}catch(E){Al(e,t,E)}finally{c!==null&&u.types!==null&&(c.types=u.types),j.T=c}}else try{c=i(o,n),Lf(e,t,c)}catch(E){Al(e,t,E)}}function Lf(e,t,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(n){Vf(e,t,n)},function(n){return Al(e,t,n)}):Vf(e,t,i)}function Vf(e,t,i){t.status="fulfilled",t.value=i,Hf(t),e.state=i,t=e.pending,t!==null&&(i=t.next,i===t?e.pending=null:(i=i.next,t.next=i,Of(e,i)))}function Al(e,t,i){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=i,Hf(t),t=t.next;while(t!==n)}e.action=null}function Hf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Bf(e,t){return t}function _f(e,t){if(ye){var i=Ee.formState;if(i!==null){e:{var n=re;if(ye){if(Re){t:{for(var o=Re,c=zt;o.nodeType!==8;){if(!c){o=null;break t}if(o=Lt(o.nextSibling),o===null){o=null;break t}}c=o.data,o=c==="F!"||c==="F"?o:null}if(o){Re=Lt(o.nextSibling),n=o.data==="F!";break e}}ki(n)}n=!1}n&&(t=i[0])}}return i=lt(),i.memoizedState=i.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bf,lastRenderedState:t},i.queue=n,i=op.bind(null,re,n),n.dispatch=i,n=Nl(!1),c=Ul.bind(null,re,!1,n.queue),n=lt(),o={state:t,dispatch:null,action:e,pending:null},n.queue=o,i=_v.bind(null,re,o,c,i),o.dispatch=i,n.memoizedState=e,[t,i,!1]}function Pf(e){var t=Be();return If(t,Ce,e)}function If(e,t,i){if(t=kl(e,t,Bf)[0],e=oo(ci)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=Bn(t)}catch(u){throw u===_a?Zs:u}else n=t;t=Be();var o=t.queue,c=o.dispatch;return i!==t.memoizedState&&(re.flags|=2048,Xa(9,{destroy:void 0},Pv.bind(null,o,i),null)),[n,c,e]}function Pv(e,t){e.action=t}function Gf(e){var t=Be(),i=Ce;if(i!==null)return If(t,i,e);Be(),t=t.memoizedState,i=Be();var n=i.queue.dispatch;return i.memoizedState=e,[t,n,!1]}function Xa(e,t,i,n){return e={tag:e,create:i,deps:n,inst:t,next:null},t=re.updateQueue,t===null&&(t=no(),re.updateQueue=t),i=t.lastEffect,i===null?t.lastEffect=e.next=e:(n=i.next,i.next=e,e.next=n,t.lastEffect=e),e}function Yf(){return Be().memoizedState}function ro(e,t,i,n){var o=lt();re.flags|=e,o.memoizedState=Xa(1|t,{destroy:void 0},i,n===void 0?null:n)}function lo(e,t,i,n){var o=Be();n=n===void 0?null:n;var c=o.memoizedState.inst;Ce!==null&&n!==null&&bl(n,Ce.memoizedState.deps)?o.memoizedState=Xa(t,c,i,n):(re.flags|=e,o.memoizedState=Xa(1|t,c,i,n))}function Xf(e,t){ro(8390656,8,e,t)}function El(e,t){lo(2048,8,e,t)}function Iv(e){re.flags|=4;var t=re.updateQueue;if(t===null)t=no(),re.updateQueue=t,t.events=[e];else{var i=t.events;i===null?t.events=[e]:i.push(e)}}function Ff(e){var t=Be().memoizedState;return Iv({ref:t,nextImpl:e}),function(){if((we&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function Qf(e,t){return lo(4,2,e,t)}function Kf(e,t){return lo(4,4,e,t)}function Zf(e,t){if(typeof t=="function"){e=e();var i=t(e);return function(){typeof i=="function"?i():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Jf(e,t,i){i=i!=null?i.concat([e]):null,lo(4,4,Zf.bind(null,t,e),i)}function Ml(){}function Wf(e,t){var i=Be();t=t===void 0?null:t;var n=i.memoizedState;return t!==null&&bl(t,n[1])?n[0]:(i.memoizedState=[e,t],e)}function $f(e,t){var i=Be();t=t===void 0?null:t;var n=i.memoizedState;if(t!==null&&bl(t,n[1]))return n[0];if(n=e(),ua){vi(!0);try{e()}finally{vi(!1)}}return i.memoizedState=[n,t],n}function Rl(e,t,i){return i===void 0||(li&1073741824)!==0&&(pe&261930)===0?e.memoizedState=t:(e.memoizedState=i,e=em(),re.lanes|=e,Ui|=e,i)}function ep(e,t,i,n){return wt(i,t)?i:Ia.current!==null?(e=Rl(e,i,n),wt(e,t)||(Ge=!0),e):(li&42)===0||(li&1073741824)!==0&&(pe&261930)===0?(Ge=!0,e.memoizedState=i):(e=em(),re.lanes|=e,Ui|=e,t)}function tp(e,t,i,n,o){var c=G.p;G.p=c!==0&&8>c?c:8;var u=j.T,h={};j.T=h,Ul(e,!1,t,i);try{var x=o(),E=j.S;if(E!==null&&E(h,x),x!==null&&typeof x=="object"&&typeof x.then=="function"){var U=Vv(x,n);_n(e,t,U,At(e))}else _n(e,t,n,At(e))}catch(z){_n(e,t,{then:function(){},status:"rejected",reason:z},At())}finally{G.p=c,u!==null&&h.types!==null&&(u.types=h.types),j.T=u}}function Gv(){}function Dl(e,t,i,n){if(e.tag!==5)throw Error(r(476));var o=ip(e).queue;tp(e,o,t,X,i===null?Gv:function(){return ap(e),i(n)})}function ip(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:X,baseState:X,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ci,lastRenderedState:X},next:null};var i={};return t.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ci,lastRenderedState:i},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ap(e){var t=ip(e);t.next===null&&(t=e.alternate.memoizedState),_n(e,t.next.queue,{},At())}function jl(){return tt(ns)}function np(){return Be().memoizedState}function sp(){return Be().memoizedState}function Yv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var i=At();e=Ai(i);var n=Ei(t,e,i);n!==null&&(yt(n,t,i),On(n,t,i)),t={cache:rl()},e.payload=t;return}t=t.return}}function Xv(e,t,i){var n=At();i={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},co(e)?rp(t,i):(i=Zr(e,t,i,n),i!==null&&(yt(i,e,n),lp(i,t,n)))}function op(e,t,i){var n=At();_n(e,t,i,n)}function _n(e,t,i,n){var o={lane:n,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(co(e))rp(t,o);else{var c=e.alternate;if(e.lanes===0&&(c===null||c.lanes===0)&&(c=t.lastRenderedReducer,c!==null))try{var u=t.lastRenderedState,h=c(u,i);if(o.hasEagerState=!0,o.eagerState=h,wt(h,u))return Is(e,t,o,0),Ee===null&&Ps(),!1}catch{}finally{}if(i=Zr(e,t,o,n),i!==null)return yt(i,e,n),lp(i,t,n),!0}return!1}function Ul(e,t,i,n){if(n={lane:2,revertLane:uc(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},co(e)){if(t)throw Error(r(479))}else t=Zr(e,i,n,2),t!==null&&yt(t,e,2)}function co(e){var t=e.alternate;return e===re||t!==null&&t===re}function rp(e,t){Ga=io=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function lp(e,t,i){if((i&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,i|=n,t.lanes=i,fu(e,i)}}var Pn={readContext:tt,use:so,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe};Pn.useEffectEvent=qe;var cp={readContext:tt,use:so,useCallback:function(e,t){return lt().memoizedState=[e,t===void 0?null:t],e},useContext:tt,useEffect:Xf,useImperativeHandle:function(e,t,i){i=i!=null?i.concat([e]):null,ro(4194308,4,Zf.bind(null,t,e),i)},useLayoutEffect:function(e,t){return ro(4194308,4,e,t)},useInsertionEffect:function(e,t){ro(4,2,e,t)},useMemo:function(e,t){var i=lt();t=t===void 0?null:t;var n=e();if(ua){vi(!0);try{e()}finally{vi(!1)}}return i.memoizedState=[n,t],n},useReducer:function(e,t,i){var n=lt();if(i!==void 0){var o=i(t);if(ua){vi(!0);try{i(t)}finally{vi(!1)}}}else o=t;return n.memoizedState=n.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},n.queue=e,e=e.dispatch=Xv.bind(null,re,e),[n.memoizedState,e]},useRef:function(e){var t=lt();return e={current:e},t.memoizedState=e},useState:function(e){e=Nl(e);var t=e.queue,i=op.bind(null,re,t);return t.dispatch=i,[e.memoizedState,i]},useDebugValue:Ml,useDeferredValue:function(e,t){var i=lt();return Rl(i,e,t)},useTransition:function(){var e=Nl(!1);return e=tp.bind(null,re,e.queue,!0,!1),lt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,i){var n=re,o=lt();if(ye){if(i===void 0)throw Error(r(407));i=i()}else{if(i=t(),Ee===null)throw Error(r(349));(pe&127)!==0||Rf(n,t,i)}o.memoizedState=i;var c={value:i,getSnapshot:t};return o.queue=c,Xf(jf.bind(null,n,c,e),[e]),n.flags|=2048,Xa(9,{destroy:void 0},Df.bind(null,n,c,i,t),null),i},useId:function(){var e=lt(),t=Ee.identifierPrefix;if(ye){var i=Qt,n=Ft;i=(n&~(1<<32-xt(n)-1)).toString(32)+i,t="_"+t+"R_"+i,i=ao++,0<i&&(t+="H"+i.toString(32)),t+="_"}else i=Hv++,t="_"+t+"r_"+i.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:jl,useFormState:_f,useActionState:_f,useOptimistic:function(e){var t=lt();t.memoizedState=t.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=i,t=Ul.bind(null,re,!0,i),i.dispatch=t,[e,t]},useMemoCache:Sl,useCacheRefresh:function(){return lt().memoizedState=Yv.bind(null,re)},useEffectEvent:function(e){var t=lt(),i={impl:e};return t.memoizedState=i,function(){if((we&2)!==0)throw Error(r(440));return i.impl.apply(void 0,arguments)}}},ql={readContext:tt,use:so,useCallback:Wf,useContext:tt,useEffect:El,useImperativeHandle:Jf,useInsertionEffect:Qf,useLayoutEffect:Kf,useMemo:$f,useReducer:oo,useRef:Yf,useState:function(){return oo(ci)},useDebugValue:Ml,useDeferredValue:function(e,t){var i=Be();return ep(i,Ce.memoizedState,e,t)},useTransition:function(){var e=oo(ci)[0],t=Be().memoizedState;return[typeof e=="boolean"?e:Bn(e),t]},useSyncExternalStore:Mf,useId:np,useHostTransitionStatus:jl,useFormState:Pf,useActionState:Pf,useOptimistic:function(e,t){var i=Be();return zf(i,Ce,e,t)},useMemoCache:Sl,useCacheRefresh:sp};ql.useEffectEvent=Ff;var dp={readContext:tt,use:so,useCallback:Wf,useContext:tt,useEffect:El,useImperativeHandle:Jf,useInsertionEffect:Qf,useLayoutEffect:Kf,useMemo:$f,useReducer:Cl,useRef:Yf,useState:function(){return Cl(ci)},useDebugValue:Ml,useDeferredValue:function(e,t){var i=Be();return Ce===null?Rl(i,e,t):ep(i,Ce.memoizedState,e,t)},useTransition:function(){var e=Cl(ci)[0],t=Be().memoizedState;return[typeof e=="boolean"?e:Bn(e),t]},useSyncExternalStore:Mf,useId:np,useHostTransitionStatus:jl,useFormState:Gf,useActionState:Gf,useOptimistic:function(e,t){var i=Be();return Ce!==null?zf(i,Ce,e,t):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:Sl,useCacheRefresh:sp};dp.useEffectEvent=Ff;function zl(e,t,i,n){t=e.memoizedState,i=i(n,t),i=i==null?t:v({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var Ol={enqueueSetState:function(e,t,i){e=e._reactInternals;var n=At(),o=Ai(n);o.payload=t,i!=null&&(o.callback=i),t=Ei(e,o,n),t!==null&&(yt(t,e,n),On(t,e,n))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var n=At(),o=Ai(n);o.tag=1,o.payload=t,i!=null&&(o.callback=i),t=Ei(e,o,n),t!==null&&(yt(t,e,n),On(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=At(),n=Ai(i);n.tag=2,t!=null&&(n.callback=t),t=Ei(e,n,i),t!==null&&(yt(t,e,i),On(t,e,i))}};function up(e,t,i,n,o,c,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,c,u):t.prototype&&t.prototype.isPureReactComponent?!En(i,n)||!En(o,c):!0}function fp(e,t,i,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,n),t.state!==e&&Ol.enqueueReplaceState(t,t.state,null)}function fa(e,t){var i=t;if("ref"in t){i={};for(var n in t)n!=="ref"&&(i[n]=t[n])}if(e=e.defaultProps){i===t&&(i=v({},i));for(var o in e)i[o]===void 0&&(i[o]=e[o])}return i}function pp(e){_s(e)}function mp(e){console.error(e)}function gp(e){_s(e)}function uo(e,t){try{var i=e.onUncaughtError;i(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function hp(e,t,i){try{var n=e.onCaughtError;n(i.value,{componentStack:i.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function Ll(e,t,i){return i=Ai(i),i.tag=3,i.payload={element:null},i.callback=function(){uo(e,t)},i}function yp(e){return e=Ai(e),e.tag=3,e}function bp(e,t,i,n){var o=i.type.getDerivedStateFromError;if(typeof o=="function"){var c=n.value;e.payload=function(){return o(c)},e.callback=function(){hp(t,i,n)}}var u=i.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){hp(t,i,n),typeof o!="function"&&(qi===null?qi=new Set([this]):qi.add(this));var h=n.stack;this.componentDidCatch(n.value,{componentStack:h!==null?h:""})})}function Fv(e,t,i,n,o){if(i.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=i.alternate,t!==null&&Va(t,i,o,!0),i=St.current,i!==null){switch(i.tag){case 31:case 13:return Ot===null?So():i.alternate===null&&ze===0&&(ze=3),i.flags&=-257,i.flags|=65536,i.lanes=o,n===Js?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([n]):t.add(n),lc(e,n,o)),!1;case 22:return i.flags|=65536,n===Js?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},i.updateQueue=t):(i=t.retryQueue,i===null?t.retryQueue=new Set([n]):i.add(n)),lc(e,n,o)),!1}throw Error(r(435,i.tag))}return lc(e,n,o),So(),!1}if(ye)return t=St.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=o,n!==il&&(e=Error(r(422),{cause:n}),Dn(jt(e,i)))):(n!==il&&(t=Error(r(423),{cause:n}),Dn(jt(t,i))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,n=jt(n,i),o=Ll(e.stateNode,n,o),pl(e,o),ze!==4&&(ze=2)),!1;var c=Error(r(520),{cause:n});if(c=jt(c,i),Zn===null?Zn=[c]:Zn.push(c),ze!==4&&(ze=2),t===null)return!0;n=jt(n,i),i=t;do{switch(i.tag){case 3:return i.flags|=65536,e=o&-o,i.lanes|=e,e=Ll(i.stateNode,n,e),pl(i,e),!1;case 1:if(t=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(qi===null||!qi.has(c))))return i.flags|=65536,o&=-o,i.lanes|=o,o=yp(o),bp(o,e,i,n),pl(i,o),!1}i=i.return}while(i!==null);return!1}var Vl=Error(r(461)),Ge=!1;function it(e,t,i,n){t.child=e===null?Tf(t,null,i,n):da(t,e.child,i,n)}function vp(e,t,i,n,o){i=i.render;var c=t.ref;if("ref"in n){var u={};for(var h in n)h!=="ref"&&(u[h]=n[h])}else u=n;return oa(t),n=vl(e,t,i,u,c,o),h=xl(),e!==null&&!Ge?(wl(e,t,o),di(e,t,o)):(ye&&h&&el(t),t.flags|=1,it(e,t,n,o),t.child)}function xp(e,t,i,n,o){if(e===null){var c=i.type;return typeof c=="function"&&!Jr(c)&&c.defaultProps===void 0&&i.compare===null?(t.tag=15,t.type=c,wp(e,t,c,n,o)):(e=Ys(i.type,null,n,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(c=e.child,!Xl(e,o)){var u=c.memoizedProps;if(i=i.compare,i=i!==null?i:En,i(u,n)&&e.ref===t.ref)return di(e,t,o)}return t.flags|=1,e=ni(c,n),e.ref=t.ref,e.return=t,t.child=e}function wp(e,t,i,n,o){if(e!==null){var c=e.memoizedProps;if(En(c,n)&&e.ref===t.ref)if(Ge=!1,t.pendingProps=n=c,Xl(e,o))(e.flags&131072)!==0&&(Ge=!0);else return t.lanes=e.lanes,di(e,t,o)}return Hl(e,t,i,n,o)}function Tp(e,t,i,n){var o=n.children,c=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,e!==null){for(n=t.child=e.child,o=0;n!==null;)o=o|n.lanes|n.childLanes,n=n.sibling;n=o&~c}else n=0,t.child=null;return Sp(e,t,c,i,n)}if((i&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ks(t,c!==null?c.cachePool:null),c!==null?Cf(t,c):gl(),Nf(t);else return n=t.lanes=536870912,Sp(e,t,c!==null?c.baseLanes|i:i,i,n)}else c!==null?(Ks(t,c.cachePool),Cf(t,c),Ri(),t.memoizedState=null):(e!==null&&Ks(t,null),gl(),Ri());return it(e,t,o,i),t.child}function In(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Sp(e,t,i,n,o){var c=cl();return c=c===null?null:{parent:Pe._currentValue,pool:c},t.memoizedState={baseLanes:i,cachePool:c},e!==null&&Ks(t,null),gl(),Nf(t),e!==null&&Va(e,t,n,!0),t.childLanes=o,null}function fo(e,t){return t=mo({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function kp(e,t,i){return da(t,e.child,null,i),e=fo(t,t.pendingProps),e.flags|=2,kt(t),t.memoizedState=null,e}function Qv(e,t,i){var n=t.pendingProps,o=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ye){if(n.mode==="hidden")return e=fo(t,n),t.lanes=536870912,In(null,e);if(yl(t),(e=Re)?(e=Om(e,zt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ti!==null?{id:Ft,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},i=rf(e),i.return=t,t.child=i,et=t,Re=null)):e=null,e===null)throw ki(t);return t.lanes=536870912,null}return fo(t,n)}var c=e.memoizedState;if(c!==null){var u=c.dehydrated;if(yl(t),o)if(t.flags&256)t.flags&=-257,t=kp(e,t,i);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558));else if(Ge||Va(e,t,i,!1),o=(i&e.childLanes)!==0,Ge||o){if(n=Ee,n!==null&&(u=pu(n,i),u!==0&&u!==c.retryLane))throw c.retryLane=u,ia(e,u),yt(n,e,u),Vl;So(),t=kp(e,t,i)}else e=c.treeContext,Re=Lt(u.nextSibling),et=t,ye=!0,Si=null,zt=!1,e!==null&&df(t,e),t=fo(t,n),t.flags|=4096;return t}return e=ni(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function po(e,t){var i=t.ref;if(i===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(r(284));(e===null||e.ref!==i)&&(t.flags|=4194816)}}function Hl(e,t,i,n,o){return oa(t),i=vl(e,t,i,n,void 0,o),n=xl(),e!==null&&!Ge?(wl(e,t,o),di(e,t,o)):(ye&&n&&el(t),t.flags|=1,it(e,t,i,o),t.child)}function Cp(e,t,i,n,o,c){return oa(t),t.updateQueue=null,i=Ef(t,n,i,o),Af(e),n=xl(),e!==null&&!Ge?(wl(e,t,c),di(e,t,c)):(ye&&n&&el(t),t.flags|=1,it(e,t,i,c),t.child)}function Np(e,t,i,n,o){if(oa(t),t.stateNode===null){var c=qa,u=i.contextType;typeof u=="object"&&u!==null&&(c=tt(u)),c=new i(n,c),t.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Ol,t.stateNode=c,c._reactInternals=t,c=t.stateNode,c.props=n,c.state=t.memoizedState,c.refs={},ul(t),u=i.contextType,c.context=typeof u=="object"&&u!==null?tt(u):qa,c.state=t.memoizedState,u=i.getDerivedStateFromProps,typeof u=="function"&&(zl(t,i,u,n),c.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(u=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),u!==c.state&&Ol.enqueueReplaceState(c,c.state,null),Vn(t,n,c,o),Ln(),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){c=t.stateNode;var h=t.memoizedProps,x=fa(i,h);c.props=x;var E=c.context,U=i.contextType;u=qa,typeof U=="object"&&U!==null&&(u=tt(U));var z=i.getDerivedStateFromProps;U=typeof z=="function"||typeof c.getSnapshotBeforeUpdate=="function",h=t.pendingProps!==h,U||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(h||E!==u)&&fp(t,c,n,u),Ni=!1;var M=t.memoizedState;c.state=M,Vn(t,n,c,o),Ln(),E=t.memoizedState,h||M!==E||Ni?(typeof z=="function"&&(zl(t,i,z,n),E=t.memoizedState),(x=Ni||up(t,i,x,n,M,E,u))?(U||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(t.flags|=4194308)):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=E),c.props=n,c.state=E,c.context=u,n=x):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{c=t.stateNode,fl(e,t),u=t.memoizedProps,U=fa(i,u),c.props=U,z=t.pendingProps,M=c.context,E=i.contextType,x=qa,typeof E=="object"&&E!==null&&(x=tt(E)),h=i.getDerivedStateFromProps,(E=typeof h=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(u!==z||M!==x)&&fp(t,c,n,x),Ni=!1,M=t.memoizedState,c.state=M,Vn(t,n,c,o),Ln();var R=t.memoizedState;u!==z||M!==R||Ni||e!==null&&e.dependencies!==null&&Fs(e.dependencies)?(typeof h=="function"&&(zl(t,i,h,n),R=t.memoizedState),(U=Ni||up(t,i,U,n,M,R,x)||e!==null&&e.dependencies!==null&&Fs(e.dependencies))?(E||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(n,R,x),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(n,R,x)),typeof c.componentDidUpdate=="function"&&(t.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof c.componentDidUpdate!="function"||u===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=R),c.props=n,c.state=R,c.context=x,n=U):(typeof c.componentDidUpdate!="function"||u===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),n=!1)}return c=n,po(e,t),n=(t.flags&128)!==0,c||n?(c=t.stateNode,i=n&&typeof i.getDerivedStateFromError!="function"?null:c.render(),t.flags|=1,e!==null&&n?(t.child=da(t,e.child,null,o),t.child=da(t,null,i,o)):it(e,t,i,o),t.memoizedState=c.state,e=t.child):e=di(e,t,o),e}function Ap(e,t,i,n){return na(),t.flags|=256,it(e,t,i,n),t.child}var Bl={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _l(e){return{baseLanes:e,cachePool:hf()}}function Pl(e,t,i){return e=e!==null?e.childLanes&~i:0,t&&(e|=Nt),e}function Ep(e,t,i){var n=t.pendingProps,o=!1,c=(t.flags&128)!==0,u;if((u=c)||(u=e!==null&&e.memoizedState===null?!1:(He.current&2)!==0),u&&(o=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(ye){if(o?Mi(t):Ri(),(e=Re)?(e=Om(e,zt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ti!==null?{id:Ft,overflow:Qt}:null,retryLane:536870912,hydrationErrors:null},i=rf(e),i.return=t,t.child=i,et=t,Re=null)):e=null,e===null)throw ki(t);return kc(e)?t.lanes=32:t.lanes=536870912,null}var h=n.children;return n=n.fallback,o?(Ri(),o=t.mode,h=mo({mode:"hidden",children:h},o),n=aa(n,o,i,null),h.return=t,n.return=t,h.sibling=n,t.child=h,n=t.child,n.memoizedState=_l(i),n.childLanes=Pl(e,u,i),t.memoizedState=Bl,In(null,n)):(Mi(t),Il(t,h))}var x=e.memoizedState;if(x!==null&&(h=x.dehydrated,h!==null)){if(c)t.flags&256?(Mi(t),t.flags&=-257,t=Gl(e,t,i)):t.memoizedState!==null?(Ri(),t.child=e.child,t.flags|=128,t=null):(Ri(),h=n.fallback,o=t.mode,n=mo({mode:"visible",children:n.children},o),h=aa(h,o,i,null),h.flags|=2,n.return=t,h.return=t,n.sibling=h,t.child=n,da(t,e.child,null,i),n=t.child,n.memoizedState=_l(i),n.childLanes=Pl(e,u,i),t.memoizedState=Bl,t=In(null,n));else if(Mi(t),kc(h)){if(u=h.nextSibling&&h.nextSibling.dataset,u)var E=u.dgst;u=E,n=Error(r(419)),n.stack="",n.digest=u,Dn({value:n,source:null,stack:null}),t=Gl(e,t,i)}else if(Ge||Va(e,t,i,!1),u=(i&e.childLanes)!==0,Ge||u){if(u=Ee,u!==null&&(n=pu(u,i),n!==0&&n!==x.retryLane))throw x.retryLane=n,ia(e,n),yt(u,e,n),Vl;Sc(h)||So(),t=Gl(e,t,i)}else Sc(h)?(t.flags|=192,t.child=e.child,t=null):(e=x.treeContext,Re=Lt(h.nextSibling),et=t,ye=!0,Si=null,zt=!1,e!==null&&df(t,e),t=Il(t,n.children),t.flags|=4096);return t}return o?(Ri(),h=n.fallback,o=t.mode,x=e.child,E=x.sibling,n=ni(x,{mode:"hidden",children:n.children}),n.subtreeFlags=x.subtreeFlags&65011712,E!==null?h=ni(E,h):(h=aa(h,o,i,null),h.flags|=2),h.return=t,n.return=t,n.sibling=h,t.child=n,In(null,n),n=t.child,h=e.child.memoizedState,h===null?h=_l(i):(o=h.cachePool,o!==null?(x=Pe._currentValue,o=o.parent!==x?{parent:x,pool:x}:o):o=hf(),h={baseLanes:h.baseLanes|i,cachePool:o}),n.memoizedState=h,n.childLanes=Pl(e,u,i),t.memoizedState=Bl,In(e.child,n)):(Mi(t),i=e.child,e=i.sibling,i=ni(i,{mode:"visible",children:n.children}),i.return=t,i.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=i,t.memoizedState=null,i)}function Il(e,t){return t=mo({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function mo(e,t){return e=Tt(22,e,null,t),e.lanes=0,e}function Gl(e,t,i){return da(t,e.child,null,i),e=Il(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Mp(e,t,i){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),sl(e.return,t,i)}function Yl(e,t,i,n,o,c){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:i,tailMode:o,treeForkCount:c}:(u.isBackwards=t,u.rendering=null,u.renderingStartTime=0,u.last=n,u.tail=i,u.tailMode=o,u.treeForkCount=c)}function Rp(e,t,i){var n=t.pendingProps,o=n.revealOrder,c=n.tail;n=n.children;var u=He.current,h=(u&2)!==0;if(h?(u=u&1|2,t.flags|=128):u&=1,Y(He,u),it(e,t,n,i),n=ye?Rn:0,!h&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Mp(e,i,t);else if(e.tag===19)Mp(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"forwards":for(i=t.child,o=null;i!==null;)e=i.alternate,e!==null&&to(e)===null&&(o=i),i=i.sibling;i=o,i===null?(o=t.child,t.child=null):(o=i.sibling,i.sibling=null),Yl(t,!1,o,i,c,n);break;case"backwards":case"unstable_legacy-backwards":for(i=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&to(e)===null){t.child=o;break}e=o.sibling,o.sibling=i,i=o,o=e}Yl(t,!0,i,null,c,n);break;case"together":Yl(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function di(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),Ui|=t.lanes,(i&t.childLanes)===0)if(e!==null){if(Va(e,t,i,!1),(i&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,i=ni(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=ni(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function Xl(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Fs(e)))}function Kv(e,t,i){switch(t.tag){case 3:rt(t,t.stateNode.containerInfo),Ci(t,Pe,e.memoizedState.cache),na();break;case 27:case 5:gn(t);break;case 4:rt(t,t.stateNode.containerInfo);break;case 10:Ci(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,yl(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(Mi(t),t.flags|=128,null):(i&t.child.childLanes)!==0?Ep(e,t,i):(Mi(t),e=di(e,t,i),e!==null?e.sibling:null);Mi(t);break;case 19:var o=(e.flags&128)!==0;if(n=(i&t.childLanes)!==0,n||(Va(e,t,i,!1),n=(i&t.childLanes)!==0),o){if(n)return Rp(e,t,i);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Y(He,He.current),n)break;return null;case 22:return t.lanes=0,Tp(e,t,i,t.pendingProps);case 24:Ci(t,Pe,e.memoizedState.cache)}return di(e,t,i)}function Dp(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ge=!0;else{if(!Xl(e,i)&&(t.flags&128)===0)return Ge=!1,Kv(e,t,i);Ge=(e.flags&131072)!==0}else Ge=!1,ye&&(t.flags&1048576)!==0&&cf(t,Rn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=la(t.elementType),t.type=e,typeof e=="function")Jr(e)?(n=fa(e,n),t.tag=1,t=Np(null,t,e,n,i)):(t.tag=0,t=Hl(null,t,e,n,i));else{if(e!=null){var o=e.$$typeof;if(o===I){t.tag=11,t=vp(null,t,e,n,i);break e}else if(o===$){t.tag=14,t=xp(null,t,e,n,i);break e}}throw t=_e(e)||e,Error(r(306,t,""))}}return t;case 0:return Hl(e,t,t.type,t.pendingProps,i);case 1:return n=t.type,o=fa(n,t.pendingProps),Np(e,t,n,o,i);case 3:e:{if(rt(t,t.stateNode.containerInfo),e===null)throw Error(r(387));n=t.pendingProps;var c=t.memoizedState;o=c.element,fl(e,t),Vn(t,n,null,i);var u=t.memoizedState;if(n=u.cache,Ci(t,Pe,n),n!==c.cache&&ol(t,[Pe],i,!0),Ln(),n=u.element,c.isDehydrated)if(c={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=c,t.memoizedState=c,t.flags&256){t=Ap(e,t,n,i);break e}else if(n!==o){o=jt(Error(r(424)),t),Dn(o),t=Ap(e,t,n,i);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Re=Lt(e.firstChild),et=t,ye=!0,Si=null,zt=!0,i=Tf(t,null,n,i),t.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling}else{if(na(),n===o){t=di(e,t,i);break e}it(e,t,n,i)}t=t.child}return t;case 26:return po(e,t),e===null?(i=Pm(t.type,null,t.pendingProps,null))?t.memoizedState=i:ye||(i=t.type,e=t.pendingProps,n=Ro(de.current).createElement(i),n[$e]=t,n[ut]=e,at(n,i,e),Ze(n),t.stateNode=n):t.memoizedState=Pm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return gn(t),e===null&&ye&&(n=t.stateNode=Hm(t.type,t.pendingProps,de.current),et=t,zt=!0,o=Re,Vi(t.type)?(Cc=o,Re=Lt(n.firstChild)):Re=o),it(e,t,t.pendingProps.children,i),po(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ye&&((o=n=Re)&&(n=Cx(n,t.type,t.pendingProps,zt),n!==null?(t.stateNode=n,et=t,Re=Lt(n.firstChild),zt=!1,o=!0):o=!1),o||ki(t)),gn(t),o=t.type,c=t.pendingProps,u=e!==null?e.memoizedProps:null,n=c.children,xc(o,c)?n=null:u!==null&&xc(o,u)&&(t.flags|=32),t.memoizedState!==null&&(o=vl(e,t,Bv,null,null,i),ns._currentValue=o),po(e,t),it(e,t,n,i),t.child;case 6:return e===null&&ye&&((e=i=Re)&&(i=Nx(i,t.pendingProps,zt),i!==null?(t.stateNode=i,et=t,Re=null,e=!0):e=!1),e||ki(t)),null;case 13:return Ep(e,t,i);case 4:return rt(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=da(t,null,n,i):it(e,t,n,i),t.child;case 11:return vp(e,t,t.type,t.pendingProps,i);case 7:return it(e,t,t.pendingProps,i),t.child;case 8:return it(e,t,t.pendingProps.children,i),t.child;case 12:return it(e,t,t.pendingProps.children,i),t.child;case 10:return n=t.pendingProps,Ci(t,t.type,n.value),it(e,t,n.children,i),t.child;case 9:return o=t.type._context,n=t.pendingProps.children,oa(t),o=tt(o),n=n(o),t.flags|=1,it(e,t,n,i),t.child;case 14:return xp(e,t,t.type,t.pendingProps,i);case 15:return wp(e,t,t.type,t.pendingProps,i);case 19:return Rp(e,t,i);case 31:return Qv(e,t,i);case 22:return Tp(e,t,i,t.pendingProps);case 24:return oa(t),n=tt(Pe),e===null?(o=cl(),o===null&&(o=Ee,c=rl(),o.pooledCache=c,c.refCount++,c!==null&&(o.pooledCacheLanes|=i),o=c),t.memoizedState={parent:n,cache:o},ul(t),Ci(t,Pe,o)):((e.lanes&i)!==0&&(fl(e,t),Vn(t,null,null,i),Ln()),o=e.memoizedState,c=t.memoizedState,o.parent!==n?(o={parent:n,cache:n},t.memoizedState=o,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=o),Ci(t,Pe,n)):(n=c.cache,Ci(t,Pe,n),n!==o.cache&&ol(t,[Pe],i,!0))),it(e,t,t.pendingProps.children,i),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function ui(e){e.flags|=4}function Fl(e,t,i,n,o){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if(nm())e.flags|=8192;else throw ca=Js,dl}else e.flags&=-16777217}function jp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Fm(t))if(nm())e.flags|=8192;else throw ca=Js,dl}function go(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?du():536870912,e.lanes|=t,Za|=t)}function Gn(e,t){if(!ye)switch(e.tailMode){case"hidden":t=e.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var n=null;i!==null;)i.alternate!==null&&(n=i),i=i.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function De(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,n=0;if(t)for(var o=e.child;o!==null;)i|=o.lanes|o.childLanes,n|=o.subtreeFlags&65011712,n|=o.flags&65011712,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)i|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=n,e.childLanes=i,t}function Zv(e,t,i){var n=t.pendingProps;switch(tl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(t),null;case 1:return De(t),null;case 3:return i=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ri(Pe),Ve(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(La(t)?ui(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,al())),De(t),null;case 26:var o=t.type,c=t.memoizedState;return e===null?(ui(t),c!==null?(De(t),jp(t,c)):(De(t),Fl(t,o,null,n,i))):c?c!==e.memoizedState?(ui(t),De(t),jp(t,c)):(De(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&ui(t),De(t),Fl(t,o,e,n,i)),null;case 27:if(Cs(t),i=de.current,o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ui(t);else{if(!n){if(t.stateNode===null)throw Error(r(166));return De(t),null}e=Z.current,La(t)?uf(t):(e=Hm(o,n,i),t.stateNode=e,ui(t))}return De(t),null;case 5:if(Cs(t),o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&ui(t);else{if(!n){if(t.stateNode===null)throw Error(r(166));return De(t),null}if(c=Z.current,La(t))uf(t);else{var u=Ro(de.current);switch(c){case 1:c=u.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:c=u.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":c=u.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":c=u.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":c=u.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof n.is=="string"?u.createElement("select",{is:n.is}):u.createElement("select"),n.multiple?c.multiple=!0:n.size&&(c.size=n.size);break;default:c=typeof n.is=="string"?u.createElement(o,{is:n.is}):u.createElement(o)}}c[$e]=t,c[ut]=n;e:for(u=t.child;u!==null;){if(u.tag===5||u.tag===6)c.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}t.stateNode=c;e:switch(at(c,o,n),o){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ui(t)}}return De(t),Fl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,i),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&ui(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(r(166));if(e=de.current,La(t)){if(e=t.stateNode,i=t.memoizedProps,n=null,o=et,o!==null)switch(o.tag){case 27:case 5:n=o.memoizedProps}e[$e]=t,e=!!(e.nodeValue===i||n!==null&&n.suppressHydrationWarning===!0||Em(e.nodeValue,i)),e||ki(t,!0)}else e=Ro(e).createTextNode(n),e[$e]=t,t.stateNode=e}return De(t),null;case 31:if(i=t.memoizedState,e===null||e.memoizedState!==null){if(n=La(t),i!==null){if(e===null){if(!n)throw Error(r(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[$e]=t}else na(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),e=!1}else i=al(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return t.flags&256?(kt(t),t):(kt(t),null);if((t.flags&128)!==0)throw Error(r(558))}return De(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=La(t),n!==null&&n.dehydrated!==null){if(e===null){if(!o)throw Error(r(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(r(317));o[$e]=t}else na(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),o=!1}else o=al(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return t.flags&256?(kt(t),t):(kt(t),null)}return kt(t),(t.flags&128)!==0?(t.lanes=i,t):(i=n!==null,e=e!==null&&e.memoizedState!==null,i&&(n=t.child,o=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(o=n.alternate.memoizedState.cachePool.pool),c=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(c=n.memoizedState.cachePool.pool),c!==o&&(n.flags|=2048)),i!==e&&i&&(t.child.flags|=8192),go(t,t.updateQueue),De(t),null);case 4:return Ve(),e===null&&gc(t.stateNode.containerInfo),De(t),null;case 10:return ri(t.type),De(t),null;case 19:if(O(He),n=t.memoizedState,n===null)return De(t),null;if(o=(t.flags&128)!==0,c=n.rendering,c===null)if(o)Gn(n,!1);else{if(ze!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(c=to(e),c!==null){for(t.flags|=128,Gn(n,!1),e=c.updateQueue,t.updateQueue=e,go(t,e),t.subtreeFlags=0,e=i,i=t.child;i!==null;)of(i,e),i=i.sibling;return Y(He,He.current&1|2),ye&&si(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&bt()>xo&&(t.flags|=128,o=!0,Gn(n,!1),t.lanes=4194304)}else{if(!o)if(e=to(c),e!==null){if(t.flags|=128,o=!0,e=e.updateQueue,t.updateQueue=e,go(t,e),Gn(n,!0),n.tail===null&&n.tailMode==="hidden"&&!c.alternate&&!ye)return De(t),null}else 2*bt()-n.renderingStartTime>xo&&i!==536870912&&(t.flags|=128,o=!0,Gn(n,!1),t.lanes=4194304);n.isBackwards?(c.sibling=t.child,t.child=c):(e=n.last,e!==null?e.sibling=c:t.child=c,n.last=c)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=bt(),e.sibling=null,i=He.current,Y(He,o?i&1|2:i&1),ye&&si(t,n.treeForkCount),e):(De(t),null);case 22:case 23:return kt(t),hl(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(i&536870912)!==0&&(t.flags&128)===0&&(De(t),t.subtreeFlags&6&&(t.flags|=8192)):De(t),i=t.updateQueue,i!==null&&go(t,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==i&&(t.flags|=2048),e!==null&&O(ra),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ri(Pe),De(t),null;case 25:return null;case 30:return null}throw Error(r(156,t.tag))}function Jv(e,t){switch(tl(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ri(Pe),Ve(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Cs(t),null;case 31:if(t.memoizedState!==null){if(kt(t),t.alternate===null)throw Error(r(340));na()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(kt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));na()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return O(He),null;case 4:return Ve(),null;case 10:return ri(t.type),null;case 22:case 23:return kt(t),hl(),e!==null&&O(ra),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ri(Pe),null;case 25:return null;default:return null}}function Up(e,t){switch(tl(t),t.tag){case 3:ri(Pe),Ve();break;case 26:case 27:case 5:Cs(t);break;case 4:Ve();break;case 31:t.memoizedState!==null&&kt(t);break;case 13:kt(t);break;case 19:O(He);break;case 10:ri(t.type);break;case 22:case 23:kt(t),hl(),e!==null&&O(ra);break;case 24:ri(Pe)}}function Yn(e,t){try{var i=t.updateQueue,n=i!==null?i.lastEffect:null;if(n!==null){var o=n.next;i=o;do{if((i.tag&e)===e){n=void 0;var c=i.create,u=i.inst;n=c(),u.destroy=n}i=i.next}while(i!==o)}}catch(h){ke(t,t.return,h)}}function Di(e,t,i){try{var n=t.updateQueue,o=n!==null?n.lastEffect:null;if(o!==null){var c=o.next;n=c;do{if((n.tag&e)===e){var u=n.inst,h=u.destroy;if(h!==void 0){u.destroy=void 0,o=t;var x=i,E=h;try{E()}catch(U){ke(o,x,U)}}}n=n.next}while(n!==c)}}catch(U){ke(t,t.return,U)}}function qp(e){var t=e.updateQueue;if(t!==null){var i=e.stateNode;try{kf(t,i)}catch(n){ke(e,e.return,n)}}}function zp(e,t,i){i.props=fa(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(n){ke(e,t,n)}}function Xn(e,t){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof i=="function"?e.refCleanup=i(n):i.current=n}}catch(o){ke(e,t,o)}}function Kt(e,t){var i=e.ref,n=e.refCleanup;if(i!==null)if(typeof n=="function")try{n()}catch(o){ke(e,t,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(o){ke(e,t,o)}else i.current=null}function Op(e){var t=e.type,i=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":i.autoFocus&&n.focus();break e;case"img":i.src?n.src=i.src:i.srcSet&&(n.srcset=i.srcSet)}}catch(o){ke(e,e.return,o)}}function Ql(e,t,i){try{var n=e.stateNode;vx(n,e.type,i,t),n[ut]=t}catch(o){ke(e,e.return,o)}}function Lp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Vi(e.type)||e.tag===4}function Kl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Lp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Vi(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zl(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(e,t):(t=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,t.appendChild(e),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=ii));else if(n!==4&&(n===27&&Vi(e.type)&&(i=e.stateNode,t=null),e=e.child,e!==null))for(Zl(e,t,i),e=e.sibling;e!==null;)Zl(e,t,i),e=e.sibling}function ho(e,t,i){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?i.insertBefore(e,t):i.appendChild(e);else if(n!==4&&(n===27&&Vi(e.type)&&(i=e.stateNode),e=e.child,e!==null))for(ho(e,t,i),e=e.sibling;e!==null;)ho(e,t,i),e=e.sibling}function Vp(e){var t=e.stateNode,i=e.memoizedProps;try{for(var n=e.type,o=t.attributes;o.length;)t.removeAttributeNode(o[0]);at(t,n,i),t[$e]=e,t[ut]=i}catch(c){ke(e,e.return,c)}}var fi=!1,Ye=!1,Jl=!1,Hp=typeof WeakSet=="function"?WeakSet:Set,Je=null;function Wv(e,t){if(e=e.containerInfo,bc=Lo,e=Zu(e),Gr(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var n=i.getSelection&&i.getSelection();if(n&&n.rangeCount!==0){i=n.anchorNode;var o=n.anchorOffset,c=n.focusNode;n=n.focusOffset;try{i.nodeType,c.nodeType}catch{i=null;break e}var u=0,h=-1,x=-1,E=0,U=0,z=e,M=null;t:for(;;){for(var R;z!==i||o!==0&&z.nodeType!==3||(h=u+o),z!==c||n!==0&&z.nodeType!==3||(x=u+n),z.nodeType===3&&(u+=z.nodeValue.length),(R=z.firstChild)!==null;)M=z,z=R;for(;;){if(z===e)break t;if(M===i&&++E===o&&(h=u),M===c&&++U===n&&(x=u),(R=z.nextSibling)!==null)break;z=M,M=z.parentNode}z=R}i=h===-1||x===-1?null:{start:h,end:x}}else i=null}i=i||{start:0,end:0}}else i=null;for(vc={focusedElem:e,selectionRange:i},Lo=!1,Je=t;Je!==null;)if(t=Je,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Je=e;else for(;Je!==null;){switch(t=Je,c=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(i=0;i<e.length;i++)o=e[i],o.ref.impl=o.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&c!==null){e=void 0,i=t,o=c.memoizedProps,c=c.memoizedState,n=i.stateNode;try{var Q=fa(i.type,o);e=n.getSnapshotBeforeUpdate(Q,c),n.__reactInternalSnapshotBeforeUpdate=e}catch(ie){ke(i,i.return,ie)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,i=e.nodeType,i===9)Tc(e);else if(i===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Tc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=t.sibling,e!==null){e.return=t.return,Je=e;break}Je=t.return}}function Bp(e,t,i){var n=i.flags;switch(i.tag){case 0:case 11:case 15:mi(e,i),n&4&&Yn(5,i);break;case 1:if(mi(e,i),n&4)if(e=i.stateNode,t===null)try{e.componentDidMount()}catch(u){ke(i,i.return,u)}else{var o=fa(i.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(o,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){ke(i,i.return,u)}}n&64&&qp(i),n&512&&Xn(i,i.return);break;case 3:if(mi(e,i),n&64&&(e=i.updateQueue,e!==null)){if(t=null,i.child!==null)switch(i.child.tag){case 27:case 5:t=i.child.stateNode;break;case 1:t=i.child.stateNode}try{kf(e,t)}catch(u){ke(i,i.return,u)}}break;case 27:t===null&&n&4&&Vp(i);case 26:case 5:mi(e,i),t===null&&n&4&&Op(i),n&512&&Xn(i,i.return);break;case 12:mi(e,i);break;case 31:mi(e,i),n&4&&Ip(e,i);break;case 13:mi(e,i),n&4&&Gp(e,i),n&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=rx.bind(null,i),Ax(e,i))));break;case 22:if(n=i.memoizedState!==null||fi,!n){t=t!==null&&t.memoizedState!==null||Ye,o=fi;var c=Ye;fi=n,(Ye=t)&&!c?gi(e,i,(i.subtreeFlags&8772)!==0):mi(e,i),fi=o,Ye=c}break;case 30:break;default:mi(e,i)}}function _p(e){var t=e.alternate;t!==null&&(e.alternate=null,_p(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ar(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ue=null,pt=!1;function pi(e,t,i){for(i=i.child;i!==null;)Pp(e,t,i),i=i.sibling}function Pp(e,t,i){if(vt&&typeof vt.onCommitFiberUnmount=="function")try{vt.onCommitFiberUnmount(hn,i)}catch{}switch(i.tag){case 26:Ye||Kt(i,t),pi(e,t,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ye||Kt(i,t);var n=Ue,o=pt;Vi(i.type)&&(Ue=i.stateNode,pt=!1),pi(e,t,i),ts(i.stateNode),Ue=n,pt=o;break;case 5:Ye||Kt(i,t);case 6:if(n=Ue,o=pt,Ue=null,pi(e,t,i),Ue=n,pt=o,Ue!==null)if(pt)try{(Ue.nodeType===9?Ue.body:Ue.nodeName==="HTML"?Ue.ownerDocument.body:Ue).removeChild(i.stateNode)}catch(c){ke(i,t,c)}else try{Ue.removeChild(i.stateNode)}catch(c){ke(i,t,c)}break;case 18:Ue!==null&&(pt?(e=Ue,qm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),sn(e)):qm(Ue,i.stateNode));break;case 4:n=Ue,o=pt,Ue=i.stateNode.containerInfo,pt=!0,pi(e,t,i),Ue=n,pt=o;break;case 0:case 11:case 14:case 15:Di(2,i,t),Ye||Di(4,i,t),pi(e,t,i);break;case 1:Ye||(Kt(i,t),n=i.stateNode,typeof n.componentWillUnmount=="function"&&zp(i,t,n)),pi(e,t,i);break;case 21:pi(e,t,i);break;case 22:Ye=(n=Ye)||i.memoizedState!==null,pi(e,t,i),Ye=n;break;default:pi(e,t,i)}}function Ip(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{sn(e)}catch(i){ke(t,t.return,i)}}}function Gp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{sn(e)}catch(i){ke(t,t.return,i)}}function $v(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Hp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Hp),t;default:throw Error(r(435,e.tag))}}function yo(e,t){var i=$v(e);t.forEach(function(n){if(!i.has(n)){i.add(n);var o=lx.bind(null,e,n);n.then(o,o)}})}function mt(e,t){var i=t.deletions;if(i!==null)for(var n=0;n<i.length;n++){var o=i[n],c=e,u=t,h=u;e:for(;h!==null;){switch(h.tag){case 27:if(Vi(h.type)){Ue=h.stateNode,pt=!1;break e}break;case 5:Ue=h.stateNode,pt=!1;break e;case 3:case 4:Ue=h.stateNode.containerInfo,pt=!0;break e}h=h.return}if(Ue===null)throw Error(r(160));Pp(c,u,o),Ue=null,pt=!1,c=o.alternate,c!==null&&(c.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Yp(t,e),t=t.sibling}var Pt=null;function Yp(e,t){var i=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:mt(t,e),gt(e),n&4&&(Di(3,e,e.return),Yn(3,e),Di(5,e,e.return));break;case 1:mt(t,e),gt(e),n&512&&(Ye||i===null||Kt(i,i.return)),n&64&&fi&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:var o=Pt;if(mt(t,e),gt(e),n&512&&(Ye||i===null||Kt(i,i.return)),n&4){var c=i!==null?i.memoizedState:null;if(n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null){e:{n=e.type,i=e.memoizedProps,o=o.ownerDocument||o;t:switch(n){case"title":c=o.getElementsByTagName("title")[0],(!c||c[vn]||c[$e]||c.namespaceURI==="http://www.w3.org/2000/svg"||c.hasAttribute("itemprop"))&&(c=o.createElement(n),o.head.insertBefore(c,o.querySelector("head > title"))),at(c,n,i),c[$e]=e,Ze(c),n=c;break e;case"link":var u=Ym("link","href",o).get(n+(i.href||""));if(u){for(var h=0;h<u.length;h++)if(c=u[h],c.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&c.getAttribute("rel")===(i.rel==null?null:i.rel)&&c.getAttribute("title")===(i.title==null?null:i.title)&&c.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){u.splice(h,1);break t}}c=o.createElement(n),at(c,n,i),o.head.appendChild(c);break;case"meta":if(u=Ym("meta","content",o).get(n+(i.content||""))){for(h=0;h<u.length;h++)if(c=u[h],c.getAttribute("content")===(i.content==null?null:""+i.content)&&c.getAttribute("name")===(i.name==null?null:i.name)&&c.getAttribute("property")===(i.property==null?null:i.property)&&c.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&c.getAttribute("charset")===(i.charSet==null?null:i.charSet)){u.splice(h,1);break t}}c=o.createElement(n),at(c,n,i),o.head.appendChild(c);break;default:throw Error(r(468,n))}c[$e]=e,Ze(c),n=c}e.stateNode=n}else Xm(o,e.type,e.stateNode);else e.stateNode=Gm(o,n,e.memoizedProps);else c!==n?(c===null?i.stateNode!==null&&(i=i.stateNode,i.parentNode.removeChild(i)):c.count--,n===null?Xm(o,e.type,e.stateNode):Gm(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Ql(e,e.memoizedProps,i.memoizedProps)}break;case 27:mt(t,e),gt(e),n&512&&(Ye||i===null||Kt(i,i.return)),i!==null&&n&4&&Ql(e,e.memoizedProps,i.memoizedProps);break;case 5:if(mt(t,e),gt(e),n&512&&(Ye||i===null||Kt(i,i.return)),e.flags&32){o=e.stateNode;try{Aa(o,"")}catch(Q){ke(e,e.return,Q)}}n&4&&e.stateNode!=null&&(o=e.memoizedProps,Ql(e,o,i!==null?i.memoizedProps:o)),n&1024&&(Jl=!0);break;case 6:if(mt(t,e),gt(e),n&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,i=e.stateNode;try{i.nodeValue=n}catch(Q){ke(e,e.return,Q)}}break;case 3:if(Uo=null,o=Pt,Pt=Do(t.containerInfo),mt(t,e),Pt=o,gt(e),n&4&&i!==null&&i.memoizedState.isDehydrated)try{sn(t.containerInfo)}catch(Q){ke(e,e.return,Q)}Jl&&(Jl=!1,Xp(e));break;case 4:n=Pt,Pt=Do(e.stateNode.containerInfo),mt(t,e),gt(e),Pt=n;break;case 12:mt(t,e),gt(e);break;case 31:mt(t,e),gt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yo(e,n)));break;case 13:mt(t,e),gt(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(vo=bt()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yo(e,n)));break;case 22:o=e.memoizedState!==null;var x=i!==null&&i.memoizedState!==null,E=fi,U=Ye;if(fi=E||o,Ye=U||x,mt(t,e),Ye=U,fi=E,gt(e),n&8192)e:for(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,o&&(i===null||x||fi||Ye||pa(e)),i=null,t=e;;){if(t.tag===5||t.tag===26){if(i===null){x=i=t;try{if(c=x.stateNode,o)u=c.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{h=x.stateNode;var z=x.memoizedProps.style,M=z!=null&&z.hasOwnProperty("display")?z.display:null;h.style.display=M==null||typeof M=="boolean"?"":(""+M).trim()}}catch(Q){ke(x,x.return,Q)}}}else if(t.tag===6){if(i===null){x=t;try{x.stateNode.nodeValue=o?"":x.memoizedProps}catch(Q){ke(x,x.return,Q)}}}else if(t.tag===18){if(i===null){x=t;try{var R=x.stateNode;o?zm(R,!0):zm(x.stateNode,!1)}catch(Q){ke(x,x.return,Q)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;i===t&&(i=null),t=t.return}i===t&&(i=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,yo(e,i))));break;case 19:mt(t,e),gt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,yo(e,n)));break;case 30:break;case 21:break;default:mt(t,e),gt(e)}}function gt(e){var t=e.flags;if(t&2){try{for(var i,n=e.return;n!==null;){if(Lp(n)){i=n;break}n=n.return}if(i==null)throw Error(r(160));switch(i.tag){case 27:var o=i.stateNode,c=Kl(e);ho(e,c,o);break;case 5:var u=i.stateNode;i.flags&32&&(Aa(u,""),i.flags&=-33);var h=Kl(e);ho(e,h,u);break;case 3:case 4:var x=i.stateNode.containerInfo,E=Kl(e);Zl(e,E,x);break;default:throw Error(r(161))}}catch(U){ke(e,e.return,U)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Xp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Xp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function mi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Bp(e,t.alternate,t),t=t.sibling}function pa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Di(4,t,t.return),pa(t);break;case 1:Kt(t,t.return);var i=t.stateNode;typeof i.componentWillUnmount=="function"&&zp(t,t.return,i),pa(t);break;case 27:ts(t.stateNode);case 26:case 5:Kt(t,t.return),pa(t);break;case 22:t.memoizedState===null&&pa(t);break;case 30:pa(t);break;default:pa(t)}e=e.sibling}}function gi(e,t,i){for(i=i&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,o=e,c=t,u=c.flags;switch(c.tag){case 0:case 11:case 15:gi(o,c,i),Yn(4,c);break;case 1:if(gi(o,c,i),n=c,o=n.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(E){ke(n,n.return,E)}if(n=c,o=n.updateQueue,o!==null){var h=n.stateNode;try{var x=o.shared.hiddenCallbacks;if(x!==null)for(o.shared.hiddenCallbacks=null,o=0;o<x.length;o++)Sf(x[o],h)}catch(E){ke(n,n.return,E)}}i&&u&64&&qp(c),Xn(c,c.return);break;case 27:Vp(c);case 26:case 5:gi(o,c,i),i&&n===null&&u&4&&Op(c),Xn(c,c.return);break;case 12:gi(o,c,i);break;case 31:gi(o,c,i),i&&u&4&&Ip(o,c);break;case 13:gi(o,c,i),i&&u&4&&Gp(o,c);break;case 22:c.memoizedState===null&&gi(o,c,i),Xn(c,c.return);break;case 30:break;default:gi(o,c,i)}t=t.sibling}}function Wl(e,t){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&jn(i))}function $l(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&jn(e))}function It(e,t,i,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Fp(e,t,i,n),t=t.sibling}function Fp(e,t,i,n){var o=t.flags;switch(t.tag){case 0:case 11:case 15:It(e,t,i,n),o&2048&&Yn(9,t);break;case 1:It(e,t,i,n);break;case 3:It(e,t,i,n),o&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&jn(e)));break;case 12:if(o&2048){It(e,t,i,n),e=t.stateNode;try{var c=t.memoizedProps,u=c.id,h=c.onPostCommit;typeof h=="function"&&h(u,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(x){ke(t,t.return,x)}}else It(e,t,i,n);break;case 31:It(e,t,i,n);break;case 13:It(e,t,i,n);break;case 23:break;case 22:c=t.stateNode,u=t.alternate,t.memoizedState!==null?c._visibility&2?It(e,t,i,n):Fn(e,t):c._visibility&2?It(e,t,i,n):(c._visibility|=2,Fa(e,t,i,n,(t.subtreeFlags&10256)!==0||!1)),o&2048&&Wl(u,t);break;case 24:It(e,t,i,n),o&2048&&$l(t.alternate,t);break;default:It(e,t,i,n)}}function Fa(e,t,i,n,o){for(o=o&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var c=e,u=t,h=i,x=n,E=u.flags;switch(u.tag){case 0:case 11:case 15:Fa(c,u,h,x,o),Yn(8,u);break;case 23:break;case 22:var U=u.stateNode;u.memoizedState!==null?U._visibility&2?Fa(c,u,h,x,o):Fn(c,u):(U._visibility|=2,Fa(c,u,h,x,o)),o&&E&2048&&Wl(u.alternate,u);break;case 24:Fa(c,u,h,x,o),o&&E&2048&&$l(u.alternate,u);break;default:Fa(c,u,h,x,o)}t=t.sibling}}function Fn(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var i=e,n=t,o=n.flags;switch(n.tag){case 22:Fn(i,n),o&2048&&Wl(n.alternate,n);break;case 24:Fn(i,n),o&2048&&$l(n.alternate,n);break;default:Fn(i,n)}t=t.sibling}}var Qn=8192;function Qa(e,t,i){if(e.subtreeFlags&Qn)for(e=e.child;e!==null;)Qp(e,t,i),e=e.sibling}function Qp(e,t,i){switch(e.tag){case 26:Qa(e,t,i),e.flags&Qn&&e.memoizedState!==null&&Hx(i,Pt,e.memoizedState,e.memoizedProps);break;case 5:Qa(e,t,i);break;case 3:case 4:var n=Pt;Pt=Do(e.stateNode.containerInfo),Qa(e,t,i),Pt=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=Qn,Qn=16777216,Qa(e,t,i),Qn=n):Qa(e,t,i));break;default:Qa(e,t,i)}}function Kp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Kn(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];Je=n,Jp(n,e)}Kp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zp(e),e=e.sibling}function Zp(e){switch(e.tag){case 0:case 11:case 15:Kn(e),e.flags&2048&&Di(9,e,e.return);break;case 3:Kn(e);break;case 12:Kn(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,bo(e)):Kn(e);break;default:Kn(e)}}function bo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var n=t[i];Je=n,Jp(n,e)}Kp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Di(8,t,t.return),bo(t);break;case 22:i=t.stateNode,i._visibility&2&&(i._visibility&=-3,bo(t));break;default:bo(t)}e=e.sibling}}function Jp(e,t){for(;Je!==null;){var i=Je;switch(i.tag){case 0:case 11:case 15:Di(8,i,t);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var n=i.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:jn(i.memoizedState.cache)}if(n=i.child,n!==null)n.return=i,Je=n;else e:for(i=e;Je!==null;){n=Je;var o=n.sibling,c=n.return;if(_p(n),n===i){Je=null;break e}if(o!==null){o.return=c,Je=o;break e}Je=c}}}var ex={getCacheForType:function(e){var t=tt(Pe),i=t.data.get(e);return i===void 0&&(i=e(),t.data.set(e,i)),i},cacheSignal:function(){return tt(Pe).controller.signal}},tx=typeof WeakMap=="function"?WeakMap:Map,we=0,Ee=null,ue=null,pe=0,Se=0,Ct=null,ji=!1,Ka=!1,ec=!1,hi=0,ze=0,Ui=0,ma=0,tc=0,Nt=0,Za=0,Zn=null,ht=null,ic=!1,vo=0,Wp=0,xo=1/0,wo=null,qi=null,Qe=0,zi=null,Ja=null,yi=0,ac=0,nc=null,$p=null,Jn=0,sc=null;function At(){return(we&2)!==0&&pe!==0?pe&-pe:j.T!==null?uc():mu()}function em(){if(Nt===0)if((pe&536870912)===0||ye){var e=Es;Es<<=1,(Es&3932160)===0&&(Es=262144),Nt=e}else Nt=536870912;return e=St.current,e!==null&&(e.flags|=32),Nt}function yt(e,t,i){(e===Ee&&(Se===2||Se===9)||e.cancelPendingCommit!==null)&&(Wa(e,0),Oi(e,pe,Nt,!1)),bn(e,i),((we&2)===0||e!==Ee)&&(e===Ee&&((we&2)===0&&(ma|=i),ze===4&&Oi(e,pe,Nt,!1)),Zt(e))}function tm(e,t,i){if((we&6)!==0)throw Error(r(327));var n=!i&&(t&127)===0&&(t&e.expiredLanes)===0||yn(e,t),o=n?nx(e,t):rc(e,t,!0),c=n;do{if(o===0){Ka&&!n&&Oi(e,t,0,!1);break}else{if(i=e.current.alternate,c&&!ix(i)){o=rc(e,t,!1),c=!1;continue}if(o===2){if(c=t,e.errorRecoveryDisabledLanes&c)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var h=e;o=Zn;var x=h.current.memoizedState.isDehydrated;if(x&&(Wa(h,u).flags|=256),u=rc(h,u,!1),u!==2){if(ec&&!x){h.errorRecoveryDisabledLanes|=c,ma|=c,o=4;break e}c=ht,ht=o,c!==null&&(ht===null?ht=c:ht.push.apply(ht,c))}o=u}if(c=!1,o!==2)continue}}if(o===1){Wa(e,0),Oi(e,t,0,!0);break}e:{switch(n=e,c=o,c){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t)break;case 6:Oi(n,t,Nt,!ji);break e;case 2:ht=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(o=vo+300-bt(),10<o)){if(Oi(n,t,Nt,!ji),Rs(n,0,!0)!==0)break e;yi=t,n.timeoutHandle=jm(im.bind(null,n,i,ht,wo,ic,t,Nt,ma,Za,ji,c,"Throttled",-0,0),o);break e}im(n,i,ht,wo,ic,t,Nt,ma,Za,ji,c,null,-0,0)}}break}while(!0);Zt(e)}function im(e,t,i,n,o,c,u,h,x,E,U,z,M,R){if(e.timeoutHandle=-1,z=t.subtreeFlags,z&8192||(z&16785408)===16785408){z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ii},Qp(t,c,z);var Q=(c&62914560)===c?vo-bt():(c&4194048)===c?Wp-bt():0;if(Q=Bx(z,Q),Q!==null){yi=c,e.cancelPendingCommit=Q(dm.bind(null,e,t,c,i,n,o,u,h,x,U,z,null,M,R)),Oi(e,c,u,!E);return}}dm(e,t,c,i,n,o,u,h,x)}function ix(e){for(var t=e;;){var i=t.tag;if((i===0||i===11||i===15)&&t.flags&16384&&(i=t.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var n=0;n<i.length;n++){var o=i[n],c=o.getSnapshot;o=o.value;try{if(!wt(c(),o))return!1}catch{return!1}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Oi(e,t,i,n){t&=~tc,t&=~ma,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var o=t;0<o;){var c=31-xt(o),u=1<<c;n[c]=-1,o&=~u}i!==0&&uu(e,i,t)}function To(){return(we&6)===0?(Wn(0),!1):!0}function oc(){if(ue!==null){if(Se===0)var e=ue.return;else e=ue,oi=sa=null,Tl(e),Pa=null,qn=0,e=ue;for(;e!==null;)Up(e.alternate,e),e=e.return;ue=null}}function Wa(e,t){var i=e.timeoutHandle;i!==-1&&(e.timeoutHandle=-1,Tx(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),yi=0,oc(),Ee=e,ue=i=ni(e.current,null),pe=t,Se=0,Ct=null,ji=!1,Ka=yn(e,t),ec=!1,Za=Nt=tc=ma=Ui=ze=0,ht=Zn=null,ic=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var o=31-xt(n),c=1<<o;t|=e[o],n&=~c}return hi=t,Ps(),i}function am(e,t){re=null,j.H=Pn,t===_a||t===Zs?(t=vf(),Se=3):t===dl?(t=vf(),Se=4):Se=t===Vl?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Ct=t,ue===null&&(ze=1,uo(e,jt(t,e.current)))}function nm(){var e=St.current;return e===null?!0:(pe&4194048)===pe?Ot===null:(pe&62914560)===pe||(pe&536870912)!==0?e===Ot:!1}function sm(){var e=j.H;return j.H=Pn,e===null?Pn:e}function om(){var e=j.A;return j.A=ex,e}function So(){ze=4,ji||(pe&4194048)!==pe&&St.current!==null||(Ka=!0),(Ui&134217727)===0&&(ma&134217727)===0||Ee===null||Oi(Ee,pe,Nt,!1)}function rc(e,t,i){var n=we;we|=2;var o=sm(),c=om();(Ee!==e||pe!==t)&&(wo=null,Wa(e,t)),t=!1;var u=ze;e:do try{if(Se!==0&&ue!==null){var h=ue,x=Ct;switch(Se){case 8:oc(),u=6;break e;case 3:case 2:case 9:case 6:St.current===null&&(t=!0);var E=Se;if(Se=0,Ct=null,$a(e,h,x,E),i&&Ka){u=0;break e}break;default:E=Se,Se=0,Ct=null,$a(e,h,x,E)}}ax(),u=ze;break}catch(U){am(e,U)}while(!0);return t&&e.shellSuspendCounter++,oi=sa=null,we=n,j.H=o,j.A=c,ue===null&&(Ee=null,pe=0,Ps()),u}function ax(){for(;ue!==null;)rm(ue)}function nx(e,t){var i=we;we|=2;var n=sm(),o=om();Ee!==e||pe!==t?(wo=null,xo=bt()+500,Wa(e,t)):Ka=yn(e,t);e:do try{if(Se!==0&&ue!==null){t=ue;var c=Ct;t:switch(Se){case 1:Se=0,Ct=null,$a(e,t,c,1);break;case 2:case 9:if(yf(c)){Se=0,Ct=null,lm(t);break}t=function(){Se!==2&&Se!==9||Ee!==e||(Se=7),Zt(e)},c.then(t,t);break e;case 3:Se=7;break e;case 4:Se=5;break e;case 7:yf(c)?(Se=0,Ct=null,lm(t)):(Se=0,Ct=null,$a(e,t,c,7));break;case 5:var u=null;switch(ue.tag){case 26:u=ue.memoizedState;case 5:case 27:var h=ue;if(u?Fm(u):h.stateNode.complete){Se=0,Ct=null;var x=h.sibling;if(x!==null)ue=x;else{var E=h.return;E!==null?(ue=E,ko(E)):ue=null}break t}}Se=0,Ct=null,$a(e,t,c,5);break;case 6:Se=0,Ct=null,$a(e,t,c,6);break;case 8:oc(),ze=6;break e;default:throw Error(r(462))}}sx();break}catch(U){am(e,U)}while(!0);return oi=sa=null,j.H=n,j.A=o,we=i,ue!==null?0:(Ee=null,pe=0,Ps(),ze)}function sx(){for(;ue!==null&&!Eb();)rm(ue)}function rm(e){var t=Dp(e.alternate,e,hi);e.memoizedProps=e.pendingProps,t===null?ko(e):ue=t}function lm(e){var t=e,i=t.alternate;switch(t.tag){case 15:case 0:t=Cp(i,t,t.pendingProps,t.type,void 0,pe);break;case 11:t=Cp(i,t,t.pendingProps,t.type.render,t.ref,pe);break;case 5:Tl(t);default:Up(i,t),t=ue=of(t,hi),t=Dp(i,t,hi)}e.memoizedProps=e.pendingProps,t===null?ko(e):ue=t}function $a(e,t,i,n){oi=sa=null,Tl(t),Pa=null,qn=0;var o=t.return;try{if(Fv(e,o,t,i,pe)){ze=1,uo(e,jt(i,e.current)),ue=null;return}}catch(c){if(o!==null)throw ue=o,c;ze=1,uo(e,jt(i,e.current)),ue=null;return}t.flags&32768?(ye||n===1?e=!0:Ka||(pe&536870912)!==0?e=!1:(ji=e=!0,(n===2||n===9||n===3||n===6)&&(n=St.current,n!==null&&n.tag===13&&(n.flags|=16384))),cm(t,e)):ko(t)}function ko(e){var t=e;do{if((t.flags&32768)!==0){cm(t,ji);return}e=t.return;var i=Zv(t.alternate,t,hi);if(i!==null){ue=i;return}if(t=t.sibling,t!==null){ue=t;return}ue=t=e}while(t!==null);ze===0&&(ze=5)}function cm(e,t){do{var i=Jv(e.alternate,e);if(i!==null){i.flags&=32767,ue=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!t&&(e=e.sibling,e!==null)){ue=e;return}ue=e=i}while(e!==null);ze=6,ue=null}function dm(e,t,i,n,o,c,u,h,x){e.cancelPendingCommit=null;do Co();while(Qe!==0);if((we&6)!==0)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));if(c=t.lanes|t.childLanes,c|=Kr,Vb(e,i,c,u,h,x),e===Ee&&(ue=Ee=null,pe=0),Ja=t,zi=e,yi=i,ac=c,nc=o,$p=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,cx(Ns,function(){return gm(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=j.T,j.T=null,o=G.p,G.p=2,u=we,we|=4;try{Wv(e,t,i)}finally{we=u,G.p=o,j.T=n}}Qe=1,um(),fm(),pm()}}function um(){if(Qe===1){Qe=0;var e=zi,t=Ja,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=j.T,j.T=null;var n=G.p;G.p=2;var o=we;we|=4;try{Yp(t,e);var c=vc,u=Zu(e.containerInfo),h=c.focusedElem,x=c.selectionRange;if(u!==h&&h&&h.ownerDocument&&Ku(h.ownerDocument.documentElement,h)){if(x!==null&&Gr(h)){var E=x.start,U=x.end;if(U===void 0&&(U=E),"selectionStart"in h)h.selectionStart=E,h.selectionEnd=Math.min(U,h.value.length);else{var z=h.ownerDocument||document,M=z&&z.defaultView||window;if(M.getSelection){var R=M.getSelection(),Q=h.textContent.length,ie=Math.min(x.start,Q),Ae=x.end===void 0?ie:Math.min(x.end,Q);!R.extend&&ie>Ae&&(u=Ae,Ae=ie,ie=u);var k=Qu(h,ie),T=Qu(h,Ae);if(k&&T&&(R.rangeCount!==1||R.anchorNode!==k.node||R.anchorOffset!==k.offset||R.focusNode!==T.node||R.focusOffset!==T.offset)){var A=z.createRange();A.setStart(k.node,k.offset),R.removeAllRanges(),ie>Ae?(R.addRange(A),R.extend(T.node,T.offset)):(A.setEnd(T.node,T.offset),R.addRange(A))}}}}for(z=[],R=h;R=R.parentNode;)R.nodeType===1&&z.push({element:R,left:R.scrollLeft,top:R.scrollTop});for(typeof h.focus=="function"&&h.focus(),h=0;h<z.length;h++){var q=z[h];q.element.scrollLeft=q.left,q.element.scrollTop=q.top}}Lo=!!bc,vc=bc=null}finally{we=o,G.p=n,j.T=i}}e.current=t,Qe=2}}function fm(){if(Qe===2){Qe=0;var e=zi,t=Ja,i=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||i){i=j.T,j.T=null;var n=G.p;G.p=2;var o=we;we|=4;try{Bp(e,t.alternate,t)}finally{we=o,G.p=n,j.T=i}}Qe=3}}function pm(){if(Qe===4||Qe===3){Qe=0,Mb();var e=zi,t=Ja,i=yi,n=$p;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Qe=5:(Qe=0,Ja=zi=null,mm(e,e.pendingLanes));var o=e.pendingLanes;if(o===0&&(qi=null),Cr(i),t=t.stateNode,vt&&typeof vt.onCommitFiberRoot=="function")try{vt.onCommitFiberRoot(hn,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=j.T,o=G.p,G.p=2,j.T=null;try{for(var c=e.onRecoverableError,u=0;u<n.length;u++){var h=n[u];c(h.value,{componentStack:h.stack})}}finally{j.T=t,G.p=o}}(yi&3)!==0&&Co(),Zt(e),o=e.pendingLanes,(i&261930)!==0&&(o&42)!==0?e===sc?Jn++:(Jn=0,sc=e):Jn=0,Wn(0)}}function mm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,jn(t)))}function Co(){return um(),fm(),pm(),gm()}function gm(){if(Qe!==5)return!1;var e=zi,t=ac;ac=0;var i=Cr(yi),n=j.T,o=G.p;try{G.p=32>i?32:i,j.T=null,i=nc,nc=null;var c=zi,u=yi;if(Qe=0,Ja=zi=null,yi=0,(we&6)!==0)throw Error(r(331));var h=we;if(we|=4,Zp(c.current),Fp(c,c.current,u,i),we=h,Wn(0,!1),vt&&typeof vt.onPostCommitFiberRoot=="function")try{vt.onPostCommitFiberRoot(hn,c)}catch{}return!0}finally{G.p=o,j.T=n,mm(e,t)}}function hm(e,t,i){t=jt(i,t),t=Ll(e.stateNode,t,2),e=Ei(e,t,2),e!==null&&(bn(e,2),Zt(e))}function ke(e,t,i){if(e.tag===3)hm(e,e,i);else for(;t!==null;){if(t.tag===3){hm(t,e,i);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(qi===null||!qi.has(n))){e=jt(i,e),i=yp(2),n=Ei(t,i,2),n!==null&&(bp(i,n,t,e),bn(n,2),Zt(n));break}}t=t.return}}function lc(e,t,i){var n=e.pingCache;if(n===null){n=e.pingCache=new tx;var o=new Set;n.set(t,o)}else o=n.get(t),o===void 0&&(o=new Set,n.set(t,o));o.has(i)||(ec=!0,o.add(i),e=ox.bind(null,e,t,i),t.then(e,e))}function ox(e,t,i){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,Ee===e&&(pe&i)===i&&(ze===4||ze===3&&(pe&62914560)===pe&&300>bt()-vo?(we&2)===0&&Wa(e,0):tc|=i,Za===pe&&(Za=0)),Zt(e)}function ym(e,t){t===0&&(t=du()),e=ia(e,t),e!==null&&(bn(e,t),Zt(e))}function rx(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),ym(e,i)}function lx(e,t){var i=0;switch(e.tag){case 31:case 13:var n=e.stateNode,o=e.memoizedState;o!==null&&(i=o.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(r(314))}n!==null&&n.delete(t),ym(e,i)}function cx(e,t){return wr(e,t)}var No=null,en=null,cc=!1,Ao=!1,dc=!1,Li=0;function Zt(e){e!==en&&e.next===null&&(en===null?No=en=e:en=en.next=e),Ao=!0,cc||(cc=!0,ux())}function Wn(e,t){if(!dc&&Ao){dc=!0;do for(var i=!1,n=No;n!==null;){if(e!==0){var o=n.pendingLanes;if(o===0)var c=0;else{var u=n.suspendedLanes,h=n.pingedLanes;c=(1<<31-xt(42|e)+1)-1,c&=o&~(u&~h),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,wm(n,c))}else c=pe,c=Rs(n,n===Ee?c:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(c&3)===0||yn(n,c)||(i=!0,wm(n,c));n=n.next}while(i);dc=!1}}function dx(){bm()}function bm(){Ao=cc=!1;var e=0;Li!==0&&wx()&&(e=Li);for(var t=bt(),i=null,n=No;n!==null;){var o=n.next,c=vm(n,t);c===0?(n.next=null,i===null?No=o:i.next=o,o===null&&(en=i)):(i=n,(e!==0||(c&3)!==0)&&(Ao=!0)),n=o}Qe!==0&&Qe!==5||Wn(e),Li!==0&&(Li=0)}function vm(e,t){for(var i=e.suspendedLanes,n=e.pingedLanes,o=e.expirationTimes,c=e.pendingLanes&-62914561;0<c;){var u=31-xt(c),h=1<<u,x=o[u];x===-1?((h&i)===0||(h&n)!==0)&&(o[u]=Lb(h,t)):x<=t&&(e.expiredLanes|=h),c&=~h}if(t=Ee,i=pe,i=Rs(e,e===t?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,i===0||e===t&&(Se===2||Se===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Tr(n),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||yn(e,i)){if(t=i&-i,t===e.callbackPriority)return t;switch(n!==null&&Tr(n),Cr(i)){case 2:case 8:i=lu;break;case 32:i=Ns;break;case 268435456:i=cu;break;default:i=Ns}return n=xm.bind(null,e),i=wr(i,n),e.callbackPriority=t,e.callbackNode=i,t}return n!==null&&n!==null&&Tr(n),e.callbackPriority=2,e.callbackNode=null,2}function xm(e,t){if(Qe!==0&&Qe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(Co()&&e.callbackNode!==i)return null;var n=pe;return n=Rs(e,e===Ee?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(tm(e,n,t),vm(e,bt()),e.callbackNode!=null&&e.callbackNode===i?xm.bind(null,e):null)}function wm(e,t){if(Co())return null;tm(e,t,!0)}function ux(){Sx(function(){(we&6)!==0?wr(ru,dx):bm()})}function uc(){if(Li===0){var e=Ha;e===0&&(e=As,As<<=1,(As&261888)===0&&(As=256)),Li=e}return Li}function Tm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:qs(""+e)}function Sm(e,t){var i=t.ownerDocument.createElement("input");return i.name=t.name,i.value=t.value,e.id&&i.setAttribute("form",e.id),t.parentNode.insertBefore(i,t),e=new FormData(e),i.parentNode.removeChild(i),e}function fx(e,t,i,n,o){if(t==="submit"&&i&&i.stateNode===o){var c=Tm((o[ut]||null).action),u=n.submitter;u&&(t=(t=u[ut]||null)?Tm(t.formAction):u.getAttribute("formAction"),t!==null&&(c=t,u=null));var h=new Vs("action","action",null,n,o);e.push({event:h,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Li!==0){var x=u?Sm(o,u):new FormData(o);Dl(i,{pending:!0,data:x,method:o.method,action:c},null,x)}}else typeof c=="function"&&(h.preventDefault(),x=u?Sm(o,u):new FormData(o),Dl(i,{pending:!0,data:x,method:o.method,action:c},c,x))},currentTarget:o}]})}}for(var fc=0;fc<Qr.length;fc++){var pc=Qr[fc],px=pc.toLowerCase(),mx=pc[0].toUpperCase()+pc.slice(1);_t(px,"on"+mx)}_t($u,"onAnimationEnd"),_t(ef,"onAnimationIteration"),_t(tf,"onAnimationStart"),_t("dblclick","onDoubleClick"),_t("focusin","onFocus"),_t("focusout","onBlur"),_t(Rv,"onTransitionRun"),_t(Dv,"onTransitionStart"),_t(jv,"onTransitionCancel"),_t(af,"onTransitionEnd"),Ca("onMouseEnter",["mouseout","mouseover"]),Ca("onMouseLeave",["mouseout","mouseover"]),Ca("onPointerEnter",["pointerout","pointerover"]),Ca("onPointerLeave",["pointerout","pointerover"]),Wi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Wi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Wi("onBeforeInput",["compositionend","keypress","textInput","paste"]),Wi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Wi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Wi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $n="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($n));function km(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var n=e[i],o=n.event;n=n.listeners;e:{var c=void 0;if(t)for(var u=n.length-1;0<=u;u--){var h=n[u],x=h.instance,E=h.currentTarget;if(h=h.listener,x!==c&&o.isPropagationStopped())break e;c=h,o.currentTarget=E;try{c(o)}catch(U){_s(U)}o.currentTarget=null,c=x}else for(u=0;u<n.length;u++){if(h=n[u],x=h.instance,E=h.currentTarget,h=h.listener,x!==c&&o.isPropagationStopped())break e;c=h,o.currentTarget=E;try{c(o)}catch(U){_s(U)}o.currentTarget=null,c=x}}}}function fe(e,t){var i=t[Nr];i===void 0&&(i=t[Nr]=new Set);var n=e+"__bubble";i.has(n)||(Cm(t,e,2,!1),i.add(n))}function mc(e,t,i){var n=0;t&&(n|=4),Cm(i,e,n,t)}var Eo="_reactListening"+Math.random().toString(36).slice(2);function gc(e){if(!e[Eo]){e[Eo]=!0,yu.forEach(function(i){i!=="selectionchange"&&(gx.has(i)||mc(i,!1,e),mc(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Eo]||(t[Eo]=!0,mc("selectionchange",!1,t))}}function Cm(e,t,i,n){switch(eg(t)){case 2:var o=Ix;break;case 8:o=Gx;break;default:o=Rc}i=o.bind(null,t,i,e),o=void 0,!zr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),n?o!==void 0?e.addEventListener(t,i,{capture:!0,passive:o}):e.addEventListener(t,i,!0):o!==void 0?e.addEventListener(t,i,{passive:o}):e.addEventListener(t,i,!1)}function hc(e,t,i,n,o){var c=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var h=n.stateNode.containerInfo;if(h===o)break;if(u===4)for(u=n.return;u!==null;){var x=u.tag;if((x===3||x===4)&&u.stateNode.containerInfo===o)return;u=u.return}for(;h!==null;){if(u=Ta(h),u===null)return;if(x=u.tag,x===5||x===6||x===26||x===27){n=c=u;continue e}h=h.parentNode}}n=n.return}Mu(function(){var E=c,U=Ur(i),z=[];e:{var M=nf.get(e);if(M!==void 0){var R=Vs,Q=e;switch(e){case"keypress":if(Os(i)===0)break e;case"keydown":case"keyup":R=lv;break;case"focusin":Q="focus",R=Hr;break;case"focusout":Q="blur",R=Hr;break;case"beforeblur":case"afterblur":R=Hr;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":R=ju;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":R=Zb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":R=uv;break;case $u:case ef:case tf:R=$b;break;case af:R=pv;break;case"scroll":case"scrollend":R=Qb;break;case"wheel":R=gv;break;case"copy":case"cut":case"paste":R=tv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":R=qu;break;case"toggle":case"beforetoggle":R=yv}var ie=(t&4)!==0,Ae=!ie&&(e==="scroll"||e==="scrollend"),k=ie?M!==null?M+"Capture":null:M;ie=[];for(var T=E,A;T!==null;){var q=T;if(A=q.stateNode,q=q.tag,q!==5&&q!==26&&q!==27||A===null||k===null||(q=wn(T,k),q!=null&&ie.push(es(T,q,A))),Ae)break;T=T.return}0<ie.length&&(M=new R(M,Q,null,i,U),z.push({event:M,listeners:ie}))}}if((t&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",R=e==="mouseout"||e==="pointerout",M&&i!==jr&&(Q=i.relatedTarget||i.fromElement)&&(Ta(Q)||Q[wa]))break e;if((R||M)&&(M=U.window===U?U:(M=U.ownerDocument)?M.defaultView||M.parentWindow:window,R?(Q=i.relatedTarget||i.toElement,R=E,Q=Q?Ta(Q):null,Q!==null&&(Ae=p(Q),ie=Q.tag,Q!==Ae||ie!==5&&ie!==27&&ie!==6)&&(Q=null)):(R=null,Q=E),R!==Q)){if(ie=ju,q="onMouseLeave",k="onMouseEnter",T="mouse",(e==="pointerout"||e==="pointerover")&&(ie=qu,q="onPointerLeave",k="onPointerEnter",T="pointer"),Ae=R==null?M:xn(R),A=Q==null?M:xn(Q),M=new ie(q,T+"leave",R,i,U),M.target=Ae,M.relatedTarget=A,q=null,Ta(U)===E&&(ie=new ie(k,T+"enter",Q,i,U),ie.target=A,ie.relatedTarget=Ae,q=ie),Ae=q,R&&Q)t:{for(ie=hx,k=R,T=Q,A=0,q=k;q;q=ie(q))A++;q=0;for(var te=T;te;te=ie(te))q++;for(;0<A-q;)k=ie(k),A--;for(;0<q-A;)T=ie(T),q--;for(;A--;){if(k===T||T!==null&&k===T.alternate){ie=k;break t}k=ie(k),T=ie(T)}ie=null}else ie=null;R!==null&&Nm(z,M,R,ie,!1),Q!==null&&Ae!==null&&Nm(z,Ae,Q,ie,!0)}}e:{if(M=E?xn(E):window,R=M.nodeName&&M.nodeName.toLowerCase(),R==="select"||R==="input"&&M.type==="file")var ve=Pu;else if(Bu(M))if(Iu)ve=Av;else{ve=Cv;var J=kv}else R=M.nodeName,!R||R.toLowerCase()!=="input"||M.type!=="checkbox"&&M.type!=="radio"?E&&Dr(E.elementType)&&(ve=Pu):ve=Nv;if(ve&&(ve=ve(e,E))){_u(z,ve,i,U);break e}J&&J(e,M,E),e==="focusout"&&E&&M.type==="number"&&E.memoizedProps.value!=null&&Rr(M,"number",M.value)}switch(J=E?xn(E):window,e){case"focusin":(Bu(J)||J.contentEditable==="true")&&(Da=J,Yr=E,Mn=null);break;case"focusout":Mn=Yr=Da=null;break;case"mousedown":Xr=!0;break;case"contextmenu":case"mouseup":case"dragend":Xr=!1,Ju(z,i,U);break;case"selectionchange":if(Mv)break;case"keydown":case"keyup":Ju(z,i,U)}var ce;if(_r)e:{switch(e){case"compositionstart":var me="onCompositionStart";break e;case"compositionend":me="onCompositionEnd";break e;case"compositionupdate":me="onCompositionUpdate";break e}me=void 0}else Ra?Vu(e,i)&&(me="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(me="onCompositionStart");me&&(zu&&i.locale!=="ko"&&(Ra||me!=="onCompositionStart"?me==="onCompositionEnd"&&Ra&&(ce=Ru()):(wi=U,Or="value"in wi?wi.value:wi.textContent,Ra=!0)),J=Mo(E,me),0<J.length&&(me=new Uu(me,e,null,i,U),z.push({event:me,listeners:J}),ce?me.data=ce:(ce=Hu(i),ce!==null&&(me.data=ce)))),(ce=vv?xv(e,i):wv(e,i))&&(me=Mo(E,"onBeforeInput"),0<me.length&&(J=new Uu("onBeforeInput","beforeinput",null,i,U),z.push({event:J,listeners:me}),J.data=ce)),fx(z,e,E,i,U)}km(z,t)})}function es(e,t,i){return{instance:e,listener:t,currentTarget:i}}function Mo(e,t){for(var i=t+"Capture",n=[];e!==null;){var o=e,c=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||c===null||(o=wn(e,i),o!=null&&n.unshift(es(e,o,c)),o=wn(e,t),o!=null&&n.push(es(e,o,c))),e.tag===3)return n;e=e.return}return[]}function hx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Nm(e,t,i,n,o){for(var c=t._reactName,u=[];i!==null&&i!==n;){var h=i,x=h.alternate,E=h.stateNode;if(h=h.tag,x!==null&&x===n)break;h!==5&&h!==26&&h!==27||E===null||(x=E,o?(E=wn(i,c),E!=null&&u.unshift(es(i,E,x))):o||(E=wn(i,c),E!=null&&u.push(es(i,E,x)))),i=i.return}u.length!==0&&e.push({event:t,listeners:u})}var yx=/\r\n?/g,bx=/\u0000|\uFFFD/g;function Am(e){return(typeof e=="string"?e:""+e).replace(yx,`
`).replace(bx,"")}function Em(e,t){return t=Am(t),Am(e)===t}function Ne(e,t,i,n,o,c){switch(i){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Aa(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Aa(e,""+n);break;case"className":js(e,"class",n);break;case"tabIndex":js(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":js(e,i,n);break;case"style":Au(e,n,c);break;case"data":if(t!=="object"){js(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||i!=="href")){e.removeAttribute(i);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=qs(""+n),e.setAttribute(i,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(t!=="input"&&Ne(e,t,"name",o.name,o,null),Ne(e,t,"formEncType",o.formEncType,o,null),Ne(e,t,"formMethod",o.formMethod,o,null),Ne(e,t,"formTarget",o.formTarget,o,null)):(Ne(e,t,"encType",o.encType,o,null),Ne(e,t,"method",o.method,o,null),Ne(e,t,"target",o.target,o,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(i);break}n=qs(""+n),e.setAttribute(i,n);break;case"onClick":n!=null&&(e.onclick=ii);break;case"onScroll":n!=null&&fe("scroll",e);break;case"onScrollEnd":n!=null&&fe("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(r(61));if(i=n.__html,i!=null){if(o.children!=null)throw Error(r(60));e.innerHTML=i}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}i=qs(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""+n):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":n===!0?e.setAttribute(i,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(i,n):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(i,n):e.removeAttribute(i);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(i):e.setAttribute(i,n);break;case"popover":fe("beforetoggle",e),fe("toggle",e),Ds(e,"popover",n);break;case"xlinkActuate":ti(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":ti(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":ti(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":ti(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":ti(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":ti(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":ti(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":ti(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":ti(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Ds(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(i=Xb.get(i)||i,Ds(e,i,n))}}function yc(e,t,i,n,o,c){switch(i){case"style":Au(e,n,c);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(r(61));if(i=n.__html,i!=null){if(o.children!=null)throw Error(r(60));e.innerHTML=i}}break;case"children":typeof n=="string"?Aa(e,n):(typeof n=="number"||typeof n=="bigint")&&Aa(e,""+n);break;case"onScroll":n!=null&&fe("scroll",e);break;case"onScrollEnd":n!=null&&fe("scrollend",e);break;case"onClick":n!=null&&(e.onclick=ii);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!bu.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(o=i.endsWith("Capture"),t=i.slice(2,o?i.length-7:void 0),c=e[ut]||null,c=c!=null?c[i]:null,typeof c=="function"&&e.removeEventListener(t,c,o),typeof n=="function")){typeof c!="function"&&c!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(t,n,o);break e}i in e?e[i]=n:n===!0?e.setAttribute(i,""):Ds(e,i,n)}}}function at(e,t,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":fe("error",e),fe("load",e);var n=!1,o=!1,c;for(c in i)if(i.hasOwnProperty(c)){var u=i[c];if(u!=null)switch(c){case"src":n=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Ne(e,t,c,u,i,null)}}o&&Ne(e,t,"srcSet",i.srcSet,i,null),n&&Ne(e,t,"src",i.src,i,null);return;case"input":fe("invalid",e);var h=c=u=o=null,x=null,E=null;for(n in i)if(i.hasOwnProperty(n)){var U=i[n];if(U!=null)switch(n){case"name":o=U;break;case"type":u=U;break;case"checked":x=U;break;case"defaultChecked":E=U;break;case"value":c=U;break;case"defaultValue":h=U;break;case"children":case"dangerouslySetInnerHTML":if(U!=null)throw Error(r(137,t));break;default:Ne(e,t,n,U,i,null)}}Su(e,c,h,x,E,u,o,!1);return;case"select":fe("invalid",e),n=u=c=null;for(o in i)if(i.hasOwnProperty(o)&&(h=i[o],h!=null))switch(o){case"value":c=h;break;case"defaultValue":u=h;break;case"multiple":n=h;default:Ne(e,t,o,h,i,null)}t=c,i=u,e.multiple=!!n,t!=null?Na(e,!!n,t,!1):i!=null&&Na(e,!!n,i,!0);return;case"textarea":fe("invalid",e),c=o=n=null;for(u in i)if(i.hasOwnProperty(u)&&(h=i[u],h!=null))switch(u){case"value":n=h;break;case"defaultValue":o=h;break;case"children":c=h;break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(r(91));break;default:Ne(e,t,u,h,i,null)}Cu(e,n,o,c);return;case"option":for(x in i)if(i.hasOwnProperty(x)&&(n=i[x],n!=null))switch(x){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Ne(e,t,x,n,i,null)}return;case"dialog":fe("beforetoggle",e),fe("toggle",e),fe("cancel",e),fe("close",e);break;case"iframe":case"object":fe("load",e);break;case"video":case"audio":for(n=0;n<$n.length;n++)fe($n[n],e);break;case"image":fe("error",e),fe("load",e);break;case"details":fe("toggle",e);break;case"embed":case"source":case"link":fe("error",e),fe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(E in i)if(i.hasOwnProperty(E)&&(n=i[E],n!=null))switch(E){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Ne(e,t,E,n,i,null)}return;default:if(Dr(t)){for(U in i)i.hasOwnProperty(U)&&(n=i[U],n!==void 0&&yc(e,t,U,n,i,void 0));return}}for(h in i)i.hasOwnProperty(h)&&(n=i[h],n!=null&&Ne(e,t,h,n,i,null))}function vx(e,t,i,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,c=null,u=null,h=null,x=null,E=null,U=null;for(R in i){var z=i[R];if(i.hasOwnProperty(R)&&z!=null)switch(R){case"checked":break;case"value":break;case"defaultValue":x=z;default:n.hasOwnProperty(R)||Ne(e,t,R,null,n,z)}}for(var M in n){var R=n[M];if(z=i[M],n.hasOwnProperty(M)&&(R!=null||z!=null))switch(M){case"type":c=R;break;case"name":o=R;break;case"checked":E=R;break;case"defaultChecked":U=R;break;case"value":u=R;break;case"defaultValue":h=R;break;case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(r(137,t));break;default:R!==z&&Ne(e,t,M,R,n,z)}}Mr(e,u,h,x,E,U,c,o);return;case"select":R=u=h=M=null;for(c in i)if(x=i[c],i.hasOwnProperty(c)&&x!=null)switch(c){case"value":break;case"multiple":R=x;default:n.hasOwnProperty(c)||Ne(e,t,c,null,n,x)}for(o in n)if(c=n[o],x=i[o],n.hasOwnProperty(o)&&(c!=null||x!=null))switch(o){case"value":M=c;break;case"defaultValue":h=c;break;case"multiple":u=c;default:c!==x&&Ne(e,t,o,c,n,x)}t=h,i=u,n=R,M!=null?Na(e,!!i,M,!1):!!n!=!!i&&(t!=null?Na(e,!!i,t,!0):Na(e,!!i,i?[]:"",!1));return;case"textarea":R=M=null;for(h in i)if(o=i[h],i.hasOwnProperty(h)&&o!=null&&!n.hasOwnProperty(h))switch(h){case"value":break;case"children":break;default:Ne(e,t,h,null,n,o)}for(u in n)if(o=n[u],c=i[u],n.hasOwnProperty(u)&&(o!=null||c!=null))switch(u){case"value":M=o;break;case"defaultValue":R=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(r(91));break;default:o!==c&&Ne(e,t,u,o,n,c)}ku(e,M,R);return;case"option":for(var Q in i)if(M=i[Q],i.hasOwnProperty(Q)&&M!=null&&!n.hasOwnProperty(Q))switch(Q){case"selected":e.selected=!1;break;default:Ne(e,t,Q,null,n,M)}for(x in n)if(M=n[x],R=i[x],n.hasOwnProperty(x)&&M!==R&&(M!=null||R!=null))switch(x){case"selected":e.selected=M&&typeof M!="function"&&typeof M!="symbol";break;default:Ne(e,t,x,M,n,R)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ie in i)M=i[ie],i.hasOwnProperty(ie)&&M!=null&&!n.hasOwnProperty(ie)&&Ne(e,t,ie,null,n,M);for(E in n)if(M=n[E],R=i[E],n.hasOwnProperty(E)&&M!==R&&(M!=null||R!=null))switch(E){case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(r(137,t));break;default:Ne(e,t,E,M,n,R)}return;default:if(Dr(t)){for(var Ae in i)M=i[Ae],i.hasOwnProperty(Ae)&&M!==void 0&&!n.hasOwnProperty(Ae)&&yc(e,t,Ae,void 0,n,M);for(U in n)M=n[U],R=i[U],!n.hasOwnProperty(U)||M===R||M===void 0&&R===void 0||yc(e,t,U,M,n,R);return}}for(var k in i)M=i[k],i.hasOwnProperty(k)&&M!=null&&!n.hasOwnProperty(k)&&Ne(e,t,k,null,n,M);for(z in n)M=n[z],R=i[z],!n.hasOwnProperty(z)||M===R||M==null&&R==null||Ne(e,t,z,M,n,R)}function Mm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,i=performance.getEntriesByType("resource"),n=0;n<i.length;n++){var o=i[n],c=o.transferSize,u=o.initiatorType,h=o.duration;if(c&&h&&Mm(u)){for(u=0,h=o.responseEnd,n+=1;n<i.length;n++){var x=i[n],E=x.startTime;if(E>h)break;var U=x.transferSize,z=x.initiatorType;U&&Mm(z)&&(x=x.responseEnd,u+=U*(x<h?1:(h-E)/(x-E)))}if(--n,t+=8*(c+u)/(o.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var bc=null,vc=null;function Ro(e){return e.nodeType===9?e:e.ownerDocument}function Rm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function xc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var wc=null;function wx(){var e=window.event;return e&&e.type==="popstate"?e===wc?!1:(wc=e,!0):(wc=null,!1)}var jm=typeof setTimeout=="function"?setTimeout:void 0,Tx=typeof clearTimeout=="function"?clearTimeout:void 0,Um=typeof Promise=="function"?Promise:void 0,Sx=typeof queueMicrotask=="function"?queueMicrotask:typeof Um<"u"?function(e){return Um.resolve(null).then(e).catch(kx)}:jm;function kx(e){setTimeout(function(){throw e})}function Vi(e){return e==="head"}function qm(e,t){var i=t,n=0;do{var o=i.nextSibling;if(e.removeChild(i),o&&o.nodeType===8)if(i=o.data,i==="/$"||i==="/&"){if(n===0){e.removeChild(o),sn(t);return}n--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")n++;else if(i==="html")ts(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,ts(i);for(var c=i.firstChild;c;){var u=c.nextSibling,h=c.nodeName;c[vn]||h==="SCRIPT"||h==="STYLE"||h==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=u}}else i==="body"&&ts(e.ownerDocument.body);i=o}while(i);sn(t)}function zm(e,t){var i=e;e=0;do{var n=i.nextSibling;if(i.nodeType===1?t?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(t?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),n&&n.nodeType===8)if(i=n.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=n}while(i)}function Tc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var i=t;switch(t=t.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Tc(i),Ar(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function Cx(e,t,i,n){for(;e.nodeType===1;){var o=i;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[vn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(c=e.getAttribute("rel"),c==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(c!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(c=e.getAttribute("src"),(c!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&c&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var c=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===c)return e}else return e;if(e=Lt(e.nextSibling),e===null)break}return null}function Nx(e,t,i){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Lt(e.nextSibling),e===null))return null;return e}function Om(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Lt(e.nextSibling),e===null))return null;return e}function Sc(e){return e.data==="$?"||e.data==="$~"}function kc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Ax(e,t){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||i.readyState!=="loading")t();else{var n=function(){t(),i.removeEventListener("DOMContentLoaded",n)};i.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Lt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Cc=null;function Lm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(t===0)return Lt(e.nextSibling);t--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||t++}e=e.nextSibling}return null}function Vm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(t===0)return e;t--}else i!=="/$"&&i!=="/&"||t++}e=e.previousSibling}return null}function Hm(e,t,i){switch(t=Ro(i),e){case"html":if(e=t.documentElement,!e)throw Error(r(452));return e;case"head":if(e=t.head,!e)throw Error(r(453));return e;case"body":if(e=t.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function ts(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ar(e)}var Vt=new Map,Bm=new Set;function Do(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var bi=G.d;G.d={f:Ex,r:Mx,D:Rx,C:Dx,L:jx,m:Ux,X:zx,S:qx,M:Ox};function Ex(){var e=bi.f(),t=To();return e||t}function Mx(e){var t=Sa(e);t!==null&&t.tag===5&&t.type==="form"?ap(t):bi.r(e)}var tn=typeof document>"u"?null:document;function _m(e,t,i){var n=tn;if(n&&typeof t=="string"&&t){var o=Rt(t);o='link[rel="'+e+'"][href="'+o+'"]',typeof i=="string"&&(o+='[crossorigin="'+i+'"]'),Bm.has(o)||(Bm.add(o),e={rel:e,crossOrigin:i,href:t},n.querySelector(o)===null&&(t=n.createElement("link"),at(t,"link",e),Ze(t),n.head.appendChild(t)))}}function Rx(e){bi.D(e),_m("dns-prefetch",e,null)}function Dx(e,t){bi.C(e,t),_m("preconnect",e,t)}function jx(e,t,i){bi.L(e,t,i);var n=tn;if(n&&e&&t){var o='link[rel="preload"][as="'+Rt(t)+'"]';t==="image"&&i&&i.imageSrcSet?(o+='[imagesrcset="'+Rt(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(o+='[imagesizes="'+Rt(i.imageSizes)+'"]')):o+='[href="'+Rt(e)+'"]';var c=o;switch(t){case"style":c=an(e);break;case"script":c=nn(e)}Vt.has(c)||(e=v({rel:"preload",href:t==="image"&&i&&i.imageSrcSet?void 0:e,as:t},i),Vt.set(c,e),n.querySelector(o)!==null||t==="style"&&n.querySelector(is(c))||t==="script"&&n.querySelector(as(c))||(t=n.createElement("link"),at(t,"link",e),Ze(t),n.head.appendChild(t)))}}function Ux(e,t){bi.m(e,t);var i=tn;if(i&&e){var n=t&&typeof t.as=="string"?t.as:"script",o='link[rel="modulepreload"][as="'+Rt(n)+'"][href="'+Rt(e)+'"]',c=o;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=nn(e)}if(!Vt.has(c)&&(e=v({rel:"modulepreload",href:e},t),Vt.set(c,e),i.querySelector(o)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(as(c)))return}n=i.createElement("link"),at(n,"link",e),Ze(n),i.head.appendChild(n)}}}function qx(e,t,i){bi.S(e,t,i);var n=tn;if(n&&e){var o=ka(n).hoistableStyles,c=an(e);t=t||"default";var u=o.get(c);if(!u){var h={loading:0,preload:null};if(u=n.querySelector(is(c)))h.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":t},i),(i=Vt.get(c))&&Nc(e,i);var x=u=n.createElement("link");Ze(x),at(x,"link",e),x._p=new Promise(function(E,U){x.onload=E,x.onerror=U}),x.addEventListener("load",function(){h.loading|=1}),x.addEventListener("error",function(){h.loading|=2}),h.loading|=4,jo(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:h},o.set(c,u)}}}function zx(e,t){bi.X(e,t);var i=tn;if(i&&e){var n=ka(i).hoistableScripts,o=nn(e),c=n.get(o);c||(c=i.querySelector(as(o)),c||(e=v({src:e,async:!0},t),(t=Vt.get(o))&&Ac(e,t),c=i.createElement("script"),Ze(c),at(c,"link",e),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},n.set(o,c))}}function Ox(e,t){bi.M(e,t);var i=tn;if(i&&e){var n=ka(i).hoistableScripts,o=nn(e),c=n.get(o);c||(c=i.querySelector(as(o)),c||(e=v({src:e,async:!0,type:"module"},t),(t=Vt.get(o))&&Ac(e,t),c=i.createElement("script"),Ze(c),at(c,"link",e),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},n.set(o,c))}}function Pm(e,t,i,n){var o=(o=de.current)?Do(o):null;if(!o)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(t=an(i.href),i=ka(o).hoistableStyles,n=i.get(t),n||(n={type:"style",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=an(i.href);var c=ka(o).hoistableStyles,u=c.get(e);if(u||(o=o.ownerDocument||o,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(e,u),(c=o.querySelector(is(e)))&&!c._p&&(u.instance=c,u.state.loading=5),Vt.has(e)||(i={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Vt.set(e,i),c||Lx(o,e,i,u.state))),t&&n===null)throw Error(r(528,""));return u}if(t&&n!==null)throw Error(r(529,""));return null;case"script":return t=i.async,i=i.src,typeof i=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=nn(i),i=ka(o).hoistableScripts,n=i.get(t),n||(n={type:"script",instance:null,count:0,state:null},i.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function an(e){return'href="'+Rt(e)+'"'}function is(e){return'link[rel="stylesheet"]['+e+"]"}function Im(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function Lx(e,t,i,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),at(t,"link",i),Ze(t),e.head.appendChild(t))}function nn(e){return'[src="'+Rt(e)+'"]'}function as(e){return"script[async]"+e}function Gm(e,t,i){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Rt(i.href)+'"]');if(n)return t.instance=n,Ze(n),n;var o=v({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),Ze(n),at(n,"style",o),jo(n,i.precedence,e),t.instance=n;case"stylesheet":o=an(i.href);var c=e.querySelector(is(o));if(c)return t.state.loading|=4,t.instance=c,Ze(c),c;n=Im(i),(o=Vt.get(o))&&Nc(n,o),c=(e.ownerDocument||e).createElement("link"),Ze(c);var u=c;return u._p=new Promise(function(h,x){u.onload=h,u.onerror=x}),at(c,"link",n),t.state.loading|=4,jo(c,i.precedence,e),t.instance=c;case"script":return c=nn(i.src),(o=e.querySelector(as(c)))?(t.instance=o,Ze(o),o):(n=i,(o=Vt.get(c))&&(n=v({},i),Ac(n,o)),e=e.ownerDocument||e,o=e.createElement("script"),Ze(o),at(o,"link",n),e.head.appendChild(o),t.instance=o);case"void":return null;default:throw Error(r(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,jo(n,i.precedence,e));return t.instance}function jo(e,t,i){for(var n=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=n.length?n[n.length-1]:null,c=o,u=0;u<n.length;u++){var h=n[u];if(h.dataset.precedence===t)c=h;else if(c!==o)break}c?c.parentNode.insertBefore(e,c.nextSibling):(t=i.nodeType===9?i.head:i,t.insertBefore(e,t.firstChild))}function Nc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ac(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Uo=null;function Ym(e,t,i){if(Uo===null){var n=new Map,o=Uo=new Map;o.set(i,n)}else o=Uo,n=o.get(i),n||(n=new Map,o.set(i,n));if(n.has(e))return n;for(n.set(e,null),i=i.getElementsByTagName(e),o=0;o<i.length;o++){var c=i[o];if(!(c[vn]||c[$e]||e==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var u=c.getAttribute(t)||"";u=e+u;var h=n.get(u);h?h.push(c):n.set(u,[c])}}return n}function Xm(e,t,i){e=e.ownerDocument||e,e.head.insertBefore(i,t==="title"?e.querySelector("head > title"):null)}function Vx(e,t,i){if(i===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Fm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Hx(e,t,i,n){if(i.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var o=an(n.href),c=t.querySelector(is(o));if(c){t=c._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=qo.bind(e),t.then(e,e)),i.state.loading|=4,i.instance=c,Ze(c);return}c=t.ownerDocument||t,n=Im(n),(o=Vt.get(o))&&Nc(n,o),c=c.createElement("link"),Ze(c);var u=c;u._p=new Promise(function(h,x){u.onload=h,u.onerror=x}),at(c,"link",n),i.instance=c}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=qo.bind(e),t.addEventListener("load",i),t.addEventListener("error",i))}}var Ec=0;function Bx(e,t){return e.stylesheets&&e.count===0&&Oo(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var n=setTimeout(function(){if(e.stylesheets&&Oo(e,e.stylesheets),e.unsuspend){var c=e.unsuspend;e.unsuspend=null,c()}},6e4+t);0<e.imgBytes&&Ec===0&&(Ec=62500*xx());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Oo(e,e.stylesheets),e.unsuspend)){var c=e.unsuspend;e.unsuspend=null,c()}},(e.imgBytes>Ec?50:800)+t);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(o)}}:null}function qo(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Oo(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var zo=null;function Oo(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,zo=new Map,t.forEach(_x,e),zo=null,qo.call(e))}function _x(e,t){if(!(t.state.loading&4)){var i=zo.get(e);if(i)var n=i.get(null);else{i=new Map,zo.set(e,i);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<o.length;c++){var u=o[c];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(i.set(u.dataset.precedence,u),n=u)}n&&i.set(null,n)}o=t.instance,u=o.getAttribute("data-precedence"),c=i.get(u)||n,c===n&&i.set(null,o),i.set(u,o),this.count++,n=qo.bind(this),o.addEventListener("load",n),o.addEventListener("error",n),c?c.parentNode.insertBefore(o,c.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),t.state.loading|=4}}var ns={$$typeof:B,Provider:null,Consumer:null,_currentValue:X,_currentValue2:X,_threadCount:0};function Px(e,t,i,n,o,c,u,h,x){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sr(0),this.hiddenUpdates=Sr(null),this.identifierPrefix=n,this.onUncaughtError=o,this.onCaughtError=c,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=x,this.incompleteTransitions=new Map}function Qm(e,t,i,n,o,c,u,h,x,E,U,z){return e=new Px(e,t,i,u,x,E,U,z,h),t=1,c===!0&&(t|=24),c=Tt(3,null,null,t),e.current=c,c.stateNode=e,t=rl(),t.refCount++,e.pooledCache=t,t.refCount++,c.memoizedState={element:n,isDehydrated:i,cache:t},ul(c),e}function Km(e){return e?(e=qa,e):qa}function Zm(e,t,i,n,o,c){o=Km(o),n.context===null?n.context=o:n.pendingContext=o,n=Ai(t),n.payload={element:i},c=c===void 0?null:c,c!==null&&(n.callback=c),i=Ei(e,n,t),i!==null&&(yt(i,e,t),On(i,e,t))}function Jm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Mc(e,t){Jm(e,t),(e=e.alternate)&&Jm(e,t)}function Wm(e){if(e.tag===13||e.tag===31){var t=ia(e,67108864);t!==null&&yt(t,e,67108864),Mc(e,67108864)}}function $m(e){if(e.tag===13||e.tag===31){var t=At();t=kr(t);var i=ia(e,t);i!==null&&yt(i,e,t),Mc(e,t)}}var Lo=!0;function Ix(e,t,i,n){var o=j.T;j.T=null;var c=G.p;try{G.p=2,Rc(e,t,i,n)}finally{G.p=c,j.T=o}}function Gx(e,t,i,n){var o=j.T;j.T=null;var c=G.p;try{G.p=8,Rc(e,t,i,n)}finally{G.p=c,j.T=o}}function Rc(e,t,i,n){if(Lo){var o=Dc(n);if(o===null)hc(e,t,n,Vo,i),tg(e,n);else if(Xx(o,e,t,i,n))n.stopPropagation();else if(tg(e,n),t&4&&-1<Yx.indexOf(e)){for(;o!==null;){var c=Sa(o);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var u=Ji(c.pendingLanes);if(u!==0){var h=c;for(h.pendingLanes|=2,h.entangledLanes|=2;u;){var x=1<<31-xt(u);h.entanglements[1]|=x,u&=~x}Zt(c),(we&6)===0&&(xo=bt()+500,Wn(0))}}break;case 31:case 13:h=ia(c,2),h!==null&&yt(h,c,2),To(),Mc(c,2)}if(c=Dc(n),c===null&&hc(e,t,n,Vo,i),c===o)break;o=c}o!==null&&n.stopPropagation()}else hc(e,t,n,null,i)}}function Dc(e){return e=Ur(e),jc(e)}var Vo=null;function jc(e){if(Vo=null,e=Ta(e),e!==null){var t=p(e);if(t===null)e=null;else{var i=t.tag;if(i===13){if(e=f(t),e!==null)return e;e=null}else if(i===31){if(e=g(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Vo=e,null}function eg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rb()){case ru:return 2;case lu:return 8;case Ns:case Db:return 32;case cu:return 268435456;default:return 32}default:return 32}}var Uc=!1,Hi=null,Bi=null,_i=null,ss=new Map,os=new Map,Pi=[],Yx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function tg(e,t){switch(e){case"focusin":case"focusout":Hi=null;break;case"dragenter":case"dragleave":Bi=null;break;case"mouseover":case"mouseout":_i=null;break;case"pointerover":case"pointerout":ss.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":os.delete(t.pointerId)}}function rs(e,t,i,n,o,c){return e===null||e.nativeEvent!==c?(e={blockedOn:t,domEventName:i,eventSystemFlags:n,nativeEvent:c,targetContainers:[o]},t!==null&&(t=Sa(t),t!==null&&Wm(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Xx(e,t,i,n,o){switch(t){case"focusin":return Hi=rs(Hi,e,t,i,n,o),!0;case"dragenter":return Bi=rs(Bi,e,t,i,n,o),!0;case"mouseover":return _i=rs(_i,e,t,i,n,o),!0;case"pointerover":var c=o.pointerId;return ss.set(c,rs(ss.get(c)||null,e,t,i,n,o)),!0;case"gotpointercapture":return c=o.pointerId,os.set(c,rs(os.get(c)||null,e,t,i,n,o)),!0}return!1}function ig(e){var t=Ta(e.target);if(t!==null){var i=p(t);if(i!==null){if(t=i.tag,t===13){if(t=f(i),t!==null){e.blockedOn=t,gu(e.priority,function(){$m(i)});return}}else if(t===31){if(t=g(i),t!==null){e.blockedOn=t,gu(e.priority,function(){$m(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ho(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=Dc(e.nativeEvent);if(i===null){i=e.nativeEvent;var n=new i.constructor(i.type,i);jr=n,i.target.dispatchEvent(n),jr=null}else return t=Sa(i),t!==null&&Wm(t),e.blockedOn=i,!1;t.shift()}return!0}function ag(e,t,i){Ho(e)&&i.delete(t)}function Fx(){Uc=!1,Hi!==null&&Ho(Hi)&&(Hi=null),Bi!==null&&Ho(Bi)&&(Bi=null),_i!==null&&Ho(_i)&&(_i=null),ss.forEach(ag),os.forEach(ag)}function Bo(e,t){e.blockedOn===t&&(e.blockedOn=null,Uc||(Uc=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,Fx)))}var _o=null;function ng(e){_o!==e&&(_o=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){_o===e&&(_o=null);for(var t=0;t<e.length;t+=3){var i=e[t],n=e[t+1],o=e[t+2];if(typeof n!="function"){if(jc(n||i)===null)continue;break}var c=Sa(i);c!==null&&(e.splice(t,3),t-=3,Dl(c,{pending:!0,data:o,method:i.method,action:n},n,o))}}))}function sn(e){function t(x){return Bo(x,e)}Hi!==null&&Bo(Hi,e),Bi!==null&&Bo(Bi,e),_i!==null&&Bo(_i,e),ss.forEach(t),os.forEach(t);for(var i=0;i<Pi.length;i++){var n=Pi[i];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Pi.length&&(i=Pi[0],i.blockedOn===null);)ig(i),i.blockedOn===null&&Pi.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(n=0;n<i.length;n+=3){var o=i[n],c=i[n+1],u=o[ut]||null;if(typeof c=="function")u||ng(i);else if(u){var h=null;if(c&&c.hasAttribute("formAction")){if(o=c,u=c[ut]||null)h=u.formAction;else if(jc(o)!==null)continue}else h=u.action;typeof h=="function"?i[n+1]=h:(i.splice(n,3),n-=3),ng(i)}}}function sg(){function e(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(u){return o=u})},focusReset:"manual",scroll:"manual"})}function t(){o!==null&&(o(),o=null),n||setTimeout(i,20)}function i(){if(!n&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(i,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),o!==null&&(o(),o=null)}}}function qc(e){this._internalRoot=e}Po.prototype.render=qc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(r(409));var i=t.current,n=At();Zm(i,n,e,t,null,null)},Po.prototype.unmount=qc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Zm(e.current,2,null,e,null,null),To(),t[wa]=null}};function Po(e){this._internalRoot=e}Po.prototype.unstable_scheduleHydration=function(e){if(e){var t=mu();e={blockedOn:null,target:e,priority:t};for(var i=0;i<Pi.length&&t!==0&&t<Pi[i].priority;i++);Pi.splice(i,0,e),i===0&&ig(e)}};var og=s.version;if(og!=="19.2.4")throw Error(r(527,og,"19.2.4"));G.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(t),e=e!==null?b(e):null,e=e===null?null:e.stateNode,e};var Qx={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:j,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Io=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Io.isDisabled&&Io.supportsFiber)try{hn=Io.inject(Qx),vt=Io}catch{}}return cs.createRoot=function(e,t){if(!d(e))throw Error(r(299));var i=!1,n="",o=pp,c=mp,u=gp;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(c=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=Qm(e,1,!1,null,null,i,n,null,o,c,u,sg),e[wa]=t.current,gc(e),new qc(t)},cs.hydrateRoot=function(e,t,i){if(!d(e))throw Error(r(299));var n=!1,o="",c=pp,u=mp,h=gp,x=null;return i!=null&&(i.unstable_strictMode===!0&&(n=!0),i.identifierPrefix!==void 0&&(o=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(u=i.onCaughtError),i.onRecoverableError!==void 0&&(h=i.onRecoverableError),i.formState!==void 0&&(x=i.formState)),t=Qm(e,1,!0,t,i??null,n,o,x,c,u,h,sg),t.context=Km(null),i=t.current,n=At(),n=kr(n),o=Ai(n),o.callback=null,Ei(i,o,n),i=n,t.current.lanes=i,bn(t,i),Zt(t),e[wa]=t.current,gc(e),new Po(t)},cs.version="19.2.4",cs}var hg;function n0(){if(hg)return Lc.exports;hg=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(s){console.error(s)}}return a(),Lc.exports=a0(),Lc.exports}var s0=n0();const Rd=P.createContext({});function Dd(a){const s=P.useRef(null);return s.current===null&&(s.current=a()),s.current}const o0=typeof window<"u",Bh=o0?P.useLayoutEffect:P.useEffect,fr=P.createContext(null);function jd(a,s){a.indexOf(s)===-1&&a.push(s)}function ar(a,s){const l=a.indexOf(s);l>-1&&a.splice(l,1)}const ei=(a,s,l)=>l>s?s:l<a?a:l;let Ud=()=>{};const Fi={},_h=a=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a);function Ph(a){return typeof a=="object"&&a!==null}const Ih=a=>/^0[^.\s]+$/u.test(a);function Gh(a){let s;return()=>(s===void 0&&(s=a()),s)}const Bt=a=>a,r0=(a,s)=>l=>s(a(l)),ws=(...a)=>a.reduce(r0),ys=(a,s,l)=>{const r=s-a;return r===0?1:(l-a)/r};class qd{constructor(){this.subscriptions=[]}add(s){return jd(this.subscriptions,s),()=>ar(this.subscriptions,s)}notify(s,l,r){const d=this.subscriptions.length;if(d)if(d===1)this.subscriptions[0](s,l,r);else for(let p=0;p<d;p++){const f=this.subscriptions[p];f&&f(s,l,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Et=a=>a*1e3,Ht=a=>a/1e3;function Yh(a,s){return s?a*(1e3/s):0}const Xh=(a,s,l)=>(((1-3*l+3*s)*a+(3*l-6*s))*a+3*s)*a,l0=1e-7,c0=12;function d0(a,s,l,r,d){let p,f,g=0;do f=s+(l-s)/2,p=Xh(f,r,d)-a,p>0?l=f:s=f;while(Math.abs(p)>l0&&++g<c0);return f}function Ts(a,s,l,r){if(a===s&&l===r)return Bt;const d=p=>d0(p,0,1,a,l);return p=>p===0||p===1?p:Xh(d(p),s,r)}const Fh=a=>s=>s<=.5?a(2*s)/2:(2-a(2*(1-s)))/2,Qh=a=>s=>1-a(1-s),Kh=Ts(.33,1.53,.69,.99),zd=Qh(Kh),Zh=Fh(zd),Jh=a=>a>=1?1:(a*=2)<1?.5*zd(a):.5*(2-Math.pow(2,-10*(a-1))),Od=a=>1-Math.sin(Math.acos(a)),Wh=Qh(Od),$h=Fh(Od),u0=Ts(.42,0,1,1),f0=Ts(0,0,.58,1),ey=Ts(.42,0,.58,1),p0=a=>Array.isArray(a)&&typeof a[0]!="number",ty=a=>Array.isArray(a)&&typeof a[0]=="number",m0={linear:Bt,easeIn:u0,easeInOut:ey,easeOut:f0,circIn:Od,circInOut:$h,circOut:Wh,backIn:zd,backInOut:Zh,backOut:Kh,anticipate:Jh},g0=a=>typeof a=="string",yg=a=>{if(ty(a)){Ud(a.length===4);const[s,l,r,d]=a;return Ts(s,l,r,d)}else if(g0(a))return m0[a];return a},Go=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function h0(a,s){let l=new Set,r=new Set,d=!1,p=!1;const f=new WeakSet;let g={delta:0,timestamp:0,isProcessing:!1};function y(b){f.has(b)&&(m.schedule(b),a()),b(g)}const m={schedule:(b,v=!1,w=!1)=>{const D=w&&d?l:r;return v&&f.add(b),D.add(b),b},cancel:b=>{r.delete(b),f.delete(b)},process:b=>{if(g=b,d){p=!0;return}d=!0;const v=l;l=r,r=v,l.forEach(y),l.clear(),d=!1,p&&(p=!1,m.process(b))}};return m}const y0=40;function iy(a,s){let l=!1,r=!0;const d={delta:0,timestamp:0,isProcessing:!1},p=()=>l=!0,f=Go.reduce((B,I)=>(B[I]=h0(p),B),{}),{setup:g,read:y,resolveKeyframes:m,preUpdate:b,update:v,preRender:w,render:C,postRender:D}=f,L=()=>{const B=Fi.useManualTiming,I=B?d.timestamp:performance.now();l=!1,B||(d.delta=r?1e3/60:Math.max(Math.min(I-d.timestamp,y0),1)),d.timestamp=I,d.isProcessing=!0,g.process(d),y.process(d),m.process(d),b.process(d),v.process(d),w.process(d),C.process(d),D.process(d),d.isProcessing=!1,l&&s&&(r=!1,a(L))},V=()=>{l=!0,r=!0,d.isProcessing||a(L)};return{schedule:Go.reduce((B,I)=>{const F=f[I];return B[I]=(se,$=!1,W=!1)=>(l||V(),F.schedule(se,$,W)),B},{}),cancel:B=>{for(let I=0;I<Go.length;I++)f[Go[I]].cancel(B)},state:d,steps:f}}const{schedule:Me,cancel:Qi,state:nt,steps:_c}=iy(typeof requestAnimationFrame<"u"?requestAnimationFrame:Bt,!0);let Ko;function b0(){Ko=void 0}const ct={now:()=>(Ko===void 0&&ct.set(nt.isProcessing||Fi.useManualTiming?nt.timestamp:performance.now()),Ko),set:a=>{Ko=a,queueMicrotask(b0)}},ay=a=>s=>typeof s=="string"&&s.startsWith(a),ny=ay("--"),v0=ay("var(--"),Ld=a=>v0(a)?x0.test(a.split("/*")[0].trim()):!1,x0=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function bg(a){return typeof a!="string"?!1:a.split("/*")[0].includes("var(--")}const fn={test:a=>typeof a=="number",parse:parseFloat,transform:a=>a},bs={...fn,transform:a=>ei(0,1,a)},Yo={...fn,default:1},fs=a=>Math.round(a*1e5)/1e5,Vd=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function w0(a){return a==null}const T0=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Hd=(a,s)=>l=>!!(typeof l=="string"&&T0.test(l)&&l.startsWith(a)||s&&!w0(l)&&Object.prototype.hasOwnProperty.call(l,s)),sy=(a,s,l)=>r=>{if(typeof r!="string")return r;const[d,p,f,g]=r.match(Vd);return{[a]:parseFloat(d),[s]:parseFloat(p),[l]:parseFloat(f),alpha:g!==void 0?parseFloat(g):1}},S0=a=>ei(0,255,a),Pc={...fn,transform:a=>Math.round(S0(a))},ya={test:Hd("rgb","red"),parse:sy("red","green","blue"),transform:({red:a,green:s,blue:l,alpha:r=1})=>"rgba("+Pc.transform(a)+", "+Pc.transform(s)+", "+Pc.transform(l)+", "+fs(bs.transform(r))+")"};function k0(a){let s="",l="",r="",d="";return a.length>5?(s=a.substring(1,3),l=a.substring(3,5),r=a.substring(5,7),d=a.substring(7,9)):(s=a.substring(1,2),l=a.substring(2,3),r=a.substring(3,4),d=a.substring(4,5),s+=s,l+=l,r+=r,d+=d),{red:parseInt(s,16),green:parseInt(l,16),blue:parseInt(r,16),alpha:d?parseInt(d,16)/255:1}}const nd={test:Hd("#"),parse:k0,transform:ya.transform},Ss=a=>({test:s=>typeof s=="string"&&s.endsWith(a)&&s.split(" ").length===1,parse:parseFloat,transform:s=>`${s}${a}`}),Gi=Ss("deg"),$t=Ss("%"),K=Ss("px"),C0=Ss("vh"),N0=Ss("vw"),vg={...$t,parse:a=>$t.parse(a)/100,transform:a=>$t.transform(a*100)},rn={test:Hd("hsl","hue"),parse:sy("hue","saturation","lightness"),transform:({hue:a,saturation:s,lightness:l,alpha:r=1})=>"hsla("+Math.round(a)+", "+$t.transform(fs(s))+", "+$t.transform(fs(l))+", "+fs(bs.transform(r))+")"},Xe={test:a=>ya.test(a)||nd.test(a)||rn.test(a),parse:a=>ya.test(a)?ya.parse(a):rn.test(a)?rn.parse(a):nd.parse(a),transform:a=>typeof a=="string"?a:a.hasOwnProperty("red")?ya.transform(a):rn.transform(a),getAnimatableNone:a=>{const s=Xe.parse(a);return s.alpha=0,Xe.transform(s)}},A0=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function E0(a){var s,l;return isNaN(a)&&typeof a=="string"&&(((s=a.match(Vd))==null?void 0:s.length)||0)+(((l=a.match(A0))==null?void 0:l.length)||0)>0}const oy="number",ry="color",M0="var",R0="var(",xg="${}",D0=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function dn(a){const s=a.toString(),l=[],r={color:[],number:[],var:[]},d=[];let p=0;const g=s.replace(D0,y=>(Xe.test(y)?(r.color.push(p),d.push(ry),l.push(Xe.parse(y))):y.startsWith(R0)?(r.var.push(p),d.push(M0),l.push(y)):(r.number.push(p),d.push(oy),l.push(parseFloat(y))),++p,xg)).split(xg);return{values:l,split:g,indexes:r,types:d}}function j0(a){return dn(a).values}function ly({split:a,types:s}){const l=a.length;return r=>{let d="";for(let p=0;p<l;p++)if(d+=a[p],r[p]!==void 0){const f=s[p];f===oy?d+=fs(r[p]):f===ry?d+=Xe.transform(r[p]):d+=r[p]}return d}}function U0(a){return ly(dn(a))}const q0=a=>typeof a=="number"?0:Xe.test(a)?Xe.getAnimatableNone(a):a,z0=(a,s)=>typeof a=="number"?s!=null&&s.trim().endsWith("/")?a:0:q0(a);function O0(a){const s=dn(a);return ly(s)(s.values.map((r,d)=>z0(r,s.split[d])))}const Xt={test:E0,parse:j0,createTransformer:U0,getAnimatableNone:O0};function Ic(a,s,l){return l<0&&(l+=1),l>1&&(l-=1),l<1/6?a+(s-a)*6*l:l<1/2?s:l<2/3?a+(s-a)*(2/3-l)*6:a}function L0({hue:a,saturation:s,lightness:l,alpha:r}){a/=360,s/=100,l/=100;let d=0,p=0,f=0;if(!s)d=p=f=l;else{const g=l<.5?l*(1+s):l+s-l*s,y=2*l-g;d=Ic(y,g,a+1/3),p=Ic(y,g,a),f=Ic(y,g,a-1/3)}return{red:Math.round(d*255),green:Math.round(p*255),blue:Math.round(f*255),alpha:r}}function nr(a,s){return l=>l>0?s:a}const je=(a,s,l)=>a+(s-a)*l,Gc=(a,s,l)=>{const r=a*a,d=l*(s*s-r)+r;return d<0?0:Math.sqrt(d)},V0=[nd,ya,rn],H0=a=>V0.find(s=>s.test(a));function wg(a){const s=H0(a);if(!s)return!1;let l=s.parse(a);return s===rn&&(l=L0(l)),l}const Tg=(a,s)=>{const l=wg(a),r=wg(s);if(!l||!r)return nr(a,s);const d={...l};return p=>(d.red=Gc(l.red,r.red,p),d.green=Gc(l.green,r.green,p),d.blue=Gc(l.blue,r.blue,p),d.alpha=je(l.alpha,r.alpha,p),ya.transform(d))},sd=new Set(["none","hidden"]);function B0(a,s){return sd.has(a)?l=>l<=0?a:s:l=>l>=1?s:a}function _0(a,s){return l=>je(a,s,l)}function Bd(a){return typeof a=="number"?_0:typeof a=="string"?Ld(a)?nr:Xe.test(a)?Tg:G0:Array.isArray(a)?cy:typeof a=="object"?Xe.test(a)?Tg:P0:nr}function cy(a,s){const l=[...a],r=l.length,d=a.map((p,f)=>Bd(p)(p,s[f]));return p=>{for(let f=0;f<r;f++)l[f]=d[f](p);return l}}function P0(a,s){const l={...a,...s},r={};for(const d in l)a[d]!==void 0&&s[d]!==void 0&&(r[d]=Bd(a[d])(a[d],s[d]));return d=>{for(const p in r)l[p]=r[p](d);return l}}function I0(a,s){const l=[],r={color:0,var:0,number:0};for(let d=0;d<s.values.length;d++){const p=s.types[d],f=a.indexes[p][r[p]],g=a.values[f]??0;l[d]=g,r[p]++}return l}const G0=(a,s)=>{const l=Xt.createTransformer(s),r=dn(a),d=dn(s);return r.indexes.var.length===d.indexes.var.length&&r.indexes.color.length===d.indexes.color.length&&r.indexes.number.length>=d.indexes.number.length?sd.has(a)&&!d.values.length||sd.has(s)&&!r.values.length?B0(a,s):ws(cy(I0(r,d),d.values),l):nr(a,s)};function dy(a,s,l){return typeof a=="number"&&typeof s=="number"&&typeof l=="number"?je(a,s,l):Bd(a)(a,s)}const Y0=a=>{const s=({timestamp:l})=>a(l);return{start:(l=!0)=>Me.update(s,l),stop:()=>Qi(s),now:()=>nt.isProcessing?nt.timestamp:ct.now()}},uy=(a,s,l=10)=>{let r="";const d=Math.max(Math.round(s/l),2);for(let p=0;p<d;p++)r+=Math.round(a(p/(d-1))*1e4)/1e4+", ";return`linear(${r.substring(0,r.length-2)})`},sr=2e4;function _d(a){let s=0;const l=50;let r=a.next(s);for(;!r.done&&s<sr;)s+=l,r=a.next(s);return s>=sr?1/0:s}function X0(a,s=100,l){const r=l({...a,keyframes:[0,s]}),d=Math.min(_d(r),sr);return{type:"keyframes",ease:p=>r.next(d*p).value/s,duration:Ht(d)}}const Oe={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function od(a,s){return a*Math.sqrt(1-s*s)}const F0=12;function Q0(a,s,l){let r=l;for(let d=1;d<F0;d++)r=r-a(r)/s(r);return r}const Yc=.001;function K0({duration:a=Oe.duration,bounce:s=Oe.bounce,velocity:l=Oe.velocity,mass:r=Oe.mass}){let d,p,f=1-s;f=ei(Oe.minDamping,Oe.maxDamping,f),a=ei(Oe.minDuration,Oe.maxDuration,Ht(a)),f<1?(d=m=>{const b=m*f,v=b*a,w=b-l,C=od(m,f),D=Math.exp(-v);return Yc-w/C*D},p=m=>{const v=m*f*a,w=v*l+l,C=Math.pow(f,2)*Math.pow(m,2)*a,D=Math.exp(-v),L=od(Math.pow(m,2),f);return(-d(m)+Yc>0?-1:1)*((w-C)*D)/L}):(d=m=>{const b=Math.exp(-m*a),v=(m-l)*a+1;return-Yc+b*v},p=m=>{const b=Math.exp(-m*a),v=(l-m)*(a*a);return b*v});const g=5/a,y=Q0(d,p,g);if(a=Et(a),isNaN(y))return{stiffness:Oe.stiffness,damping:Oe.damping,duration:a};{const m=Math.pow(y,2)*r;return{stiffness:m,damping:f*2*Math.sqrt(r*m),duration:a}}}const Z0=["duration","bounce"],J0=["stiffness","damping","mass"];function Sg(a,s){return s.some(l=>a[l]!==void 0)}function W0(a){let s={velocity:Oe.velocity,stiffness:Oe.stiffness,damping:Oe.damping,mass:Oe.mass,isResolvedFromDuration:!1,...a};if(!Sg(a,J0)&&Sg(a,Z0))if(s.velocity=0,a.visualDuration){const l=a.visualDuration,r=2*Math.PI/(l*1.2),d=r*r,p=2*ei(.05,1,1-(a.bounce||0))*Math.sqrt(d);s={...s,mass:Oe.mass,stiffness:d,damping:p}}else{const l=K0({...a,velocity:0});s={...s,...l,mass:Oe.mass},s.isResolvedFromDuration=!0}return s}function or(a=Oe.visualDuration,s=Oe.bounce){const l=typeof a!="object"?{visualDuration:a,keyframes:[0,1],bounce:s}:a;let{restSpeed:r,restDelta:d}=l;const p=l.keyframes[0],f=l.keyframes[l.keyframes.length-1],g={done:!1,value:p},{stiffness:y,damping:m,mass:b,duration:v,velocity:w,isResolvedFromDuration:C}=W0({...l,velocity:-Ht(l.velocity||0)}),D=w||0,L=m/(2*Math.sqrt(y*b)),V=f-p,H=Ht(Math.sqrt(y/b)),_=Math.abs(V)<5;r||(r=_?Oe.restSpeed.granular:Oe.restSpeed.default),d||(d=_?Oe.restDelta.granular:Oe.restDelta.default);let B,I,F,se,$,W;if(L<1)F=od(H,L),se=(D+L*H*V)/F,B=ee=>{const ge=Math.exp(-L*H*ee);return f-ge*(se*Math.sin(F*ee)+V*Math.cos(F*ee))},$=L*H*se+V*F,W=L*H*V-se*F,I=ee=>Math.exp(-L*H*ee)*($*Math.sin(F*ee)+W*Math.cos(F*ee));else if(L===1){B=ge=>f-Math.exp(-H*ge)*(V+(D+H*V)*ge);const ee=D+H*V;I=ge=>Math.exp(-H*ge)*(H*ee*ge-D)}else{const ee=H*Math.sqrt(L*L-1);B=_e=>{const Le=Math.exp(-L*H*_e),j=Math.min(ee*_e,300);return f-Le*((D+L*H*V)*Math.sinh(j)+ee*V*Math.cosh(j))/ee};const ge=(D+L*H*V)/ee,be=L*H*ge-V*ee,We=L*H*V-ge*ee;I=_e=>{const Le=Math.exp(-L*H*_e),j=Math.min(ee*_e,300);return Le*(be*Math.sinh(j)+We*Math.cosh(j))}}const ae={calculatedDuration:C&&v||null,velocity:ee=>Et(I(ee)),next:ee=>{if(!C&&L<1){const be=Math.exp(-L*H*ee),We=Math.sin(F*ee),_e=Math.cos(F*ee),Le=f-be*(se*We+V*_e),j=Et(be*($*We+W*_e));return g.done=Math.abs(j)<=r&&Math.abs(f-Le)<=d,g.value=g.done?f:Le,g}const ge=B(ee);if(C)g.done=ee>=v;else{const be=Et(I(ee));g.done=Math.abs(be)<=r&&Math.abs(f-ge)<=d}return g.value=g.done?f:ge,g},toString:()=>{const ee=Math.min(_d(ae),sr),ge=uy(be=>ae.next(ee*be).value,ee,30);return ee+"ms "+ge},toTransition:()=>{}};return ae}or.applyToOptions=a=>{const s=X0(a,100,or);return a.ease=s.ease,a.duration=Et(s.duration),a.type="keyframes",a};const $0=5;function fy(a,s,l){const r=Math.max(s-$0,0);return Yh(l-a(r),s-r)}function rd({keyframes:a,velocity:s=0,power:l=.8,timeConstant:r=325,bounceDamping:d=10,bounceStiffness:p=500,modifyTarget:f,min:g,max:y,restDelta:m=.5,restSpeed:b}){const v=a[0],w={done:!1,value:v},C=W=>g!==void 0&&W<g||y!==void 0&&W>y,D=W=>g===void 0?y:y===void 0||Math.abs(g-W)<Math.abs(y-W)?g:y;let L=l*s;const V=v+L,H=f===void 0?V:f(V);H!==V&&(L=H-v);const _=W=>-L*Math.exp(-W/r),B=W=>H+_(W),I=W=>{const ae=_(W),ee=B(W);w.done=Math.abs(ae)<=m,w.value=w.done?H:ee};let F,se;const $=W=>{C(w.value)&&(F=W,se=or({keyframes:[w.value,D(w.value)],velocity:fy(B,W,w.value),damping:d,stiffness:p,restDelta:m,restSpeed:b}))};return $(0),{calculatedDuration:null,next:W=>{let ae=!1;return!se&&F===void 0&&(ae=!0,I(W),$(W)),F!==void 0&&W>=F?se.next(W-F):(!ae&&I(W),w)}}}function ew(a,s,l){const r=[],d=l||Fi.mix||dy,p=a.length-1;for(let f=0;f<p;f++){let g=d(a[f],a[f+1]);if(s){const y=Array.isArray(s)?s[f]||Bt:s;g=ws(y,g)}r.push(g)}return r}function tw(a,s,{clamp:l=!0,ease:r,mixer:d}={}){const p=a.length;if(Ud(p===s.length),p===1)return()=>s[0];if(p===2&&s[0]===s[1])return()=>s[1];const f=a[0]===a[1];a[0]>a[p-1]&&(a=[...a].reverse(),s=[...s].reverse());const g=ew(s,r,d),y=g.length,m=b=>{if(f&&b<a[0])return s[0];let v=0;if(y>1)for(;v<a.length-2&&!(b<a[v+1]);v++);const w=ys(a[v],a[v+1],b);return g[v](w)};return l?b=>m(ei(a[0],a[p-1],b)):m}function iw(a,s){const l=a[a.length-1];for(let r=1;r<=s;r++){const d=ys(0,s,r);a.push(je(l,1,d))}}function aw(a){const s=[0];return iw(s,a.length-1),s}function nw(a,s){return a.map(l=>l*s)}function sw(a,s){return a.map(()=>s||ey).splice(0,a.length-1)}function ps({duration:a=300,keyframes:s,times:l,ease:r="easeInOut"}){const d=p0(r)?r.map(yg):yg(r),p={done:!1,value:s[0]},f=nw(l&&l.length===s.length?l:aw(s),a),g=tw(f,s,{ease:Array.isArray(d)?d:sw(s,d)});return{calculatedDuration:a,next:y=>(p.value=g(y),p.done=y>=a,p)}}const ow=a=>a!==null;function pr(a,{repeat:s,repeatType:l="loop"},r,d=1){const p=a.filter(ow),g=d<0||s&&l!=="loop"&&s%2===1?0:p.length-1;return!g||r===void 0?p[g]:r}const rw={decay:rd,inertia:rd,tween:ps,keyframes:ps,spring:or};function py(a){typeof a.type=="string"&&(a.type=rw[a.type])}class Pd{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(s=>{this.resolve=s})}notifyFinished(){this.resolve()}then(s,l){return this.finished.then(s,l)}}const lw=a=>a/100;class rr extends Pd{constructor(s){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var r,d;const{motionValue:l}=this.options;l&&l.updatedAt!==ct.now()&&this.tick(ct.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(d=(r=this.options).onStop)==null||d.call(r))},this.options=s,this.initAnimation(),this.play(),s.autoplay===!1&&this.pause()}initAnimation(){const{options:s}=this;py(s);const{type:l=ps,repeat:r=0,repeatDelay:d=0,repeatType:p,velocity:f=0}=s;let{keyframes:g}=s;const y=l||ps;y!==ps&&typeof g[0]!="number"&&(this.mixKeyframes=ws(lw,dy(g[0],g[1])),g=[0,100]);const m=y({...s,keyframes:g});p==="mirror"&&(this.mirroredGenerator=y({...s,keyframes:[...g].reverse(),velocity:-f})),m.calculatedDuration===null&&(m.calculatedDuration=_d(m));const{calculatedDuration:b}=m;this.calculatedDuration=b,this.resolvedDuration=b+d,this.totalDuration=this.resolvedDuration*(r+1)-d,this.generator=m}updateTime(s){const l=Math.round(s-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=l}tick(s,l=!1){const{generator:r,totalDuration:d,mixKeyframes:p,mirroredGenerator:f,resolvedDuration:g,calculatedDuration:y}=this;if(this.startTime===null)return r.next(0);const{delay:m=0,keyframes:b,repeat:v,repeatType:w,repeatDelay:C,type:D,onUpdate:L,finalKeyframe:V}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,s):this.speed<0&&(this.startTime=Math.min(s-d/this.speed,this.startTime)),l?this.currentTime=s:this.updateTime(s);const H=this.currentTime-m*(this.playbackSpeed>=0?1:-1),_=this.playbackSpeed>=0?H<0:H>d;this.currentTime=Math.max(H,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=d);let B=this.currentTime,I=r;if(v){const W=Math.min(this.currentTime,d)/g;let ae=Math.floor(W),ee=W%1;!ee&&W>=1&&(ee=1),ee===1&&ae--,ae=Math.min(ae,v+1),!!(ae%2)&&(w==="reverse"?(ee=1-ee,C&&(ee-=C/g)):w==="mirror"&&(I=f)),B=ei(0,1,ee)*g}let F;_?(this.delayState.value=b[0],F=this.delayState):F=I.next(B),p&&!_&&(F.value=p(F.value));let{done:se}=F;!_&&y!==null&&(se=this.playbackSpeed>=0?this.currentTime>=d:this.currentTime<=0);const $=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&se);return $&&D!==rd&&(F.value=pr(b,this.options,V,this.speed)),L&&L(F.value),$&&this.finish(),F}then(s,l){return this.finished.then(s,l)}get duration(){return Ht(this.calculatedDuration)}get iterationDuration(){const{delay:s=0}=this.options||{};return this.duration+Ht(s)}get time(){return Ht(this.currentTime)}set time(s){s=Et(s),this.currentTime=s,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=s:this.driver&&(this.startTime=this.driver.now()-s/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=s,this.tick(s))}getGeneratorVelocity(){const s=this.currentTime;if(s<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(s);const l=this.generator.next(s).value;return fy(r=>this.generator.next(r).value,s,l)}get speed(){return this.playbackSpeed}set speed(s){const l=this.playbackSpeed!==s;l&&this.driver&&this.updateTime(ct.now()),this.playbackSpeed=s,l&&this.driver&&(this.time=Ht(this.currentTime))}play(){var d,p;if(this.isStopped)return;const{driver:s=Y0,startTime:l}=this.options;this.driver||(this.driver=s(f=>this.tick(f))),(p=(d=this.options).onPlay)==null||p.call(d);const r=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=r):this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime||(this.startTime=l??r),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(ct.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var s,l;this.notifyFinished(),this.teardown(),this.state="finished",(l=(s=this.options).onComplete)==null||l.call(s)}cancel(){var s,l;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(l=(s=this.options).onCancel)==null||l.call(s)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(s){return this.startTime=0,this.tick(s,!0)}attachTimeline(s){var l;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(l=this.driver)==null||l.stop(),s.observe(this)}}function cw(a){for(let s=1;s<a.length;s++)a[s]??(a[s]=a[s-1])}const ba=a=>a*180/Math.PI,ld=a=>{const s=ba(Math.atan2(a[1],a[0]));return cd(s)},dw={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:a=>(Math.abs(a[0])+Math.abs(a[3]))/2,rotate:ld,rotateZ:ld,skewX:a=>ba(Math.atan(a[1])),skewY:a=>ba(Math.atan(a[2])),skew:a=>(Math.abs(a[1])+Math.abs(a[2]))/2},cd=a=>(a=a%360,a<0&&(a+=360),a),kg=ld,Cg=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]),Ng=a=>Math.sqrt(a[4]*a[4]+a[5]*a[5]),uw={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Cg,scaleY:Ng,scale:a=>(Cg(a)+Ng(a))/2,rotateX:a=>cd(ba(Math.atan2(a[6],a[5]))),rotateY:a=>cd(ba(Math.atan2(-a[2],a[0]))),rotateZ:kg,rotate:kg,skewX:a=>ba(Math.atan(a[4])),skewY:a=>ba(Math.atan(a[1])),skew:a=>(Math.abs(a[1])+Math.abs(a[4]))/2};function dd(a){return a.includes("scale")?1:0}function ud(a,s){if(!a||a==="none")return dd(s);const l=a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let r,d;if(l)r=uw,d=l;else{const g=a.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=dw,d=g}if(!d)return dd(s);const p=r[s],f=d[1].split(",").map(pw);return typeof p=="function"?p(f):f[p]}const fw=(a,s)=>{const{transform:l="none"}=getComputedStyle(a);return ud(l,s)};function pw(a){return parseFloat(a.trim())}const pn=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],mn=new Set(pn),Ag=a=>a===fn||a===K,mw=new Set(["x","y","z"]),gw=pn.filter(a=>!mw.has(a));function hw(a){const s=[];return gw.forEach(l=>{const r=a.getValue(l);r!==void 0&&(s.push([l,r.get()]),r.set(l.startsWith("scale")?1:0))}),s}const Xi={width:({x:a},{paddingLeft:s="0",paddingRight:l="0",boxSizing:r})=>{const d=a.max-a.min;return r==="border-box"?d:d-parseFloat(s)-parseFloat(l)},height:({y:a},{paddingTop:s="0",paddingBottom:l="0",boxSizing:r})=>{const d=a.max-a.min;return r==="border-box"?d:d-parseFloat(s)-parseFloat(l)},top:(a,{top:s})=>parseFloat(s),left:(a,{left:s})=>parseFloat(s),bottom:({y:a},{top:s})=>parseFloat(s)+(a.max-a.min),right:({x:a},{left:s})=>parseFloat(s)+(a.max-a.min),x:(a,{transform:s})=>ud(s,"x"),y:(a,{transform:s})=>ud(s,"y")};Xi.translateX=Xi.x;Xi.translateY=Xi.y;const va=new Set;let fd=!1,pd=!1,md=!1;function my(){if(pd){const a=Array.from(va).filter(r=>r.needsMeasurement),s=new Set(a.map(r=>r.element)),l=new Map;s.forEach(r=>{const d=hw(r);d.length&&(l.set(r,d),r.render())}),a.forEach(r=>r.measureInitialState()),s.forEach(r=>{r.render();const d=l.get(r);d&&d.forEach(([p,f])=>{var g;(g=r.getValue(p))==null||g.set(f)})}),a.forEach(r=>r.measureEndState()),a.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}pd=!1,fd=!1,va.forEach(a=>a.complete(md)),va.clear()}function gy(){va.forEach(a=>{a.readKeyframes(),a.needsMeasurement&&(pd=!0)})}function yw(){md=!0,gy(),my(),md=!1}class Id{constructor(s,l,r,d,p,f=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...s],this.onComplete=l,this.name=r,this.motionValue=d,this.element=p,this.isAsync=f}scheduleResolve(){this.state="scheduled",this.isAsync?(va.add(this),fd||(fd=!0,Me.read(gy),Me.resolveKeyframes(my))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:s,name:l,element:r,motionValue:d}=this;if(s[0]===null){const p=d==null?void 0:d.get(),f=s[s.length-1];if(p!==void 0)s[0]=p;else if(r&&l){const g=r.readValue(l,f);g!=null&&(s[0]=g)}s[0]===void 0&&(s[0]=f),d&&p===void 0&&d.set(s[0])}cw(s)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(s=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,s),va.delete(this)}cancel(){this.state==="scheduled"&&(va.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const bw=a=>a.startsWith("--");function hy(a,s,l){bw(s)?a.style.setProperty(s,l):a.style[s]=l}const vw={};function yy(a,s){const l=Gh(a);return()=>vw[s]??l()}const xw=yy(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),by=yy(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),us=([a,s,l,r])=>`cubic-bezier(${a}, ${s}, ${l}, ${r})`,Eg={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:us([0,.65,.55,1]),circOut:us([.55,0,1,.45]),backIn:us([.31,.01,.66,-.59]),backOut:us([.33,1.53,.69,.99])};function vy(a,s){if(a)return typeof a=="function"?by()?uy(a,s):"ease-out":ty(a)?us(a):Array.isArray(a)?a.map(l=>vy(l,s)||Eg.easeOut):Eg[a]}function ww(a,s,l,{delay:r=0,duration:d=300,repeat:p=0,repeatType:f="loop",ease:g="easeOut",times:y}={},m=void 0){const b={[s]:l};y&&(b.offset=y);const v=vy(g,d);Array.isArray(v)&&(b.easing=v);const w={delay:r,duration:d,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:p+1,direction:f==="reverse"?"alternate":"normal"};return m&&(w.pseudoElement=m),a.animate(b,w)}function xy(a){return typeof a=="function"&&"applyToOptions"in a}function Tw({type:a,...s}){return xy(a)&&by()?a.applyToOptions(s):(s.duration??(s.duration=300),s.ease??(s.ease="easeOut"),s)}class wy extends Pd{constructor(s){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!s)return;const{element:l,name:r,keyframes:d,pseudoElement:p,allowFlatten:f=!1,finalKeyframe:g,onComplete:y}=s;this.isPseudoElement=!!p,this.allowFlatten=f,this.options=s,Ud(typeof s.type!="string");const m=Tw(s);this.animation=ww(l,r,d,m,p),m.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!p){const b=pr(d,this.options,g,this.speed);this.updateMotionValue&&this.updateMotionValue(b),hy(l,r,b),this.animation.cancel()}y==null||y(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var s,l;(l=(s=this.animation).finish)==null||l.call(s)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:s}=this;s==="idle"||s==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var l,r,d;const s=(l=this.options)==null?void 0:l.element;!this.isPseudoElement&&(s!=null&&s.isConnected)&&((d=(r=this.animation).commitStyles)==null||d.call(r))}get duration(){var l,r;const s=((r=(l=this.animation.effect)==null?void 0:l.getComputedTiming)==null?void 0:r.call(l).duration)||0;return Ht(Number(s))}get iterationDuration(){const{delay:s=0}=this.options||{};return this.duration+Ht(s)}get time(){return Ht(Number(this.animation.currentTime)||0)}set time(s){const l=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=Et(s),l&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(s){s<0&&(this.finishedTime=null),this.animation.playbackRate=s}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(s){this.manualStartTime=this.animation.startTime=s}attachTimeline({timeline:s,rangeStart:l,rangeEnd:r,observe:d}){var p;return this.allowFlatten&&((p=this.animation.effect)==null||p.updateTiming({easing:"linear"})),this.animation.onfinish=null,s&&xw()?(this.animation.timeline=s,l&&(this.animation.rangeStart=l),r&&(this.animation.rangeEnd=r),Bt):d(this)}}const Ty={anticipate:Jh,backInOut:Zh,circInOut:$h};function Sw(a){return a in Ty}function kw(a){typeof a.ease=="string"&&Sw(a.ease)&&(a.ease=Ty[a.ease])}const Xc=10;class Cw extends wy{constructor(s){kw(s),py(s),super(s),s.startTime!==void 0&&s.autoplay!==!1&&(this.startTime=s.startTime),this.options=s}updateMotionValue(s){const{motionValue:l,onUpdate:r,onComplete:d,element:p,...f}=this.options;if(!l)return;if(s!==void 0){l.set(s);return}const g=new rr({...f,autoplay:!1}),y=Math.max(Xc,ct.now()-this.startTime),m=ei(0,Xc,y-Xc),b=g.sample(y).value,{name:v}=this.options;p&&v&&hy(p,v,b),l.setWithVelocity(g.sample(Math.max(0,y-m)).value,b,m),g.stop()}}const Mg=(a,s)=>s==="zIndex"?!1:!!(typeof a=="number"||Array.isArray(a)||typeof a=="string"&&(Xt.test(a)||a==="0")&&!a.startsWith("url("));function Nw(a){const s=a[0];if(a.length===1)return!0;for(let l=0;l<a.length;l++)if(a[l]!==s)return!0}function Aw(a,s,l,r){const d=a[0];if(d===null)return!1;if(s==="display"||s==="visibility")return!0;const p=a[a.length-1],f=Mg(d,s),g=Mg(p,s);return!f||!g?!1:Nw(a)||(l==="spring"||xy(l))&&r}function gd(a){a.duration=0,a.type="keyframes"}const Sy=new Set(["opacity","clipPath","filter","transform"]),Ew=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Mw(a){for(let s=0;s<a.length;s++)if(typeof a[s]=="string"&&Ew.test(a[s]))return!0;return!1}const Rw=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Dw=Gh(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function jw(a){var v;const{motionValue:s,name:l,repeatDelay:r,repeatType:d,damping:p,type:f,keyframes:g}=a;if(!(((v=s==null?void 0:s.owner)==null?void 0:v.current)instanceof HTMLElement))return!1;const{onUpdate:m,transformTemplate:b}=s.owner.getProps();return Dw()&&l&&(Sy.has(l)||Rw.has(l)&&Mw(g))&&(l!=="transform"||!b)&&!m&&!r&&d!=="mirror"&&p!==0&&f!=="inertia"}const Uw=40;class qw extends Pd{constructor({autoplay:s=!0,delay:l=0,type:r="keyframes",repeat:d=0,repeatDelay:p=0,repeatType:f="loop",keyframes:g,name:y,motionValue:m,element:b,...v}){var D;super(),this.stop=()=>{var L,V;this._animation&&(this._animation.stop(),(L=this.stopTimeline)==null||L.call(this)),(V=this.keyframeResolver)==null||V.cancel()},this.createdAt=ct.now();const w={autoplay:s,delay:l,type:r,repeat:d,repeatDelay:p,repeatType:f,name:y,motionValue:m,element:b,...v},C=(b==null?void 0:b.KeyframeResolver)||Id;this.keyframeResolver=new C(g,(L,V,H)=>this.onKeyframesResolved(L,V,w,!H),y,m,b),(D=this.keyframeResolver)==null||D.scheduleResolve()}onKeyframesResolved(s,l,r,d){var H,_;this.keyframeResolver=void 0;const{name:p,type:f,velocity:g,delay:y,isHandoff:m,onUpdate:b}=r;this.resolvedAt=ct.now();let v=!0;Aw(s,p,f,g)||(v=!1,(Fi.instantAnimations||!y)&&(b==null||b(pr(s,r,l))),s[0]=s[s.length-1],gd(r),r.repeat=0);const C={startTime:d?this.resolvedAt?this.resolvedAt-this.createdAt>Uw?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:l,...r,keyframes:s},D=v&&!m&&jw(C),L=(_=(H=C.motionValue)==null?void 0:H.owner)==null?void 0:_.current;let V;if(D)try{V=new Cw({...C,element:L})}catch{V=new rr(C)}else V=new rr(C);V.finished.then(()=>{this.notifyFinished()}).catch(Bt),this.pendingTimeline&&(this.stopTimeline=V.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=V}get finished(){return this._animation?this.animation.finished:this._finished}then(s,l){return this.finished.finally(s).then(()=>{})}get animation(){var s;return this._animation||((s=this.keyframeResolver)==null||s.resume(),yw()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(s){this.animation.time=s}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(s){this.animation.speed=s}get startTime(){return this.animation.startTime}attachTimeline(s){return this._animation?this.stopTimeline=this.animation.attachTimeline(s):this.pendingTimeline=s,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var s;this._animation&&this.animation.cancel(),(s=this.keyframeResolver)==null||s.cancel()}}function ky(a,s,l,r=0,d=1){const p=Array.from(a).sort((m,b)=>m.sortNodePosition(b)).indexOf(s),f=a.size,g=(f-1)*r;return typeof l=="function"?l(p,f):d===1?p*r:g-p*r}const zw=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Ow(a){const s=zw.exec(a);if(!s)return[,];const[,l,r,d]=s;return[`--${l??r}`,d]}function Cy(a,s,l=1){const[r,d]=Ow(a);if(!r)return;const p=window.getComputedStyle(s).getPropertyValue(r);if(p){const f=p.trim();return _h(f)?parseFloat(f):f}return Ld(d)?Cy(d,s,l+1):d}const Lw={type:"spring",stiffness:500,damping:25,restSpeed:10},Vw=a=>({type:"spring",stiffness:550,damping:a===0?2*Math.sqrt(550):30,restSpeed:10}),Hw={type:"keyframes",duration:.8},Bw={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},_w=(a,{keyframes:s})=>s.length>2?Hw:mn.has(a)?a.startsWith("scale")?Vw(s[1]):Lw:Bw;function Ny(a,s){if(a!=null&&a.inherit&&s){const{inherit:l,...r}=a;return{...s,...r}}return a}function Gd(a,s){const l=(a==null?void 0:a[s])??(a==null?void 0:a.default)??a;return l!==a?Ny(l,a):l}const Pw=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Iw(a){for(const s in a)if(!Pw.has(s))return!0;return!1}const Yd=(a,s,l,r={},d,p)=>f=>{const g=Gd(r,a)||{},y=g.delay||r.delay||0;let{elapsed:m=0}=r;m=m-Et(y);const b={keyframes:Array.isArray(l)?l:[null,l],ease:"easeOut",velocity:s.getVelocity(),...g,delay:-m,onUpdate:w=>{s.set(w),g.onUpdate&&g.onUpdate(w)},onComplete:()=>{f(),g.onComplete&&g.onComplete()},name:a,motionValue:s,element:p?void 0:d};Iw(g)||Object.assign(b,_w(a,b)),b.duration&&(b.duration=Et(b.duration)),b.repeatDelay&&(b.repeatDelay=Et(b.repeatDelay)),b.from!==void 0&&(b.keyframes[0]=b.from);let v=!1;if((b.type===!1||b.duration===0&&!b.repeatDelay)&&(gd(b),b.delay===0&&(v=!0)),(Fi.instantAnimations||Fi.skipAnimations||d!=null&&d.shouldSkipAnimations)&&(v=!0,gd(b),b.delay=0),b.allowFlatten=!g.type&&!g.ease,v&&!p&&s.get()!==void 0){const w=pr(b.keyframes,g);if(w!==void 0){Me.update(()=>{b.onUpdate(w),b.onComplete()});return}}return g.isSync?new rr(b):new qw(b)};function Rg(a){const s=[{},{}];return a==null||a.values.forEach((l,r)=>{s[0][r]=l.get(),s[1][r]=l.getVelocity()}),s}function Xd(a,s,l,r){if(typeof s=="function"){const[d,p]=Rg(r);s=s(l!==void 0?l:a.custom,d,p)}if(typeof s=="string"&&(s=a.variants&&a.variants[s]),typeof s=="function"){const[d,p]=Rg(r);s=s(l!==void 0?l:a.custom,d,p)}return s}function xa(a,s,l){const r=a.getProps();return Xd(r,s,l!==void 0?l:r.custom,a)}const Ay=new Set(["width","height","top","left","right","bottom",...pn]),Dg=30,Gw=a=>!isNaN(parseFloat(a));class Yw{constructor(s,l={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=r=>{var p;const d=ct.now();if(this.updatedAt!==d&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&((p=this.events.change)==null||p.notify(this.current),this.dependents))for(const f of this.dependents)f.dirty()},this.hasAnimated=!1,this.setCurrent(s),this.owner=l.owner}setCurrent(s){this.current=s,this.updatedAt=ct.now(),this.canTrackVelocity===null&&s!==void 0&&(this.canTrackVelocity=Gw(this.current))}setPrevFrameValue(s=this.current){this.prevFrameValue=s,this.prevUpdatedAt=this.updatedAt}onChange(s){return this.on("change",s)}on(s,l){this.events[s]||(this.events[s]=new qd);const r=this.events[s].add(l);return s==="change"?()=>{r(),Me.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const s in this.events)this.events[s].clear()}attach(s,l){this.passiveEffect=s,this.stopPassiveEffect=l}set(s){this.passiveEffect?this.passiveEffect(s,this.updateAndNotify):this.updateAndNotify(s)}setWithVelocity(s,l,r){this.set(l),this.prev=void 0,this.prevFrameValue=s,this.prevUpdatedAt=this.updatedAt-r}jump(s,l=!0){this.updateAndNotify(s),this.prev=s,this.prevUpdatedAt=this.prevFrameValue=void 0,l&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var s;(s=this.events.change)==null||s.notify(this.current)}addDependent(s){this.dependents||(this.dependents=new Set),this.dependents.add(s)}removeDependent(s){this.dependents&&this.dependents.delete(s)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const s=ct.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||s-this.updatedAt>Dg)return 0;const l=Math.min(this.updatedAt-this.prevUpdatedAt,Dg);return Yh(parseFloat(this.current)-parseFloat(this.prevFrameValue),l)}start(s){return this.stop(),new Promise(l=>{this.hasAnimated=!0,this.animation=s(l),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var s,l;(s=this.dependents)==null||s.clear(),(l=this.events.destroy)==null||l.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function un(a,s){return new Yw(a,s)}const hd=a=>Array.isArray(a);function Xw(a,s,l){a.hasValue(s)?a.getValue(s).set(l):a.addValue(s,un(l))}function Fw(a){return hd(a)?a[a.length-1]||0:a}function Qw(a,s){const l=xa(a,s);let{transitionEnd:r={},transition:d={},...p}=l||{};p={...p,...r};for(const f in p){const g=Fw(p[f]);Xw(a,f,g)}}const st=a=>!!(a&&a.getVelocity);function Kw(a){return!!(st(a)&&a.add)}function yd(a,s){const l=a.getValue("willChange");if(Kw(l))return l.add(s);if(!l&&Fi.WillChange){const r=new Fi.WillChange("auto");a.addValue("willChange",r),r.add(s)}}function Fd(a){return a.replace(/([A-Z])/g,s=>`-${s.toLowerCase()}`)}const Zw="framerAppearId",Ey="data-"+Fd(Zw);function My(a){return a.props[Ey]}function Jw({protectedKeys:a,needsAnimating:s},l){const r=a.hasOwnProperty(l)&&s[l]!==!0;return s[l]=!1,r}function Ry(a,s,{delay:l=0,transitionOverride:r,type:d}={}){let{transition:p,transitionEnd:f,...g}=s;const y=a.getDefaultTransition();p=p?Ny(p,y):y;const m=p==null?void 0:p.reduceMotion;r&&(p=r);const b=[],v=d&&a.animationState&&a.animationState.getState()[d];for(const w in g){const C=a.getValue(w,a.latestValues[w]??null),D=g[w];if(D===void 0||v&&Jw(v,w))continue;const L={delay:l,...Gd(p||{},w)},V=C.get();if(V!==void 0&&!C.isAnimating()&&!Array.isArray(D)&&D===V&&!L.velocity){Me.update(()=>C.set(D));continue}let H=!1;if(window.MotionHandoffAnimation){const I=My(a);if(I){const F=window.MotionHandoffAnimation(I,w,Me);F!==null&&(L.startTime=F,H=!0)}}yd(a,w);const _=m??a.shouldReduceMotion;C.start(Yd(w,C,D,_&&Ay.has(w)?{type:!1}:L,a,H));const B=C.animation;B&&b.push(B)}if(f){const w=()=>Me.update(()=>{f&&Qw(a,f)});b.length?Promise.all(b).then(w):w()}return b}function bd(a,s,l={}){var y;const r=xa(a,s,l.type==="exit"?(y=a.presenceContext)==null?void 0:y.custom:void 0);let{transition:d=a.getDefaultTransition()||{}}=r||{};l.transitionOverride&&(d=l.transitionOverride);const p=r?()=>Promise.all(Ry(a,r,l)):()=>Promise.resolve(),f=a.variantChildren&&a.variantChildren.size?(m=0)=>{const{delayChildren:b=0,staggerChildren:v,staggerDirection:w}=d;return Ww(a,s,m,b,v,w,l)}:()=>Promise.resolve(),{when:g}=d;if(g){const[m,b]=g==="beforeChildren"?[p,f]:[f,p];return m().then(()=>b())}else return Promise.all([p(),f(l.delay)])}function Ww(a,s,l=0,r=0,d=0,p=1,f){const g=[];for(const y of a.variantChildren)y.notify("AnimationStart",s),g.push(bd(y,s,{...f,delay:l+(typeof r=="function"?0:r)+ky(a.variantChildren,y,r,d,p)}).then(()=>y.notify("AnimationComplete",s)));return Promise.all(g)}function $w(a,s,l={}){a.notify("AnimationStart",s);let r;if(Array.isArray(s)){const d=s.map(p=>bd(a,p,l));r=Promise.all(d)}else if(typeof s=="string")r=bd(a,s,l);else{const d=typeof s=="function"?xa(a,s,l.custom):s;r=Promise.all(Ry(a,d,l))}return r.then(()=>{a.notify("AnimationComplete",s)})}const eT={test:a=>a==="auto",parse:a=>a},Dy=a=>s=>s.test(a),jy=[fn,K,$t,Gi,N0,C0,eT],jg=a=>jy.find(Dy(a));function tT(a){return typeof a=="number"?a===0:a!==null?a==="none"||a==="0"||Ih(a):!0}const iT=new Set(["brightness","contrast","saturate","opacity"]);function aT(a){const[s,l]=a.slice(0,-1).split("(");if(s==="drop-shadow")return a;const[r]=l.match(Vd)||[];if(!r)return a;const d=l.replace(r,"");let p=iT.has(s)?1:0;return r!==l&&(p*=100),s+"("+p+d+")"}const nT=/\b([a-z-]*)\(.*?\)/gu,vd={...Xt,getAnimatableNone:a=>{const s=a.match(nT);return s?s.map(aT).join(" "):a}},xd={...Xt,getAnimatableNone:a=>{const s=Xt.parse(a);return Xt.createTransformer(a)(s.map(r=>typeof r=="number"?0:typeof r=="object"?{...r,alpha:1}:r))}},Ug={...fn,transform:Math.round},sT={rotate:Gi,rotateX:Gi,rotateY:Gi,rotateZ:Gi,scale:Yo,scaleX:Yo,scaleY:Yo,scaleZ:Yo,skew:Gi,skewX:Gi,skewY:Gi,distance:K,translateX:K,translateY:K,translateZ:K,x:K,y:K,z:K,perspective:K,transformPerspective:K,opacity:bs,originX:vg,originY:vg,originZ:K},Qd={borderWidth:K,borderTopWidth:K,borderRightWidth:K,borderBottomWidth:K,borderLeftWidth:K,borderRadius:K,borderTopLeftRadius:K,borderTopRightRadius:K,borderBottomRightRadius:K,borderBottomLeftRadius:K,width:K,maxWidth:K,height:K,maxHeight:K,top:K,right:K,bottom:K,left:K,inset:K,insetBlock:K,insetBlockStart:K,insetBlockEnd:K,insetInline:K,insetInlineStart:K,insetInlineEnd:K,padding:K,paddingTop:K,paddingRight:K,paddingBottom:K,paddingLeft:K,paddingBlock:K,paddingBlockStart:K,paddingBlockEnd:K,paddingInline:K,paddingInlineStart:K,paddingInlineEnd:K,margin:K,marginTop:K,marginRight:K,marginBottom:K,marginLeft:K,marginBlock:K,marginBlockStart:K,marginBlockEnd:K,marginInline:K,marginInlineStart:K,marginInlineEnd:K,fontSize:K,backgroundPositionX:K,backgroundPositionY:K,...sT,zIndex:Ug,fillOpacity:bs,strokeOpacity:bs,numOctaves:Ug},oT={...Qd,color:Xe,backgroundColor:Xe,outlineColor:Xe,fill:Xe,stroke:Xe,borderColor:Xe,borderTopColor:Xe,borderRightColor:Xe,borderBottomColor:Xe,borderLeftColor:Xe,filter:vd,WebkitFilter:vd,mask:xd,WebkitMask:xd},Uy=a=>oT[a],rT=new Set([vd,xd]);function qy(a,s){let l=Uy(a);return rT.has(l)||(l=Xt),l.getAnimatableNone?l.getAnimatableNone(s):void 0}const lT=new Set(["auto","none","0"]);function cT(a,s,l){let r=0,d;for(;r<a.length&&!d;){const p=a[r];typeof p=="string"&&!lT.has(p)&&dn(p).values.length&&(d=a[r]),r++}if(d&&l)for(const p of s)a[p]=qy(l,d)}class dT extends Id{constructor(s,l,r,d,p){super(s,l,r,d,p,!0)}readKeyframes(){const{unresolvedKeyframes:s,element:l,name:r}=this;if(!l||!l.current)return;super.readKeyframes();for(let b=0;b<s.length;b++){let v=s[b];if(typeof v=="string"&&(v=v.trim(),Ld(v))){const w=Cy(v,l.current);w!==void 0&&(s[b]=w),b===s.length-1&&(this.finalKeyframe=v)}}if(this.resolveNoneKeyframes(),!Ay.has(r)||s.length!==2)return;const[d,p]=s,f=jg(d),g=jg(p),y=bg(d),m=bg(p);if(y!==m&&Xi[r]){this.needsMeasurement=!0;return}if(f!==g)if(Ag(f)&&Ag(g))for(let b=0;b<s.length;b++){const v=s[b];typeof v=="string"&&(s[b]=parseFloat(v))}else Xi[r]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:s,name:l}=this,r=[];for(let d=0;d<s.length;d++)(s[d]===null||tT(s[d]))&&r.push(d);r.length&&cT(s,r,l)}measureInitialState(){const{element:s,unresolvedKeyframes:l,name:r}=this;if(!s||!s.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Xi[r](s.measureViewportBox(),window.getComputedStyle(s.current)),l[0]=this.measuredOrigin;const d=l[l.length-1];d!==void 0&&s.getValue(r,d).jump(d,!1)}measureEndState(){var g;const{element:s,name:l,unresolvedKeyframes:r}=this;if(!s||!s.current)return;const d=s.getValue(l);d&&d.jump(this.measuredOrigin,!1);const p=r.length-1,f=r[p];r[p]=Xi[l](s.measureViewportBox(),window.getComputedStyle(s.current)),f!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=f),(g=this.removedTransforms)!=null&&g.length&&this.removedTransforms.forEach(([y,m])=>{s.getValue(y).set(m)}),this.resolveNoneKeyframes()}}function zy(a,s,l){if(a==null)return[];if(a instanceof EventTarget)return[a];if(typeof a=="string"){let r=document;const d=(l==null?void 0:l[a])??r.querySelectorAll(a);return d?Array.from(d):[]}return Array.from(a).filter(r=>r!=null)}const Oy=(a,s)=>s&&typeof a=="number"?s.transform(a):a;function Zo(a){return Ph(a)&&"offsetHeight"in a&&!("ownerSVGElement"in a)}const{schedule:Kd}=iy(queueMicrotask,!1),Yt={x:!1,y:!1};function Ly(){return Yt.x||Yt.y}function uT(a){return a==="x"||a==="y"?Yt[a]?null:(Yt[a]=!0,()=>{Yt[a]=!1}):Yt.x||Yt.y?null:(Yt.x=Yt.y=!0,()=>{Yt.x=Yt.y=!1})}function Vy(a,s){const l=zy(a),r=new AbortController,d={passive:!0,...s,signal:r.signal};return[l,d,()=>r.abort()]}function fT(a){return!(a.pointerType==="touch"||Ly())}function pT(a,s,l={}){const[r,d,p]=Vy(a,l);return r.forEach(f=>{let g=!1,y=!1,m;const b=()=>{f.removeEventListener("pointerleave",D)},v=V=>{m&&(m(V),m=void 0),b()},w=V=>{g=!1,window.removeEventListener("pointerup",w),window.removeEventListener("pointercancel",w),y&&(y=!1,v(V))},C=()=>{g=!0,window.addEventListener("pointerup",w,d),window.addEventListener("pointercancel",w,d)},D=V=>{if(V.pointerType!=="touch"){if(g){y=!0;return}v(V)}},L=V=>{if(!fT(V))return;y=!1;const H=s(f,V);typeof H=="function"&&(m=H,f.addEventListener("pointerleave",D,d))};f.addEventListener("pointerenter",L,d),f.addEventListener("pointerdown",C,d)}),p}const Hy=(a,s)=>s?a===s?!0:Hy(a,s.parentElement):!1,Zd=a=>a.pointerType==="mouse"?typeof a.button!="number"||a.button<=0:a.isPrimary!==!1,mT=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function gT(a){return mT.has(a.tagName)||a.isContentEditable===!0}const hT=new Set(["INPUT","SELECT","TEXTAREA"]);function yT(a){return hT.has(a.tagName)||a.isContentEditable===!0}const Jo=new WeakSet;function qg(a){return s=>{s.key==="Enter"&&a(s)}}function Fc(a,s){a.dispatchEvent(new PointerEvent("pointer"+s,{isPrimary:!0,bubbles:!0}))}const bT=(a,s)=>{const l=a.currentTarget;if(!l)return;const r=qg(()=>{if(Jo.has(l))return;Fc(l,"down");const d=qg(()=>{Fc(l,"up")}),p=()=>Fc(l,"cancel");l.addEventListener("keyup",d,s),l.addEventListener("blur",p,s)});l.addEventListener("keydown",r,s),l.addEventListener("blur",()=>l.removeEventListener("keydown",r),s)};function zg(a){return Zd(a)&&!Ly()}const Og=new WeakSet;function vT(a,s,l={}){const[r,d,p]=Vy(a,l),f=g=>{const y=g.currentTarget;if(!zg(g)||Og.has(g))return;Jo.add(y),l.stopPropagation&&Og.add(g);const m=s(y,g),b=(C,D)=>{window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",w),Jo.has(y)&&Jo.delete(y),zg(C)&&typeof m=="function"&&m(C,{success:D})},v=C=>{b(C,y===window||y===document||l.useGlobalTarget||Hy(y,C.target))},w=C=>{b(C,!1)};window.addEventListener("pointerup",v,d),window.addEventListener("pointercancel",w,d)};return r.forEach(g=>{(l.useGlobalTarget?window:g).addEventListener("pointerdown",f,d),Zo(g)&&(g.addEventListener("focus",m=>bT(m,d)),!gT(g)&&!g.hasAttribute("tabindex")&&(g.tabIndex=0))}),p}function Jd(a){return Ph(a)&&"ownerSVGElement"in a}const Wo=new WeakMap;let Yi;const By=(a,s,l)=>(r,d)=>d&&d[0]?d[0][a+"Size"]:Jd(r)&&"getBBox"in r?r.getBBox()[s]:r[l],xT=By("inline","width","offsetWidth"),wT=By("block","height","offsetHeight");function TT({target:a,borderBoxSize:s}){var l;(l=Wo.get(a))==null||l.forEach(r=>{r(a,{get width(){return xT(a,s)},get height(){return wT(a,s)}})})}function ST(a){a.forEach(TT)}function kT(){typeof ResizeObserver>"u"||(Yi=new ResizeObserver(ST))}function CT(a,s){Yi||kT();const l=zy(a);return l.forEach(r=>{let d=Wo.get(r);d||(d=new Set,Wo.set(r,d)),d.add(s),Yi==null||Yi.observe(r)}),()=>{l.forEach(r=>{const d=Wo.get(r);d==null||d.delete(s),d!=null&&d.size||Yi==null||Yi.unobserve(r)})}}const $o=new Set;let ln;function NT(){ln=()=>{const a={get width(){return window.innerWidth},get height(){return window.innerHeight}};$o.forEach(s=>s(a))},window.addEventListener("resize",ln)}function AT(a){return $o.add(a),ln||NT(),()=>{$o.delete(a),!$o.size&&typeof ln=="function"&&(window.removeEventListener("resize",ln),ln=void 0)}}function Lg(a,s){return typeof a=="function"?AT(a):CT(a,s)}function ET(a){return Jd(a)&&a.tagName==="svg"}const MT=[...jy,Xe,Xt],RT=a=>MT.find(Dy(a)),Vg=()=>({translate:0,scale:1,origin:0,originPoint:0}),cn=()=>({x:Vg(),y:Vg()}),Hg=()=>({min:0,max:0}),Ke=()=>({x:Hg(),y:Hg()}),DT=new WeakMap;function mr(a){return a!==null&&typeof a=="object"&&typeof a.start=="function"}function vs(a){return typeof a=="string"||Array.isArray(a)}const Wd=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],$d=["initial",...Wd];function gr(a){return mr(a.animate)||$d.some(s=>vs(a[s]))}function _y(a){return!!(gr(a)||a.variants)}function jT(a,s,l){for(const r in s){const d=s[r],p=l[r];if(st(d))a.addValue(r,d);else if(st(p))a.addValue(r,un(d,{owner:a}));else if(p!==d)if(a.hasValue(r)){const f=a.getValue(r);f.liveStyle===!0?f.jump(d):f.hasAnimated||f.set(d)}else{const f=a.getStaticValue(r);a.addValue(r,un(f!==void 0?f:d,{owner:a}))}}for(const r in l)s[r]===void 0&&a.removeValue(r);return s}const wd={current:null},Py={current:!1},UT=typeof window<"u";function qT(){if(Py.current=!0,!!UT)if(window.matchMedia){const a=window.matchMedia("(prefers-reduced-motion)"),s=()=>wd.current=a.matches;a.addEventListener("change",s),s()}else wd.current=!1}const Bg=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let lr={};function Iy(a){lr=a}function zT(){return lr}class OT{scrapeMotionValuesFromProps(s,l,r){return{}}constructor({parent:s,props:l,presenceContext:r,reducedMotionConfig:d,skipAnimations:p,blockInitialAnimation:f,visualState:g},y={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Id,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const C=ct.now();this.renderScheduledAt<C&&(this.renderScheduledAt=C,Me.render(this.render,!1,!0))};const{latestValues:m,renderState:b}=g;this.latestValues=m,this.baseTarget={...m},this.initialValues=l.initial?{...m}:{},this.renderState=b,this.parent=s,this.props=l,this.presenceContext=r,this.depth=s?s.depth+1:0,this.reducedMotionConfig=d,this.skipAnimationsConfig=p,this.options=y,this.blockInitialAnimation=!!f,this.isControllingVariants=gr(l),this.isVariantNode=_y(l),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(s&&s.current);const{willChange:v,...w}=this.scrapeMotionValuesFromProps(l,{},this);for(const C in w){const D=w[C];m[C]!==void 0&&st(D)&&D.set(m[C])}}mount(s){var l,r;if(this.hasBeenMounted)for(const d in this.initialValues)(l=this.values.get(d))==null||l.jump(this.initialValues[d]),this.latestValues[d]=this.initialValues[d];this.current=s,DT.set(s,this),this.projection&&!this.projection.instance&&this.projection.mount(s),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((d,p)=>this.bindToMotionValue(p,d)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Py.current||qT(),this.shouldReduceMotion=wd.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(r=this.parent)==null||r.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var s;this.projection&&this.projection.unmount(),Qi(this.notifyUpdate),Qi(this.render),this.valueSubscriptions.forEach(l=>l()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(s=this.parent)==null||s.removeChild(this);for(const l in this.events)this.events[l].clear();for(const l in this.features){const r=this.features[l];r&&(r.unmount(),r.isMounted=!1)}this.current=null}addChild(s){this.children.add(s),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(s)}removeChild(s){this.children.delete(s),this.enteringChildren&&this.enteringChildren.delete(s)}bindToMotionValue(s,l){if(this.valueSubscriptions.has(s)&&this.valueSubscriptions.get(s)(),l.accelerate&&Sy.has(s)&&this.current instanceof HTMLElement){const{factory:f,keyframes:g,times:y,ease:m,duration:b}=l.accelerate,v=new wy({element:this.current,name:s,keyframes:g,times:y,ease:m,duration:Et(b)}),w=f(v);this.valueSubscriptions.set(s,()=>{w(),v.cancel()});return}const r=mn.has(s);r&&this.onBindTransform&&this.onBindTransform();const d=l.on("change",f=>{this.latestValues[s]=f,this.props.onUpdate&&Me.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let p;typeof window<"u"&&window.MotionCheckAppearSync&&(p=window.MotionCheckAppearSync(this,s,l)),this.valueSubscriptions.set(s,()=>{d(),p&&p(),l.owner&&l.stop()})}sortNodePosition(s){return!this.current||!this.sortInstanceNodePosition||this.type!==s.type?0:this.sortInstanceNodePosition(this.current,s.current)}updateFeatures(){let s="animation";for(s in lr){const l=lr[s];if(!l)continue;const{isEnabled:r,Feature:d}=l;if(!this.features[s]&&d&&r(this.props)&&(this.features[s]=new d(this)),this.features[s]){const p=this.features[s];p.isMounted?p.update():(p.mount(),p.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Ke()}getStaticValue(s){return this.latestValues[s]}setStaticValue(s,l){this.latestValues[s]=l}update(s,l){(s.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=s,this.prevPresenceContext=this.presenceContext,this.presenceContext=l;for(let r=0;r<Bg.length;r++){const d=Bg[r];this.propEventSubscriptions[d]&&(this.propEventSubscriptions[d](),delete this.propEventSubscriptions[d]);const p="on"+d,f=s[p];f&&(this.propEventSubscriptions[d]=this.on(d,f))}this.prevMotionValues=jT(this,this.scrapeMotionValuesFromProps(s,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(s){return this.props.variants?this.props.variants[s]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(s){const l=this.getClosestVariantNode();if(l)return l.variantChildren&&l.variantChildren.add(s),()=>l.variantChildren.delete(s)}addValue(s,l){const r=this.values.get(s);l!==r&&(r&&this.removeValue(s),this.bindToMotionValue(s,l),this.values.set(s,l),this.latestValues[s]=l.get())}removeValue(s){this.values.delete(s);const l=this.valueSubscriptions.get(s);l&&(l(),this.valueSubscriptions.delete(s)),delete this.latestValues[s],this.removeValueFromRenderState(s,this.renderState)}hasValue(s){return this.values.has(s)}getValue(s,l){if(this.props.values&&this.props.values[s])return this.props.values[s];let r=this.values.get(s);return r===void 0&&l!==void 0&&(r=un(l===null?void 0:l,{owner:this}),this.addValue(s,r)),r}readValue(s,l){let r=this.latestValues[s]!==void 0||!this.current?this.latestValues[s]:this.getBaseTargetFromProps(this.props,s)??this.readValueFromInstance(this.current,s,this.options);return r!=null&&(typeof r=="string"&&(_h(r)||Ih(r))?r=parseFloat(r):!RT(r)&&Xt.test(l)&&(r=qy(s,l)),this.setBaseTarget(s,st(r)?r.get():r)),st(r)?r.get():r}setBaseTarget(s,l){this.baseTarget[s]=l}getBaseTarget(s){var p;const{initial:l}=this.props;let r;if(typeof l=="string"||typeof l=="object"){const f=Xd(this.props,l,(p=this.presenceContext)==null?void 0:p.custom);f&&(r=f[s])}if(l&&r!==void 0)return r;const d=this.getBaseTargetFromProps(this.props,s);return d!==void 0&&!st(d)?d:this.initialValues[s]!==void 0&&r===void 0?void 0:this.baseTarget[s]}on(s,l){return this.events[s]||(this.events[s]=new qd),this.events[s].add(l)}notify(s,...l){this.events[s]&&this.events[s].notify(...l)}scheduleRenderMicrotask(){Kd.render(this.render)}}class Gy extends OT{constructor(){super(...arguments),this.KeyframeResolver=dT}sortInstanceNodePosition(s,l){return s.compareDocumentPosition(l)&2?1:-1}getBaseTargetFromProps(s,l){const r=s.style;return r?r[l]:void 0}removeValueFromRenderState(s,{vars:l,style:r}){delete l[s],delete r[s]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:s}=this.props;st(s)&&(this.childSubscription=s.on("change",l=>{this.current&&(this.current.textContent=`${l}`)}))}}class Ki{constructor(s){this.isMounted=!1,this.node=s}update(){}}function Yy({top:a,left:s,right:l,bottom:r}){return{x:{min:s,max:l},y:{min:a,max:r}}}function LT({x:a,y:s}){return{top:s.min,right:a.max,bottom:s.max,left:a.min}}function VT(a,s){if(!s)return a;const l=s({x:a.left,y:a.top}),r=s({x:a.right,y:a.bottom});return{top:l.y,left:l.x,bottom:r.y,right:r.x}}function Qc(a){return a===void 0||a===1}function Td({scale:a,scaleX:s,scaleY:l}){return!Qc(a)||!Qc(s)||!Qc(l)}function ha(a){return Td(a)||Xy(a)||a.z||a.rotate||a.rotateX||a.rotateY||a.skewX||a.skewY}function Xy(a){return _g(a.x)||_g(a.y)}function _g(a){return a&&a!=="0%"}function cr(a,s,l){const r=a-l,d=s*r;return l+d}function Pg(a,s,l,r,d){return d!==void 0&&(a=cr(a,d,r)),cr(a,l,r)+s}function Sd(a,s=0,l=1,r,d){a.min=Pg(a.min,s,l,r,d),a.max=Pg(a.max,s,l,r,d)}function Fy(a,{x:s,y:l}){Sd(a.x,s.translate,s.scale,s.originPoint),Sd(a.y,l.translate,l.scale,l.originPoint)}const Ig=.999999999999,Gg=1.0000000000001;function HT(a,s,l,r=!1){var g;const d=l.length;if(!d)return;s.x=s.y=1;let p,f;for(let y=0;y<d;y++){p=l[y],f=p.projectionDelta;const{visualElement:m}=p.options;m&&m.props.style&&m.props.style.display==="contents"||(r&&p.options.layoutScroll&&p.scroll&&p!==p.root&&(Wt(a.x,-p.scroll.offset.x),Wt(a.y,-p.scroll.offset.y)),f&&(s.x*=f.x.scale,s.y*=f.y.scale,Fy(a,f)),r&&ha(p.latestValues)&&er(a,p.latestValues,(g=p.layout)==null?void 0:g.layoutBox))}s.x<Gg&&s.x>Ig&&(s.x=1),s.y<Gg&&s.y>Ig&&(s.y=1)}function Wt(a,s){a.min+=s,a.max+=s}function Yg(a,s,l,r,d=.5){const p=je(a.min,a.max,d);Sd(a,s,l,p,r)}function Xg(a,s){return typeof a=="string"?parseFloat(a)/100*(s.max-s.min):a}function er(a,s,l){const r=l??a;Yg(a.x,Xg(s.x,r.x),s.scaleX,s.scale,s.originX),Yg(a.y,Xg(s.y,r.y),s.scaleY,s.scale,s.originY)}function Qy(a,s){return Yy(VT(a.getBoundingClientRect(),s))}function BT(a,s,l){const r=Qy(a,l),{scroll:d}=s;return d&&(Wt(r.x,d.offset.x),Wt(r.y,d.offset.y)),r}const _T={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},PT=pn.length;function IT(a,s,l){let r="",d=!0;for(let p=0;p<PT;p++){const f=pn[p],g=a[f];if(g===void 0)continue;let y=!0;if(typeof g=="number")y=g===(f.startsWith("scale")?1:0);else{const m=parseFloat(g);y=f.startsWith("scale")?m===1:m===0}if(!y||l){const m=Oy(g,Qd[f]);if(!y){d=!1;const b=_T[f]||f;r+=`${b}(${m}) `}l&&(s[f]=m)}}return r=r.trim(),l?r=l(s,d?"":r):d&&(r="none"),r}function eu(a,s,l){const{style:r,vars:d,transformOrigin:p}=a;let f=!1,g=!1;for(const y in s){const m=s[y];if(mn.has(y)){f=!0;continue}else if(ny(y)){d[y]=m;continue}else{const b=Oy(m,Qd[y]);y.startsWith("origin")?(g=!0,p[y]=b):r[y]=b}}if(s.transform||(f||l?r.transform=IT(s,a.transform,l):r.transform&&(r.transform="none")),g){const{originX:y="50%",originY:m="50%",originZ:b=0}=p;r.transformOrigin=`${y} ${m} ${b}`}}function Ky(a,{style:s,vars:l},r,d){const p=a.style;let f;for(f in s)p[f]=s[f];d==null||d.applyProjectionStyles(p,r);for(f in l)p.setProperty(f,l[f])}function Fg(a,s){return s.max===s.min?0:a/(s.max-s.min)*100}const ds={correct:(a,s)=>{if(!s.target)return a;if(typeof a=="string")if(K.test(a))a=parseFloat(a);else return a;const l=Fg(a,s.target.x),r=Fg(a,s.target.y);return`${l}% ${r}%`}},GT={correct:(a,{treeScale:s,projectionDelta:l})=>{const r=a,d=Xt.parse(a);if(d.length>5)return r;const p=Xt.createTransformer(a),f=typeof d[0]!="number"?1:0,g=l.x.scale*s.x,y=l.y.scale*s.y;d[0+f]/=g,d[1+f]/=y;const m=je(g,y,.5);return typeof d[2+f]=="number"&&(d[2+f]/=m),typeof d[3+f]=="number"&&(d[3+f]/=m),p(d)}},kd={borderRadius:{...ds,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:ds,borderTopRightRadius:ds,borderBottomLeftRadius:ds,borderBottomRightRadius:ds,boxShadow:GT};function Zy(a,{layout:s,layoutId:l}){return mn.has(a)||a.startsWith("origin")||(s||l!==void 0)&&(!!kd[a]||a==="opacity")}function tu(a,s,l){var f;const r=a.style,d=s==null?void 0:s.style,p={};if(!r)return p;for(const g in r)(st(r[g])||d&&st(d[g])||Zy(g,a)||((f=l==null?void 0:l.getValue(g))==null?void 0:f.liveStyle)!==void 0)&&(p[g]=r[g]);return p}function YT(a){return window.getComputedStyle(a)}class XT extends Gy{constructor(){super(...arguments),this.type="html",this.renderInstance=Ky}readValueFromInstance(s,l){var r;if(mn.has(l))return(r=this.projection)!=null&&r.isProjecting?dd(l):fw(s,l);{const d=YT(s),p=(ny(l)?d.getPropertyValue(l):d[l])||0;return typeof p=="string"?p.trim():p}}measureInstanceViewportBox(s,{transformPagePoint:l}){return Qy(s,l)}build(s,l,r){eu(s,l,r.transformTemplate)}scrapeMotionValuesFromProps(s,l,r){return tu(s,l,r)}}const FT={offset:"stroke-dashoffset",array:"stroke-dasharray"},QT={offset:"strokeDashoffset",array:"strokeDasharray"};function KT(a,s,l=1,r=0,d=!0){a.pathLength=1;const p=d?FT:QT;a[p.offset]=`${-r}`,a[p.array]=`${s} ${l}`}const ZT=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function Jy(a,{attrX:s,attrY:l,attrScale:r,pathLength:d,pathSpacing:p=1,pathOffset:f=0,...g},y,m,b){if(eu(a,g,m),y){a.style.viewBox&&(a.attrs.viewBox=a.style.viewBox);return}a.attrs=a.style,a.style={};const{attrs:v,style:w}=a;v.transform&&(w.transform=v.transform,delete v.transform),(w.transform||v.transformOrigin)&&(w.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),w.transform&&(w.transformBox=(b==null?void 0:b.transformBox)??"fill-box",delete v.transformBox);for(const C of ZT)v[C]!==void 0&&(w[C]=v[C],delete v[C]);s!==void 0&&(v.x=s),l!==void 0&&(v.y=l),r!==void 0&&(v.scale=r),d!==void 0&&KT(v,d,p,f,!1)}const Wy=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),$y=a=>typeof a=="string"&&a.toLowerCase()==="svg";function JT(a,s,l,r){Ky(a,s,void 0,r);for(const d in s.attrs)a.setAttribute(Wy.has(d)?d:Fd(d),s.attrs[d])}function eb(a,s,l){const r=tu(a,s,l);for(const d in a)if(st(a[d])||st(s[d])){const p=pn.indexOf(d)!==-1?"attr"+d.charAt(0).toUpperCase()+d.substring(1):d;r[p]=a[d]}return r}class WT extends Gy{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Ke}getBaseTargetFromProps(s,l){return s[l]}readValueFromInstance(s,l){if(mn.has(l)){const r=Uy(l);return r&&r.default||0}return l=Wy.has(l)?l:Fd(l),s.getAttribute(l)}scrapeMotionValuesFromProps(s,l,r){return eb(s,l,r)}build(s,l,r){Jy(s,l,this.isSVGTag,r.transformTemplate,r.style)}renderInstance(s,l,r,d){JT(s,l,r,d)}mount(s){this.isSVGTag=$y(s.tagName),super.mount(s)}}const $T=$d.length;function tb(a){if(!a)return;if(!a.isControllingVariants){const l=a.parent?tb(a.parent)||{}:{};return a.props.initial!==void 0&&(l.initial=a.props.initial),l}const s={};for(let l=0;l<$T;l++){const r=$d[l],d=a.props[r];(vs(d)||d===!1)&&(s[r]=d)}return s}function ib(a,s){if(!Array.isArray(s))return!1;const l=s.length;if(l!==a.length)return!1;for(let r=0;r<l;r++)if(s[r]!==a[r])return!1;return!0}const eS=[...Wd].reverse(),tS=Wd.length;function iS(a){return s=>Promise.all(s.map(({animation:l,options:r})=>$w(a,l,r)))}function aS(a){let s=iS(a),l=Qg(),r=!0,d=!1;const p=m=>(b,v)=>{var C;const w=xa(a,v,m==="exit"?(C=a.presenceContext)==null?void 0:C.custom:void 0);if(w){const{transition:D,transitionEnd:L,...V}=w;b={...b,...V,...L}}return b};function f(m){s=m(a)}function g(m){const{props:b}=a,v=tb(a.parent)||{},w=[],C=new Set;let D={},L=1/0;for(let H=0;H<tS;H++){const _=eS[H],B=l[_],I=b[_]!==void 0?b[_]:v[_],F=vs(I),se=_===m?B.isActive:null;se===!1&&(L=H);let $=I===v[_]&&I!==b[_]&&F;if($&&(r||d)&&a.manuallyAnimateOnMount&&($=!1),B.protectedKeys={...D},!B.isActive&&se===null||!I&&!B.prevProp||mr(I)||typeof I=="boolean")continue;if(_==="exit"&&B.isActive&&se!==!0){B.prevResolvedValues&&(D={...D,...B.prevResolvedValues});continue}const W=nS(B.prevProp,I);let ae=W||_===m&&B.isActive&&!$&&F||H>L&&F,ee=!1;const ge=Array.isArray(I)?I:[I];let be=ge.reduce(p(_),{});se===!1&&(be={});const{prevResolvedValues:We={}}=B,_e={...We,...be},Le=X=>{ae=!0,C.has(X)&&(ee=!0,C.delete(X)),B.needsAnimating[X]=!0;const le=a.getValue(X);le&&(le.liveStyle=!1)};for(const X in _e){const le=be[X],he=We[X];if(D.hasOwnProperty(X))continue;let S=!1;hd(le)&&hd(he)?S=!ib(le,he):S=le!==he,S?le!=null?Le(X):C.add(X):le!==void 0&&C.has(X)?Le(X):B.protectedKeys[X]=!0}B.prevProp=I,B.prevResolvedValues=be,B.isActive&&(D={...D,...be}),(r||d)&&a.blockInitialAnimation&&(ae=!1);const j=$&&W;ae&&(!j||ee)&&w.push(...ge.map(X=>{const le={type:_};if(typeof X=="string"&&(r||d)&&!j&&a.manuallyAnimateOnMount&&a.parent){const{parent:he}=a,S=xa(he,X);if(he.enteringChildren&&S){const{delayChildren:O}=S.transition||{};le.delay=ky(he.enteringChildren,a,O)}}return{animation:X,options:le}}))}if(C.size){const H={};if(typeof b.initial!="boolean"){const _=xa(a,Array.isArray(b.initial)?b.initial[0]:b.initial);_&&_.transition&&(H.transition=_.transition)}C.forEach(_=>{const B=a.getBaseTarget(_),I=a.getValue(_);I&&(I.liveStyle=!0),H[_]=B??null}),w.push({animation:H})}let V=!!w.length;return r&&(b.initial===!1||b.initial===b.animate)&&!a.manuallyAnimateOnMount&&(V=!1),r=!1,d=!1,V?s(w):Promise.resolve()}function y(m,b){var w;if(l[m].isActive===b)return Promise.resolve();(w=a.variantChildren)==null||w.forEach(C=>{var D;return(D=C.animationState)==null?void 0:D.setActive(m,b)}),l[m].isActive=b;const v=g(m);for(const C in l)l[C].protectedKeys={};return v}return{animateChanges:g,setActive:y,setAnimateFunction:f,getState:()=>l,reset:()=>{l=Qg(),d=!0}}}function nS(a,s){return typeof s=="string"?s!==a:Array.isArray(s)?!ib(s,a):!1}function ga(a=!1){return{isActive:a,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Qg(){return{animate:ga(!0),whileInView:ga(),whileHover:ga(),whileTap:ga(),whileDrag:ga(),whileFocus:ga(),exit:ga()}}function Cd(a,s){a.min=s.min,a.max=s.max}function Gt(a,s){Cd(a.x,s.x),Cd(a.y,s.y)}function Kg(a,s){a.translate=s.translate,a.scale=s.scale,a.originPoint=s.originPoint,a.origin=s.origin}const ab=1e-4,sS=1-ab,oS=1+ab,nb=.01,rS=0-nb,lS=0+nb;function dt(a){return a.max-a.min}function cS(a,s,l){return Math.abs(a-s)<=l}function Zg(a,s,l,r=.5){a.origin=r,a.originPoint=je(s.min,s.max,a.origin),a.scale=dt(l)/dt(s),a.translate=je(l.min,l.max,a.origin)-a.originPoint,(a.scale>=sS&&a.scale<=oS||isNaN(a.scale))&&(a.scale=1),(a.translate>=rS&&a.translate<=lS||isNaN(a.translate))&&(a.translate=0)}function ms(a,s,l,r){Zg(a.x,s.x,l.x,r?r.originX:void 0),Zg(a.y,s.y,l.y,r?r.originY:void 0)}function Jg(a,s,l,r=0){const d=r?je(l.min,l.max,r):l.min;a.min=d+s.min,a.max=a.min+dt(s)}function dS(a,s,l,r){Jg(a.x,s.x,l.x,r==null?void 0:r.x),Jg(a.y,s.y,l.y,r==null?void 0:r.y)}function Wg(a,s,l,r=0){const d=r?je(l.min,l.max,r):l.min;a.min=s.min-d,a.max=a.min+dt(s)}function dr(a,s,l,r){Wg(a.x,s.x,l.x,r==null?void 0:r.x),Wg(a.y,s.y,l.y,r==null?void 0:r.y)}function $g(a,s,l,r,d){return a-=s,a=cr(a,1/l,r),d!==void 0&&(a=cr(a,1/d,r)),a}function uS(a,s=0,l=1,r=.5,d,p=a,f=a){if($t.test(s)&&(s=parseFloat(s),s=je(f.min,f.max,s/100)-f.min),typeof s!="number")return;let g=je(p.min,p.max,r);a===p&&(g-=s),a.min=$g(a.min,s,l,g,d),a.max=$g(a.max,s,l,g,d)}function eh(a,s,[l,r,d],p,f){uS(a,s[l],s[r],s[d],s.scale,p,f)}const fS=["x","scaleX","originX"],pS=["y","scaleY","originY"];function th(a,s,l,r){eh(a.x,s,fS,l?l.x:void 0,r?r.x:void 0),eh(a.y,s,pS,l?l.y:void 0,r?r.y:void 0)}function ih(a){return a.translate===0&&a.scale===1}function sb(a){return ih(a.x)&&ih(a.y)}function ah(a,s){return a.min===s.min&&a.max===s.max}function mS(a,s){return ah(a.x,s.x)&&ah(a.y,s.y)}function nh(a,s){return Math.round(a.min)===Math.round(s.min)&&Math.round(a.max)===Math.round(s.max)}function ob(a,s){return nh(a.x,s.x)&&nh(a.y,s.y)}function sh(a){return dt(a.x)/dt(a.y)}function oh(a,s){return a.translate===s.translate&&a.scale===s.scale&&a.originPoint===s.originPoint}function Jt(a){return[a("x"),a("y")]}function gS(a,s,l){let r="";const d=a.x.translate/s.x,p=a.y.translate/s.y,f=(l==null?void 0:l.z)||0;if((d||p||f)&&(r=`translate3d(${d}px, ${p}px, ${f}px) `),(s.x!==1||s.y!==1)&&(r+=`scale(${1/s.x}, ${1/s.y}) `),l){const{transformPerspective:m,rotate:b,rotateX:v,rotateY:w,skewX:C,skewY:D}=l;m&&(r=`perspective(${m}px) ${r}`),b&&(r+=`rotate(${b}deg) `),v&&(r+=`rotateX(${v}deg) `),w&&(r+=`rotateY(${w}deg) `),C&&(r+=`skewX(${C}deg) `),D&&(r+=`skewY(${D}deg) `)}const g=a.x.scale*s.x,y=a.y.scale*s.y;return(g!==1||y!==1)&&(r+=`scale(${g}, ${y})`),r||"none"}const rb=["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"],hS=rb.length,rh=a=>typeof a=="string"?parseFloat(a):a,lh=a=>typeof a=="number"||K.test(a);function yS(a,s,l,r,d,p){d?(a.opacity=je(0,l.opacity??1,bS(r)),a.opacityExit=je(s.opacity??1,0,vS(r))):p&&(a.opacity=je(s.opacity??1,l.opacity??1,r));for(let f=0;f<hS;f++){const g=rb[f];let y=ch(s,g),m=ch(l,g);if(y===void 0&&m===void 0)continue;y||(y=0),m||(m=0),y===0||m===0||lh(y)===lh(m)?(a[g]=Math.max(je(rh(y),rh(m),r),0),($t.test(m)||$t.test(y))&&(a[g]+="%")):a[g]=m}(s.rotate||l.rotate)&&(a.rotate=je(s.rotate||0,l.rotate||0,r))}function ch(a,s){return a[s]!==void 0?a[s]:a.borderRadius}const bS=lb(0,.5,Wh),vS=lb(.5,.95,Bt);function lb(a,s,l){return r=>r<a?0:r>s?1:l(ys(a,s,r))}function xS(a,s,l){const r=st(a)?a:un(a);return r.start(Yd("",r,s,l)),r.animation}function xs(a,s,l,r={passive:!0}){return a.addEventListener(s,l,r),()=>a.removeEventListener(s,l)}const wS=(a,s)=>a.depth-s.depth;class TS{constructor(){this.children=[],this.isDirty=!1}add(s){jd(this.children,s),this.isDirty=!0}remove(s){ar(this.children,s),this.isDirty=!0}forEach(s){this.isDirty&&this.children.sort(wS),this.isDirty=!1,this.children.forEach(s)}}function SS(a,s){const l=ct.now(),r=({timestamp:d})=>{const p=d-l;p>=s&&(Qi(r),a(p-s))};return Me.setup(r,!0),()=>Qi(r)}function tr(a){return st(a)?a.get():a}class kS{constructor(){this.members=[]}add(s){jd(this.members,s);for(let l=this.members.length-1;l>=0;l--){const r=this.members[l];if(r===s||r===this.lead||r===this.prevLead)continue;const d=r.instance;(!d||d.isConnected===!1)&&!r.snapshot&&(ar(this.members,r),r.unmount())}s.scheduleRender()}remove(s){if(ar(this.members,s),s===this.prevLead&&(this.prevLead=void 0),s===this.lead){const l=this.members[this.members.length-1];l&&this.promote(l)}}relegate(s){var l;for(let r=this.members.indexOf(s)-1;r>=0;r--){const d=this.members[r];if(d.isPresent!==!1&&((l=d.instance)==null?void 0:l.isConnected)!==!1)return this.promote(d),!0}return!1}promote(s,l){var d;const r=this.lead;if(s!==r&&(this.prevLead=r,this.lead=s,s.show(),r)){r.updateSnapshot(),s.scheduleRender();const{layoutDependency:p}=r.options,{layoutDependency:f}=s.options;(p===void 0||p!==f)&&(s.resumeFrom=r,l&&(r.preserveOpacity=!0),r.snapshot&&(s.snapshot=r.snapshot,s.snapshot.latestValues=r.animationValues||r.latestValues),(d=s.root)!=null&&d.isUpdating&&(s.isLayoutDirty=!0)),s.options.crossfade===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(s=>{var l,r,d,p,f;(r=(l=s.options).onExitComplete)==null||r.call(l),(f=(d=s.resumingFrom)==null?void 0:(p=d.options).onExitComplete)==null||f.call(p)})}scheduleRender(){this.members.forEach(s=>s.instance&&s.scheduleRender(!1))}removeLeadSnapshot(){var s;(s=this.lead)!=null&&s.snapshot&&(this.lead.snapshot=void 0)}}const ir={hasAnimatedSinceResize:!0,hasEverUpdated:!1},Kc=["","X","Y","Z"],CS=1e3;let NS=0;function Zc(a,s,l,r){const{latestValues:d}=s;d[a]&&(l[a]=d[a],s.setStaticValue(a,0),r&&(r[a]=0))}function cb(a){if(a.hasCheckedOptimisedAppear=!0,a.root===a)return;const{visualElement:s}=a.options;if(!s)return;const l=My(s);if(window.MotionHasOptimisedAnimation(l,"transform")){const{layout:d,layoutId:p}=a.options;window.MotionCancelOptimisedAnimation(l,"transform",Me,!(d||p))}const{parent:r}=a;r&&!r.hasCheckedOptimisedAppear&&cb(r)}function db({attachResizeListener:a,defaultParent:s,measureScroll:l,checkIsScrollRoot:r,resetTransform:d}){return class{constructor(f={},g=s==null?void 0:s()){this.id=NS++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(MS),this.nodes.forEach(zS),this.nodes.forEach(OS),this.nodes.forEach(RS)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=f,this.root=g?g.root||g:this,this.path=g?[...g.path,g]:[],this.parent=g,this.depth=g?g.depth+1:0;for(let y=0;y<this.path.length;y++)this.path[y].shouldResetTransform=!0;this.root===this&&(this.nodes=new TS)}addEventListener(f,g){return this.eventHandlers.has(f)||this.eventHandlers.set(f,new qd),this.eventHandlers.get(f).add(g)}notifyListeners(f,...g){const y=this.eventHandlers.get(f);y&&y.notify(...g)}hasListeners(f){return this.eventHandlers.has(f)}mount(f){if(this.instance)return;this.isSVG=Jd(f)&&!ET(f),this.instance=f;const{layoutId:g,layout:y,visualElement:m}=this.options;if(m&&!m.current&&m.mount(f),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(y||g)&&(this.isLayoutDirty=!0),a){let b,v=0;const w=()=>this.root.updateBlockedByResize=!1;Me.read(()=>{v=window.innerWidth}),a(f,()=>{const C=window.innerWidth;C!==v&&(v=C,this.root.updateBlockedByResize=!0,b&&b(),b=SS(w,250),ir.hasAnimatedSinceResize&&(ir.hasAnimatedSinceResize=!1,this.nodes.forEach(fh)))})}g&&this.root.registerSharedNode(g,this),this.options.animate!==!1&&m&&(g||y)&&this.addEventListener("didUpdate",({delta:b,hasLayoutChanged:v,hasRelativeLayoutChanged:w,layout:C})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const D=this.options.transition||m.getDefaultTransition()||_S,{onLayoutAnimationStart:L,onLayoutAnimationComplete:V}=m.getProps(),H=!this.targetLayout||!ob(this.targetLayout,C),_=!v&&w;if(this.options.layoutRoot||this.resumeFrom||_||v&&(H||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const B={...Gd(D,"layout"),onPlay:L,onComplete:V};(m.shouldReduceMotion||this.options.layoutRoot)&&(B.delay=0,B.type=!1),this.startAnimation(B),this.setAnimationOrigin(b,_)}else v||fh(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=C})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const f=this.getStack();f&&f.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Qi(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(LS),this.animationId++)}getTransformTemplate(){const{visualElement:f}=this.options;return f&&f.getProps().transformTemplate}willUpdate(f=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&cb(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let b=0;b<this.path.length;b++){const v=this.path[b];v.shouldResetTransform=!0,(typeof v.latestValues.x=="string"||typeof v.latestValues.y=="string")&&(v.isLayoutDirty=!0),v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:g,layout:y}=this.options;if(g===void 0&&!y)return;const m=this.getTransformTemplate();this.prevTransformTemplateValue=m?m(this.latestValues,""):void 0,this.updateSnapshot(),f&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const y=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),y&&this.nodes.forEach(jS),this.nodes.forEach(dh);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(uh);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(US),this.nodes.forEach(qS),this.nodes.forEach(AS),this.nodes.forEach(ES)):this.nodes.forEach(uh),this.clearAllSnapshots();const g=ct.now();nt.delta=ei(0,1e3/60,g-nt.timestamp),nt.timestamp=g,nt.isProcessing=!0,_c.update.process(nt),_c.preRender.process(nt),_c.render.process(nt),nt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Kd.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(DS),this.sharedNodes.forEach(VS)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Me.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){Me.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!dt(this.snapshot.measuredBox.x)&&!dt(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let y=0;y<this.path.length;y++)this.path[y].updateScroll();const f=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=Ke()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:g}=this.options;g&&g.notify("LayoutMeasure",this.layout.layoutBox,f?f.layoutBox:void 0)}updateScroll(f="measure"){let g=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===f&&(g=!1),g&&this.instance){const y=r(this.instance);this.scroll={animationId:this.root.animationId,phase:f,isRoot:y,offset:l(this.instance),wasRoot:this.scroll?this.scroll.isRoot:y}}}resetTransform(){if(!d)return;const f=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,g=this.projectionDelta&&!sb(this.projectionDelta),y=this.getTransformTemplate(),m=y?y(this.latestValues,""):void 0,b=m!==this.prevTransformTemplateValue;f&&this.instance&&(g||ha(this.latestValues)||b)&&(d(this.instance,m),this.shouldResetTransform=!1,this.scheduleRender())}measure(f=!0){const g=this.measurePageBox();let y=this.removeElementScroll(g);return f&&(y=this.removeTransform(y)),PS(y),{animationId:this.root.animationId,measuredBox:g,layoutBox:y,latestValues:{},source:this.id}}measurePageBox(){var m;const{visualElement:f}=this.options;if(!f)return Ke();const g=f.measureViewportBox();if(!(((m=this.scroll)==null?void 0:m.wasRoot)||this.path.some(IS))){const{scroll:b}=this.root;b&&(Wt(g.x,b.offset.x),Wt(g.y,b.offset.y))}return g}removeElementScroll(f){var y;const g=Ke();if(Gt(g,f),(y=this.scroll)!=null&&y.wasRoot)return g;for(let m=0;m<this.path.length;m++){const b=this.path[m],{scroll:v,options:w}=b;b!==this.root&&v&&w.layoutScroll&&(v.wasRoot&&Gt(g,f),Wt(g.x,v.offset.x),Wt(g.y,v.offset.y))}return g}applyTransform(f,g=!1,y){var b,v;const m=y||Ke();Gt(m,f);for(let w=0;w<this.path.length;w++){const C=this.path[w];!g&&C.options.layoutScroll&&C.scroll&&C!==C.root&&(Wt(m.x,-C.scroll.offset.x),Wt(m.y,-C.scroll.offset.y)),ha(C.latestValues)&&er(m,C.latestValues,(b=C.layout)==null?void 0:b.layoutBox)}return ha(this.latestValues)&&er(m,this.latestValues,(v=this.layout)==null?void 0:v.layoutBox),m}removeTransform(f){var y;const g=Ke();Gt(g,f);for(let m=0;m<this.path.length;m++){const b=this.path[m];if(!ha(b.latestValues))continue;let v;b.instance&&(Td(b.latestValues)&&b.updateSnapshot(),v=Ke(),Gt(v,b.measurePageBox())),th(g,b.latestValues,(y=b.snapshot)==null?void 0:y.layoutBox,v)}return ha(this.latestValues)&&th(g,this.latestValues),g}setTargetDelta(f){this.targetDelta=f,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(f){this.options={...this.options,...f,crossfade:f.crossfade!==void 0?f.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==nt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(f=!1){var C;const g=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=g.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=g.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=g.isSharedProjectionDirty);const y=!!this.resumingFrom||this!==g;if(!(f||y&&this.isSharedProjectionDirty||this.isProjectionDirty||(C=this.parent)!=null&&C.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:b,layoutId:v}=this.options;if(!this.layout||!(b||v))return;this.resolvedRelativeTargetAt=nt.timestamp;const w=this.getClosestProjectingParent();w&&this.linkedParentVersion!==w.layoutVersion&&!w.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&w&&w.layout?this.createRelativeTarget(w,this.layout.layoutBox,w.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Ke(),this.targetWithTransforms=Ke()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),dS(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Gt(this.target,this.layout.layoutBox),Fy(this.target,this.targetDelta)):Gt(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&w&&!!w.resumingFrom==!!this.resumingFrom&&!w.options.layoutScroll&&w.target&&this.animationProgress!==1?this.createRelativeTarget(w,this.target,w.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||Td(this.parent.latestValues)||Xy(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(f,g,y){this.relativeParent=f,this.linkedParentVersion=f.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Ke(),this.relativeTargetOrigin=Ke(),dr(this.relativeTargetOrigin,g,y,this.options.layoutAnchor||void 0),Gt(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var D;const f=this.getLead(),g=!!this.resumingFrom||this!==f;let y=!0;if((this.isProjectionDirty||(D=this.parent)!=null&&D.isProjectionDirty)&&(y=!1),g&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(y=!1),this.resolvedRelativeTargetAt===nt.timestamp&&(y=!1),y)return;const{layout:m,layoutId:b}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(m||b))return;Gt(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,w=this.treeScale.y;HT(this.layoutCorrected,this.treeScale,this.path,g),f.layout&&!f.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(f.target=f.layout.layoutBox,f.targetWithTransforms=Ke());const{target:C}=f;if(!C){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Kg(this.prevProjectionDelta.x,this.projectionDelta.x),Kg(this.prevProjectionDelta.y,this.projectionDelta.y)),ms(this.projectionDelta,this.layoutCorrected,C,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==w||!oh(this.projectionDelta.x,this.prevProjectionDelta.x)||!oh(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",C))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(f=!0){var g;if((g=this.options.visualElement)==null||g.scheduleRender(),f){const y=this.getStack();y&&y.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=cn(),this.projectionDelta=cn(),this.projectionDeltaWithTransform=cn()}setAnimationOrigin(f,g=!1){const y=this.snapshot,m=y?y.latestValues:{},b={...this.latestValues},v=cn();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!g;const w=Ke(),C=y?y.source:void 0,D=this.layout?this.layout.source:void 0,L=C!==D,V=this.getStack(),H=!V||V.members.length<=1,_=!!(L&&!H&&this.options.crossfade===!0&&!this.path.some(BS));this.animationProgress=0;let B;this.mixTargetDelta=I=>{const F=I/1e3;ph(v.x,f.x,F),ph(v.y,f.y,F),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(dr(w,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),HS(this.relativeTarget,this.relativeTargetOrigin,w,F),B&&mS(this.relativeTarget,B)&&(this.isProjectionDirty=!1),B||(B=Ke()),Gt(B,this.relativeTarget)),L&&(this.animationValues=b,yS(b,m,this.latestValues,F,_,H)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=F},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(f){var g,y,m;this.notifyListeners("animationStart"),(g=this.currentAnimation)==null||g.stop(),(m=(y=this.resumingFrom)==null?void 0:y.currentAnimation)==null||m.stop(),this.pendingAnimation&&(Qi(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Me.update(()=>{ir.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=un(0)),this.motionValue.jump(0,!1),this.currentAnimation=xS(this.motionValue,[0,1e3],{...f,velocity:0,isSync:!0,onUpdate:b=>{this.mixTargetDelta(b),f.onUpdate&&f.onUpdate(b)},onStop:()=>{},onComplete:()=>{f.onComplete&&f.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const f=this.getStack();f&&f.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(CS),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const f=this.getLead();let{targetWithTransforms:g,target:y,layout:m,latestValues:b}=f;if(!(!g||!y||!m)){if(this!==f&&this.layout&&m&&ub(this.options.animationType,this.layout.layoutBox,m.layoutBox)){y=this.target||Ke();const v=dt(this.layout.layoutBox.x);y.x.min=f.target.x.min,y.x.max=y.x.min+v;const w=dt(this.layout.layoutBox.y);y.y.min=f.target.y.min,y.y.max=y.y.min+w}Gt(g,y),er(g,b),ms(this.projectionDeltaWithTransform,this.layoutCorrected,g,b)}}registerSharedNode(f,g){this.sharedNodes.has(f)||this.sharedNodes.set(f,new kS),this.sharedNodes.get(f).add(g);const m=g.options.initialPromotionConfig;g.promote({transition:m?m.transition:void 0,preserveFollowOpacity:m&&m.shouldPreserveFollowOpacity?m.shouldPreserveFollowOpacity(g):void 0})}isLead(){const f=this.getStack();return f?f.lead===this:!0}getLead(){var g;const{layoutId:f}=this.options;return f?((g=this.getStack())==null?void 0:g.lead)||this:this}getPrevLead(){var g;const{layoutId:f}=this.options;return f?(g=this.getStack())==null?void 0:g.prevLead:void 0}getStack(){const{layoutId:f}=this.options;if(f)return this.root.sharedNodes.get(f)}promote({needsReset:f,transition:g,preserveFollowOpacity:y}={}){const m=this.getStack();m&&m.promote(this,y),f&&(this.projectionDelta=void 0,this.needsReset=!0),g&&this.setOptions({transition:g})}relegate(){const f=this.getStack();return f?f.relegate(this):!1}resetSkewAndRotation(){const{visualElement:f}=this.options;if(!f)return;let g=!1;const{latestValues:y}=f;if((y.z||y.rotate||y.rotateX||y.rotateY||y.rotateZ||y.skewX||y.skewY)&&(g=!0),!g)return;const m={};y.z&&Zc("z",f,m,this.animationValues);for(let b=0;b<Kc.length;b++)Zc(`rotate${Kc[b]}`,f,m,this.animationValues),Zc(`skew${Kc[b]}`,f,m,this.animationValues);f.render();for(const b in m)f.setStaticValue(b,m[b]),this.animationValues&&(this.animationValues[b]=m[b]);f.scheduleRender()}applyProjectionStyles(f,g){if(!this.instance||this.isSVG)return;if(!this.isVisible){f.visibility="hidden";return}const y=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,f.visibility="",f.opacity="",f.pointerEvents=tr(g==null?void 0:g.pointerEvents)||"",f.transform=y?y(this.latestValues,""):"none";return}const m=this.getLead();if(!this.projectionDelta||!this.layout||!m.target){this.options.layoutId&&(f.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,f.pointerEvents=tr(g==null?void 0:g.pointerEvents)||""),this.hasProjected&&!ha(this.latestValues)&&(f.transform=y?y({},""):"none",this.hasProjected=!1);return}f.visibility="";const b=m.animationValues||m.latestValues;this.applyTransformsToTarget();let v=gS(this.projectionDeltaWithTransform,this.treeScale,b);y&&(v=y(b,v)),f.transform=v;const{x:w,y:C}=this.projectionDelta;f.transformOrigin=`${w.origin*100}% ${C.origin*100}% 0`,m.animationValues?f.opacity=m===this?b.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:b.opacityExit:f.opacity=m===this?b.opacity!==void 0?b.opacity:"":b.opacityExit!==void 0?b.opacityExit:0;for(const D in kd){if(b[D]===void 0)continue;const{correct:L,applyTo:V,isCSSVariable:H}=kd[D],_=v==="none"?b[D]:L(b[D],m);if(V){const B=V.length;for(let I=0;I<B;I++)f[V[I]]=_}else H?this.options.visualElement.renderState.vars[D]=_:f[D]=_}this.options.layoutId&&(f.pointerEvents=m===this?tr(g==null?void 0:g.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(f=>{var g;return(g=f.currentAnimation)==null?void 0:g.stop()}),this.root.nodes.forEach(dh),this.root.sharedNodes.clear()}}}function AS(a){a.updateLayout()}function ES(a){var l;const s=((l=a.resumeFrom)==null?void 0:l.snapshot)||a.snapshot;if(a.isLead()&&a.layout&&s&&a.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:d}=a.layout,{animationType:p}=a.options,f=s.source!==a.layout.source;if(p==="size")Jt(v=>{const w=f?s.measuredBox[v]:s.layoutBox[v],C=dt(w);w.min=r[v].min,w.max=w.min+C});else if(p==="x"||p==="y"){const v=p==="x"?"y":"x";Cd(f?s.measuredBox[v]:s.layoutBox[v],r[v])}else ub(p,s.layoutBox,r)&&Jt(v=>{const w=f?s.measuredBox[v]:s.layoutBox[v],C=dt(r[v]);w.max=w.min+C,a.relativeTarget&&!a.currentAnimation&&(a.isProjectionDirty=!0,a.relativeTarget[v].max=a.relativeTarget[v].min+C)});const g=cn();ms(g,r,s.layoutBox);const y=cn();f?ms(y,a.applyTransform(d,!0),s.measuredBox):ms(y,r,s.layoutBox);const m=!sb(g);let b=!1;if(!a.resumeFrom){const v=a.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:w,layout:C}=v;if(w&&C){const D=a.options.layoutAnchor||void 0,L=Ke();dr(L,s.layoutBox,w.layoutBox,D);const V=Ke();dr(V,r,C.layoutBox,D),ob(L,V)||(b=!0),v.options.layoutRoot&&(a.relativeTarget=V,a.relativeTargetOrigin=L,a.relativeParent=v)}}}a.notifyListeners("didUpdate",{layout:r,snapshot:s,delta:y,layoutDelta:g,hasLayoutChanged:m,hasRelativeLayoutChanged:b})}else if(a.isLead()){const{onExitComplete:r}=a.options;r&&r()}a.options.transition=void 0}function MS(a){a.parent&&(a.isProjecting()||(a.isProjectionDirty=a.parent.isProjectionDirty),a.isSharedProjectionDirty||(a.isSharedProjectionDirty=!!(a.isProjectionDirty||a.parent.isProjectionDirty||a.parent.isSharedProjectionDirty)),a.isTransformDirty||(a.isTransformDirty=a.parent.isTransformDirty))}function RS(a){a.isProjectionDirty=a.isSharedProjectionDirty=a.isTransformDirty=!1}function DS(a){a.clearSnapshot()}function dh(a){a.clearMeasurements()}function jS(a){a.isLayoutDirty=!0,a.updateLayout()}function uh(a){a.isLayoutDirty=!1}function US(a){a.isAnimationBlocked&&a.layout&&!a.isLayoutDirty&&(a.snapshot=a.layout,a.isLayoutDirty=!0)}function qS(a){const{visualElement:s}=a.options;s&&s.getProps().onBeforeLayoutMeasure&&s.notify("BeforeLayoutMeasure"),a.resetTransform()}function fh(a){a.finishAnimation(),a.targetDelta=a.relativeTarget=a.target=void 0,a.isProjectionDirty=!0}function zS(a){a.resolveTargetDelta()}function OS(a){a.calcProjection()}function LS(a){a.resetSkewAndRotation()}function VS(a){a.removeLeadSnapshot()}function ph(a,s,l){a.translate=je(s.translate,0,l),a.scale=je(s.scale,1,l),a.origin=s.origin,a.originPoint=s.originPoint}function mh(a,s,l,r){a.min=je(s.min,l.min,r),a.max=je(s.max,l.max,r)}function HS(a,s,l,r){mh(a.x,s.x,l.x,r),mh(a.y,s.y,l.y,r)}function BS(a){return a.animationValues&&a.animationValues.opacityExit!==void 0}const _S={duration:.45,ease:[.4,0,.1,1]},gh=a=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(a),hh=gh("applewebkit/")&&!gh("chrome/")?Math.round:Bt;function yh(a){a.min=hh(a.min),a.max=hh(a.max)}function PS(a){yh(a.x),yh(a.y)}function ub(a,s,l){return a==="position"||a==="preserve-aspect"&&!cS(sh(s),sh(l),.2)}function IS(a){var s;return a!==a.root&&((s=a.scroll)==null?void 0:s.wasRoot)}const GS=db({attachResizeListener:(a,s)=>xs(a,"resize",s),measureScroll:()=>{var a,s;return{x:document.documentElement.scrollLeft||((a=document.body)==null?void 0:a.scrollLeft)||0,y:document.documentElement.scrollTop||((s=document.body)==null?void 0:s.scrollTop)||0}},checkIsScrollRoot:()=>!0}),Jc={current:void 0},fb=db({measureScroll:a=>({x:a.scrollLeft,y:a.scrollTop}),defaultParent:()=>{if(!Jc.current){const a=new GS({});a.mount(window),a.setOptions({layoutScroll:!0}),Jc.current=a}return Jc.current},resetTransform:(a,s)=>{a.style.transform=s!==void 0?s:"none"},checkIsScrollRoot:a=>window.getComputedStyle(a).position==="fixed"}),iu=P.createContext({transformPagePoint:a=>a,isStatic:!1,reducedMotion:"never"});function bh(a,s){if(typeof a=="function")return a(s);a!=null&&(a.current=s)}function YS(...a){return s=>{let l=!1;const r=a.map(d=>{const p=bh(d,s);return!l&&typeof p=="function"&&(l=!0),p});if(l)return()=>{for(let d=0;d<r.length;d++){const p=r[d];typeof p=="function"?p():bh(a[d],null)}}}}function XS(...a){return P.useCallback(YS(...a),a)}class FS extends P.Component{getSnapshotBeforeUpdate(s){const l=this.props.childRef.current;if(Zo(l)&&s.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const r=l.offsetParent,d=Zo(r)&&r.offsetWidth||0,p=Zo(r)&&r.offsetHeight||0,f=getComputedStyle(l),g=this.props.sizeRef.current;g.height=parseFloat(f.height),g.width=parseFloat(f.width),g.top=l.offsetTop,g.left=l.offsetLeft,g.right=d-g.width-g.left,g.bottom=p-g.height-g.top}return null}componentDidUpdate(){}render(){return this.props.children}}function QS({children:a,isPresent:s,anchorX:l,anchorY:r,root:d,pop:p}){var w;const f=P.useId(),g=P.useRef(null),y=P.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:m}=P.useContext(iu),b=((w=a.props)==null?void 0:w.ref)??(a==null?void 0:a.ref),v=XS(g,b);return P.useInsertionEffect(()=>{const{width:C,height:D,top:L,left:V,right:H,bottom:_}=y.current;if(s||p===!1||!g.current||!C||!D)return;const B=l==="left"?`left: ${V}`:`right: ${H}`,I=r==="bottom"?`bottom: ${_}`:`top: ${L}`;g.current.dataset.motionPopId=f;const F=document.createElement("style");m&&(F.nonce=m);const se=d??document.head;return se.appendChild(F),F.sheet&&F.sheet.insertRule(`
          [data-motion-pop-id="${f}"] {
            position: absolute !important;
            width: ${C}px !important;
            height: ${D}px !important;
            ${B}px !important;
            ${I}px !important;
          }
        `),()=>{var $;($=g.current)==null||$.removeAttribute("data-motion-pop-id"),se.contains(F)&&se.removeChild(F)}},[s]),N.jsx(FS,{isPresent:s,childRef:g,sizeRef:y,pop:p,children:p===!1?a:P.cloneElement(a,{ref:v})})}const KS=({children:a,initial:s,isPresent:l,onExitComplete:r,custom:d,presenceAffectsLayout:p,mode:f,anchorX:g,anchorY:y,root:m})=>{const b=Dd(ZS),v=P.useId();let w=!0,C=P.useMemo(()=>(w=!1,{id:v,initial:s,isPresent:l,custom:d,onExitComplete:D=>{b.set(D,!0);for(const L of b.values())if(!L)return;r&&r()},register:D=>(b.set(D,!1),()=>b.delete(D))}),[l,b,r]);return p&&w&&(C={...C}),P.useMemo(()=>{b.forEach((D,L)=>b.set(L,!1))},[l]),P.useEffect(()=>{!l&&!b.size&&r&&r()},[l]),a=N.jsx(QS,{pop:f==="popLayout",isPresent:l,anchorX:g,anchorY:y,root:m,children:a}),N.jsx(fr.Provider,{value:C,children:a})};function ZS(){return new Map}function pb(a=!0){const s=P.useContext(fr);if(s===null)return[!0,null];const{isPresent:l,onExitComplete:r,register:d}=s,p=P.useId();P.useEffect(()=>{if(a)return d(p)},[a]);const f=P.useCallback(()=>a&&r&&r(p),[p,r,a]);return!l&&r?[!1,f]:[!0]}const Xo=a=>a.key||"";function vh(a){const s=[];return P.Children.forEach(a,l=>{P.isValidElement(l)&&s.push(l)}),s}const JS=({children:a,custom:s,initial:l=!0,onExitComplete:r,presenceAffectsLayout:d=!0,mode:p="sync",propagate:f=!1,anchorX:g="left",anchorY:y="top",root:m})=>{const[b,v]=pb(f),w=P.useMemo(()=>vh(a),[a]),C=f&&!b?[]:w.map(Xo),D=P.useRef(!0),L=P.useRef(w),V=Dd(()=>new Map),H=P.useRef(new Set),[_,B]=P.useState(w),[I,F]=P.useState(w);Bh(()=>{D.current=!1,L.current=w;for(let W=0;W<I.length;W++){const ae=Xo(I[W]);C.includes(ae)?(V.delete(ae),H.current.delete(ae)):V.get(ae)!==!0&&V.set(ae,!1)}},[I,C.length,C.join("-")]);const se=[];if(w!==_){let W=[...w];for(let ae=0;ae<I.length;ae++){const ee=I[ae],ge=Xo(ee);C.includes(ge)||(W.splice(ae,0,ee),se.push(ee))}return p==="wait"&&se.length&&(W=se),F(vh(W)),B(w),null}const{forceRender:$}=P.useContext(Rd);return N.jsx(N.Fragment,{children:I.map(W=>{const ae=Xo(W),ee=f&&!b?!1:w===I||C.includes(ae),ge=()=>{if(H.current.has(ae))return;if(V.has(ae))H.current.add(ae),V.set(ae,!0);else return;let be=!0;V.forEach(We=>{We||(be=!1)}),be&&($==null||$(),F(L.current),f&&(v==null||v()),r&&r())};return N.jsx(KS,{isPresent:ee,initial:!D.current||l?void 0:!1,custom:s,presenceAffectsLayout:d,mode:p,root:m,onExitComplete:ee?void 0:ge,anchorX:g,anchorY:y,children:W},ae)})})},mb=P.createContext({strict:!1}),xh={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let wh=!1;function WS(){if(wh)return;const a={};for(const s in xh)a[s]={isEnabled:l=>xh[s].some(r=>!!l[r])};Iy(a),wh=!0}function gb(){return WS(),zT()}function $S(a){const s=gb();for(const l in a)s[l]={...s[l],...a[l]};Iy(s)}const e1=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function ur(a){return a.startsWith("while")||a.startsWith("drag")&&a!=="draggable"||a.startsWith("layout")||a.startsWith("onTap")||a.startsWith("onPan")||a.startsWith("onLayout")||e1.has(a)}let hb=a=>!ur(a);function t1(a){typeof a=="function"&&(hb=s=>s.startsWith("on")?!ur(s):a(s))}try{t1(require("@emotion/is-prop-valid").default)}catch{}function i1(a,s,l){const r={};for(const d in a)d==="values"&&typeof a.values=="object"||st(a[d])||(hb(d)||l===!0&&ur(d)||!s&&!ur(d)||a.draggable&&d.startsWith("onDrag"))&&(r[d]=a[d]);return r}const hr=P.createContext({});function a1(a,s){if(gr(a)){const{initial:l,animate:r}=a;return{initial:l===!1||vs(l)?l:void 0,animate:vs(r)?r:void 0}}return a.inherit!==!1?s:{}}function n1(a){const{initial:s,animate:l}=a1(a,P.useContext(hr));return P.useMemo(()=>({initial:s,animate:l}),[Th(s),Th(l)])}function Th(a){return Array.isArray(a)?a.join(" "):a}const au=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function yb(a,s,l){for(const r in s)!st(s[r])&&!Zy(r,l)&&(a[r]=s[r])}function s1({transformTemplate:a},s){return P.useMemo(()=>{const l=au();return eu(l,s,a),Object.assign({},l.vars,l.style)},[s])}function o1(a,s){const l=a.style||{},r={};return yb(r,l,a),Object.assign(r,s1(a,s)),r}function r1(a,s){const l={},r=o1(a,s);return a.drag&&a.dragListener!==!1&&(l.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=a.drag===!0?"none":`pan-${a.drag==="x"?"y":"x"}`),a.tabIndex===void 0&&(a.onTap||a.onTapStart||a.whileTap)&&(l.tabIndex=0),l.style=r,l}const bb=()=>({...au(),attrs:{}});function l1(a,s,l,r){const d=P.useMemo(()=>{const p=bb();return Jy(p,s,$y(r),a.transformTemplate,a.style),{...p.attrs,style:{...p.style}}},[s]);if(a.style){const p={};yb(p,a.style,a),d.style={...p,...d.style}}return d}const c1=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function nu(a){return typeof a!="string"||a.includes("-")?!1:!!(c1.indexOf(a)>-1||/[A-Z]/u.test(a))}function d1(a,s,l,{latestValues:r},d,p=!1,f){const y=(f??nu(a)?l1:r1)(s,r,d,a),m=i1(s,typeof a=="string",p),b=a!==P.Fragment?{...m,...y,ref:l}:{},{children:v}=s,w=P.useMemo(()=>st(v)?v.get():v,[v]);return P.createElement(a,{...b,children:w})}function u1({scrapeMotionValuesFromProps:a,createRenderState:s},l,r,d){return{latestValues:f1(l,r,d,a),renderState:s()}}function f1(a,s,l,r){const d={},p=r(a,{});for(const w in p)d[w]=tr(p[w]);let{initial:f,animate:g}=a;const y=gr(a),m=_y(a);s&&m&&!y&&a.inherit!==!1&&(f===void 0&&(f=s.initial),g===void 0&&(g=s.animate));let b=l?l.initial===!1:!1;b=b||f===!1;const v=b?g:f;if(v&&typeof v!="boolean"&&!mr(v)){const w=Array.isArray(v)?v:[v];for(let C=0;C<w.length;C++){const D=Xd(a,w[C]);if(D){const{transitionEnd:L,transition:V,...H}=D;for(const _ in H){let B=H[_];if(Array.isArray(B)){const I=b?B.length-1:0;B=B[I]}B!==null&&(d[_]=B)}for(const _ in L)d[_]=L[_]}}}return d}const vb=a=>(s,l)=>{const r=P.useContext(hr),d=P.useContext(fr),p=()=>u1(a,s,r,d);return l?p():Dd(p)},p1=vb({scrapeMotionValuesFromProps:tu,createRenderState:au}),m1=vb({scrapeMotionValuesFromProps:eb,createRenderState:bb}),g1=Symbol.for("motionComponentSymbol");function h1(a,s,l){const r=P.useRef(l);P.useInsertionEffect(()=>{r.current=l});const d=P.useRef(null);return P.useCallback(p=>{var g;p&&((g=a.onMount)==null||g.call(a,p));const f=r.current;if(typeof f=="function")if(p){const y=f(p);typeof y=="function"&&(d.current=y)}else d.current?(d.current(),d.current=null):f(p);else f&&(f.current=p);s&&(p?s.mount(p):s.unmount())},[s])}const xb=P.createContext({});function on(a){return a&&typeof a=="object"&&Object.prototype.hasOwnProperty.call(a,"current")}function y1(a,s,l,r,d,p){var B,I;const{visualElement:f}=P.useContext(hr),g=P.useContext(mb),y=P.useContext(fr),m=P.useContext(iu),b=m.reducedMotion,v=m.skipAnimations,w=P.useRef(null),C=P.useRef(!1);r=r||g.renderer,!w.current&&r&&(w.current=r(a,{visualState:s,parent:f,props:l,presenceContext:y,blockInitialAnimation:y?y.initial===!1:!1,reducedMotionConfig:b,skipAnimations:v,isSVG:p}),C.current&&w.current&&(w.current.manuallyAnimateOnMount=!0));const D=w.current,L=P.useContext(xb);D&&!D.projection&&d&&(D.type==="html"||D.type==="svg")&&b1(w.current,l,d,L);const V=P.useRef(!1);P.useInsertionEffect(()=>{D&&V.current&&D.update(l,y)});const H=l[Ey],_=P.useRef(!!H&&typeof window<"u"&&!((B=window.MotionHandoffIsComplete)!=null&&B.call(window,H))&&((I=window.MotionHasOptimisedAnimation)==null?void 0:I.call(window,H)));return Bh(()=>{C.current=!0,D&&(V.current=!0,window.MotionIsMounted=!0,D.updateFeatures(),D.scheduleRenderMicrotask(),_.current&&D.animationState&&D.animationState.animateChanges())}),P.useEffect(()=>{D&&(!_.current&&D.animationState&&D.animationState.animateChanges(),_.current&&(queueMicrotask(()=>{var F;(F=window.MotionHandoffMarkAsComplete)==null||F.call(window,H)}),_.current=!1),D.enteringChildren=void 0)}),D}function b1(a,s,l,r){const{layoutId:d,layout:p,drag:f,dragConstraints:g,layoutScroll:y,layoutRoot:m,layoutAnchor:b,layoutCrossfade:v}=s;a.projection=new l(a.latestValues,s["data-framer-portal-id"]?void 0:wb(a.parent)),a.projection.setOptions({layoutId:d,layout:p,alwaysMeasureLayout:!!f||g&&on(g),visualElement:a,animationType:typeof p=="string"?p:"both",initialPromotionConfig:r,crossfade:v,layoutScroll:y,layoutRoot:m,layoutAnchor:b})}function wb(a){if(a)return a.options.allowProjection!==!1?a.projection:wb(a.parent)}function Wc(a,{forwardMotionProps:s=!1,type:l}={},r,d){r&&$S(r);const p=l?l==="svg":nu(a),f=p?m1:p1;function g(m,b){let v;const w={...P.useContext(iu),...m,layoutId:v1(m)},{isStatic:C}=w,D=n1(m),L=f(m,C);if(!C&&typeof window<"u"){x1();const V=w1(w);v=V.MeasureLayout,D.visualElement=y1(a,L,w,d,V.ProjectionNode,p)}return N.jsxs(hr.Provider,{value:D,children:[v&&D.visualElement?N.jsx(v,{visualElement:D.visualElement,...w}):null,d1(a,m,h1(L,D.visualElement,b),L,C,s,p)]})}g.displayName=`motion.${typeof a=="string"?a:`create(${a.displayName??a.name??""})`}`;const y=P.forwardRef(g);return y[g1]=a,y}function v1({layoutId:a}){const s=P.useContext(Rd).id;return s&&a!==void 0?s+"-"+a:a}function x1(a,s){P.useContext(mb).strict}function w1(a){const s=gb(),{drag:l,layout:r}=s;if(!l&&!r)return{};const d={...l,...r};return{MeasureLayout:l!=null&&l.isEnabled(a)||r!=null&&r.isEnabled(a)?d.MeasureLayout:void 0,ProjectionNode:d.ProjectionNode}}function T1(a,s){if(typeof Proxy>"u")return Wc;const l=new Map,r=(p,f)=>Wc(p,f,a,s),d=(p,f)=>r(p,f);return new Proxy(d,{get:(p,f)=>f==="create"?r:(l.has(f)||l.set(f,Wc(f,void 0,a,s)),l.get(f))})}const S1=(a,s)=>s.isSVG??nu(a)?new WT(s):new XT(s,{allowProjection:a!==P.Fragment});class k1 extends Ki{constructor(s){super(s),s.animationState||(s.animationState=aS(s))}updateAnimationControlsSubscription(){const{animate:s}=this.node.getProps();mr(s)&&(this.unmountControls=s.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:s}=this.node.getProps(),{animate:l}=this.node.prevProps||{};s!==l&&this.updateAnimationControlsSubscription()}unmount(){var s;this.node.animationState.reset(),(s=this.unmountControls)==null||s.call(this)}}let C1=0;class N1 extends Ki{constructor(){super(...arguments),this.id=C1++,this.isExitComplete=!1}update(){var p;if(!this.node.presenceContext)return;const{isPresent:s,onExitComplete:l}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||s===r)return;if(s&&r===!1){if(this.isExitComplete){const{initial:f,custom:g}=this.node.getProps();if(typeof f=="string"){const y=xa(this.node,f,g);if(y){const{transition:m,transitionEnd:b,...v}=y;for(const w in v)(p=this.node.getValue(w))==null||p.jump(v[w])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const d=this.node.animationState.setActive("exit",!s);l&&!s&&d.then(()=>{this.isExitComplete=!0,l(this.id)})}mount(){const{register:s,onExitComplete:l}=this.node.presenceContext||{};l&&l(this.id),s&&(this.unmount=s(this.id))}unmount(){}}const A1={animation:{Feature:k1},exit:{Feature:N1}};function ks(a){return{point:{x:a.pageX,y:a.pageY}}}const E1=a=>s=>Zd(s)&&a(s,ks(s));function gs(a,s,l,r){return xs(a,s,E1(l),r)}const Tb=({current:a})=>a?a.ownerDocument.defaultView:null,Sh=(a,s)=>Math.abs(a-s);function M1(a,s){const l=Sh(a.x,s.x),r=Sh(a.y,s.y);return Math.sqrt(l**2+r**2)}const kh=new Set(["auto","scroll"]);class Sb{constructor(s,l,{transformPagePoint:r,contextWindow:d=window,dragSnapToOrigin:p=!1,distanceThreshold:f=3,element:g}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=C=>{this.handleScroll(C.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Fo(this.lastRawMoveEventInfo,this.transformPagePoint));const C=$c(this.lastMoveEventInfo,this.history),D=this.startEvent!==null,L=M1(C.offset,{x:0,y:0})>=this.distanceThreshold;if(!D&&!L)return;const{point:V}=C,{timestamp:H}=nt;this.history.push({...V,timestamp:H});const{onStart:_,onMove:B}=this.handlers;D||(_&&_(this.lastMoveEvent,C),this.startEvent=this.lastMoveEvent),B&&B(this.lastMoveEvent,C)},this.handlePointerMove=(C,D)=>{this.lastMoveEvent=C,this.lastRawMoveEventInfo=D,this.lastMoveEventInfo=Fo(D,this.transformPagePoint),Me.update(this.updatePoint,!0)},this.handlePointerUp=(C,D)=>{this.end();const{onEnd:L,onSessionEnd:V,resumeAnimation:H}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&H&&H(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const _=$c(C.type==="pointercancel"?this.lastMoveEventInfo:Fo(D,this.transformPagePoint),this.history);this.startEvent&&L&&L(C,_),V&&V(C,_)},!Zd(s))return;this.dragSnapToOrigin=p,this.handlers=l,this.transformPagePoint=r,this.distanceThreshold=f,this.contextWindow=d||window;const y=ks(s),m=Fo(y,this.transformPagePoint),{point:b}=m,{timestamp:v}=nt;this.history=[{...b,timestamp:v}];const{onSessionStart:w}=l;w&&w(s,$c(m,this.history)),this.removeListeners=ws(gs(this.contextWindow,"pointermove",this.handlePointerMove),gs(this.contextWindow,"pointerup",this.handlePointerUp),gs(this.contextWindow,"pointercancel",this.handlePointerUp)),g&&this.startScrollTracking(g)}startScrollTracking(s){let l=s.parentElement;for(;l;){const r=getComputedStyle(l);(kh.has(r.overflowX)||kh.has(r.overflowY))&&this.scrollPositions.set(l,{x:l.scrollLeft,y:l.scrollTop}),l=l.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(s){const l=this.scrollPositions.get(s);if(!l)return;const r=s===window,d=r?{x:window.scrollX,y:window.scrollY}:{x:s.scrollLeft,y:s.scrollTop},p={x:d.x-l.x,y:d.y-l.y};p.x===0&&p.y===0||(r?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=p.x,this.lastMoveEventInfo.point.y+=p.y):this.history.length>0&&(this.history[0].x-=p.x,this.history[0].y-=p.y),this.scrollPositions.set(s,d),Me.update(this.updatePoint,!0))}updateHandlers(s){this.handlers=s}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Qi(this.updatePoint)}}function Fo(a,s){return s?{point:s(a.point)}:a}function Ch(a,s){return{x:a.x-s.x,y:a.y-s.y}}function $c({point:a},s){return{point:a,delta:Ch(a,kb(s)),offset:Ch(a,R1(s)),velocity:D1(s,.1)}}function R1(a){return a[0]}function kb(a){return a[a.length-1]}function D1(a,s){if(a.length<2)return{x:0,y:0};let l=a.length-1,r=null;const d=kb(a);for(;l>=0&&(r=a[l],!(d.timestamp-r.timestamp>Et(s)));)l--;if(!r)return{x:0,y:0};r===a[0]&&a.length>2&&d.timestamp-r.timestamp>Et(s)*2&&(r=a[1]);const p=Ht(d.timestamp-r.timestamp);if(p===0)return{x:0,y:0};const f={x:(d.x-r.x)/p,y:(d.y-r.y)/p};return f.x===1/0&&(f.x=0),f.y===1/0&&(f.y=0),f}function j1(a,{min:s,max:l},r){return s!==void 0&&a<s?a=r?je(s,a,r.min):Math.max(a,s):l!==void 0&&a>l&&(a=r?je(l,a,r.max):Math.min(a,l)),a}function Nh(a,s,l){return{min:s!==void 0?a.min+s:void 0,max:l!==void 0?a.max+l-(a.max-a.min):void 0}}function U1(a,{top:s,left:l,bottom:r,right:d}){return{x:Nh(a.x,l,d),y:Nh(a.y,s,r)}}function Ah(a,s){let l=s.min-a.min,r=s.max-a.max;return s.max-s.min<a.max-a.min&&([l,r]=[r,l]),{min:l,max:r}}function q1(a,s){return{x:Ah(a.x,s.x),y:Ah(a.y,s.y)}}function z1(a,s){let l=.5;const r=dt(a),d=dt(s);return d>r?l=ys(s.min,s.max-r,a.min):r>d&&(l=ys(a.min,a.max-d,s.min)),ei(0,1,l)}function O1(a,s){const l={};return s.min!==void 0&&(l.min=s.min-a.min),s.max!==void 0&&(l.max=s.max-a.min),l}const Nd=.35;function L1(a=Nd){return a===!1?a=0:a===!0&&(a=Nd),{x:Eh(a,"left","right"),y:Eh(a,"top","bottom")}}function Eh(a,s,l){return{min:Mh(a,s),max:Mh(a,l)}}function Mh(a,s){return typeof a=="number"?a:a[s]||0}const V1=new WeakMap;class H1{constructor(s){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Ke(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=s}start(s,{snapToCursor:l=!1,distanceThreshold:r}={}){const{presenceContext:d}=this.visualElement;if(d&&d.isPresent===!1)return;const p=v=>{l&&this.snapToCursor(ks(v).point),this.stopAnimation()},f=(v,w)=>{const{drag:C,dragPropagation:D,onDragStart:L}=this.getProps();if(C&&!D&&(this.openDragLock&&this.openDragLock(),this.openDragLock=uT(C),!this.openDragLock))return;this.latestPointerEvent=v,this.latestPanInfo=w,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Jt(H=>{let _=this.getAxisMotionValue(H).get()||0;if($t.test(_)){const{projection:B}=this.visualElement;if(B&&B.layout){const I=B.layout.layoutBox[H];I&&(_=dt(I)*(parseFloat(_)/100))}}this.originPoint[H]=_}),L&&Me.update(()=>L(v,w),!1,!0),yd(this.visualElement,"transform");const{animationState:V}=this.visualElement;V&&V.setActive("whileDrag",!0)},g=(v,w)=>{this.latestPointerEvent=v,this.latestPanInfo=w;const{dragPropagation:C,dragDirectionLock:D,onDirectionLock:L,onDrag:V}=this.getProps();if(!C&&!this.openDragLock)return;const{offset:H}=w;if(D&&this.currentDirection===null){this.currentDirection=_1(H),this.currentDirection!==null&&L&&L(this.currentDirection);return}this.updateAxis("x",w.point,H),this.updateAxis("y",w.point,H),this.visualElement.render(),V&&Me.update(()=>V(v,w),!1,!0)},y=(v,w)=>{this.latestPointerEvent=v,this.latestPanInfo=w,this.stop(v,w),this.latestPointerEvent=null,this.latestPanInfo=null},m=()=>{const{dragSnapToOrigin:v}=this.getProps();(v||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:b}=this.getProps();this.panSession=new Sb(s,{onSessionStart:p,onStart:f,onMove:g,onSessionEnd:y,resumeAnimation:m},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:b,distanceThreshold:r,contextWindow:Tb(this.visualElement),element:this.visualElement.current})}stop(s,l){const r=s||this.latestPointerEvent,d=l||this.latestPanInfo,p=this.isDragging;if(this.cancel(),!p||!d||!r)return;const{velocity:f}=d;this.startAnimation(f);const{onDragEnd:g}=this.getProps();g&&Me.postRender(()=>g(r,d))}cancel(){this.isDragging=!1;const{projection:s,animationState:l}=this.visualElement;s&&(s.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),l&&l.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(s,l,r){const{drag:d}=this.getProps();if(!r||!Qo(s,d,this.currentDirection))return;const p=this.getAxisMotionValue(s);let f=this.originPoint[s]+r[s];this.constraints&&this.constraints[s]&&(f=j1(f,this.constraints[s],this.elastic[s])),p.set(f)}resolveConstraints(){var p;const{dragConstraints:s,dragElastic:l}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(p=this.visualElement.projection)==null?void 0:p.layout,d=this.constraints;s&&on(s)?this.constraints||(this.constraints=this.resolveRefConstraints()):s&&r?this.constraints=U1(r.layoutBox,s):this.constraints=!1,this.elastic=L1(l),d!==this.constraints&&!on(s)&&r&&this.constraints&&!this.hasMutatedConstraints&&Jt(f=>{this.constraints!==!1&&this.getAxisMotionValue(f)&&(this.constraints[f]=O1(r.layoutBox[f],this.constraints[f]))})}resolveRefConstraints(){const{dragConstraints:s,onMeasureDragConstraints:l}=this.getProps();if(!s||!on(s))return!1;const r=s.current,{projection:d}=this.visualElement;if(!d||!d.layout)return!1;const p=BT(r,d.root,this.visualElement.getTransformPagePoint());let f=q1(d.layout.layoutBox,p);if(l){const g=l(LT(f));this.hasMutatedConstraints=!!g,g&&(f=Yy(g))}return f}startAnimation(s){const{drag:l,dragMomentum:r,dragElastic:d,dragTransition:p,dragSnapToOrigin:f,onDragTransitionEnd:g}=this.getProps(),y=this.constraints||{},m=Jt(b=>{if(!Qo(b,l,this.currentDirection))return;let v=y&&y[b]||{};(f===!0||f===b)&&(v={min:0,max:0});const w=d?200:1e6,C=d?40:1e7,D={type:"inertia",velocity:r?s[b]:0,bounceStiffness:w,bounceDamping:C,timeConstant:750,restDelta:1,restSpeed:10,...p,...v};return this.startAxisValueAnimation(b,D)});return Promise.all(m).then(g)}startAxisValueAnimation(s,l){const r=this.getAxisMotionValue(s);return yd(this.visualElement,s),r.start(Yd(s,r,0,l,this.visualElement,!1))}stopAnimation(){Jt(s=>this.getAxisMotionValue(s).stop())}getAxisMotionValue(s){const l=`_drag${s.toUpperCase()}`,r=this.visualElement.getProps(),d=r[l];return d||this.visualElement.getValue(s,(r.initial?r.initial[s]:void 0)||0)}snapToCursor(s){Jt(l=>{const{drag:r}=this.getProps();if(!Qo(l,r,this.currentDirection))return;const{projection:d}=this.visualElement,p=this.getAxisMotionValue(l);if(d&&d.layout){const{min:f,max:g}=d.layout.layoutBox[l],y=p.get()||0;p.set(s[l]-je(f,g,.5)+y)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:s,dragConstraints:l}=this.getProps(),{projection:r}=this.visualElement;if(!on(l)||!r||!this.constraints)return;this.stopAnimation();const d={x:0,y:0};Jt(f=>{const g=this.getAxisMotionValue(f);if(g&&this.constraints!==!1){const y=g.get();d[f]=z1({min:y,max:y},this.constraints[f])}});const{transformTemplate:p}=this.visualElement.getProps();this.visualElement.current.style.transform=p?p({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.constraints=!1,this.resolveConstraints(),Jt(f=>{if(!Qo(f,s,null))return;const g=this.getAxisMotionValue(f),{min:y,max:m}=this.constraints[f];g.set(je(y,m,d[f]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;V1.set(this.visualElement,this);const s=this.visualElement.current,l=gs(s,"pointerdown",m=>{const{drag:b,dragListener:v=!0}=this.getProps(),w=m.target,C=w!==s&&yT(w);b&&v&&!C&&this.start(m)});let r;const d=()=>{const{dragConstraints:m}=this.getProps();on(m)&&m.current&&(this.constraints=this.resolveRefConstraints(),r||(r=B1(s,m.current,()=>this.scalePositionWithinConstraints())))},{projection:p}=this.visualElement,f=p.addEventListener("measure",d);p&&!p.layout&&(p.root&&p.root.updateScroll(),p.updateLayout()),Me.read(d);const g=xs(window,"resize",()=>this.scalePositionWithinConstraints()),y=p.addEventListener("didUpdate",(({delta:m,hasLayoutChanged:b})=>{this.isDragging&&b&&(Jt(v=>{const w=this.getAxisMotionValue(v);w&&(this.originPoint[v]+=m[v].translate,w.set(w.get()+m[v].translate))}),this.visualElement.render())}));return()=>{g(),l(),f(),y&&y(),r&&r()}}getProps(){const s=this.visualElement.getProps(),{drag:l=!1,dragDirectionLock:r=!1,dragPropagation:d=!1,dragConstraints:p=!1,dragElastic:f=Nd,dragMomentum:g=!0}=s;return{...s,drag:l,dragDirectionLock:r,dragPropagation:d,dragConstraints:p,dragElastic:f,dragMomentum:g}}}function Rh(a){let s=!0;return()=>{if(s){s=!1;return}a()}}function B1(a,s,l){const r=Lg(a,Rh(l)),d=Lg(s,Rh(l));return()=>{r(),d()}}function Qo(a,s,l){return(s===!0||s===a)&&(l===null||l===a)}function _1(a,s=10){let l=null;return Math.abs(a.y)>s?l="y":Math.abs(a.x)>s&&(l="x"),l}class P1 extends Ki{constructor(s){super(s),this.removeGroupControls=Bt,this.removeListeners=Bt,this.controls=new H1(s)}mount(){const{dragControls:s}=this.node.getProps();s&&(this.removeGroupControls=s.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Bt}update(){const{dragControls:s}=this.node.getProps(),{dragControls:l}=this.node.prevProps||{};s!==l&&(this.removeGroupControls(),s&&(this.removeGroupControls=s.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const ed=a=>(s,l)=>{a&&Me.update(()=>a(s,l),!1,!0)};class I1 extends Ki{constructor(){super(...arguments),this.removePointerDownListener=Bt}onPointerDown(s){this.session=new Sb(s,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Tb(this.node)})}createPanHandlers(){const{onPanSessionStart:s,onPanStart:l,onPan:r,onPanEnd:d}=this.node.getProps();return{onSessionStart:ed(s),onStart:ed(l),onMove:ed(r),onEnd:(p,f)=>{delete this.session,d&&Me.postRender(()=>d(p,f))}}}mount(){this.removePointerDownListener=gs(this.node.current,"pointerdown",s=>this.onPointerDown(s))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let td=!1;class G1 extends P.Component{componentDidMount(){const{visualElement:s,layoutGroup:l,switchLayoutGroup:r,layoutId:d}=this.props,{projection:p}=s;p&&(l.group&&l.group.add(p),r&&r.register&&d&&r.register(p),td&&p.root.didUpdate(),p.addEventListener("animationComplete",()=>{this.safeToRemove()}),p.setOptions({...p.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),ir.hasEverUpdated=!0}getSnapshotBeforeUpdate(s){const{layoutDependency:l,visualElement:r,drag:d,isPresent:p}=this.props,{projection:f}=r;return f&&(f.isPresent=p,s.layoutDependency!==l&&f.setOptions({...f.options,layoutDependency:l}),td=!0,d||s.layoutDependency!==l||l===void 0||s.isPresent!==p?f.willUpdate():this.safeToRemove(),s.isPresent!==p&&(p?f.promote():f.relegate()||Me.postRender(()=>{const g=f.getStack();(!g||!g.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:s,layoutAnchor:l}=this.props,{projection:r}=s;r&&(r.options.layoutAnchor=l,r.root.didUpdate(),Kd.postRender(()=>{!r.currentAnimation&&r.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:s,layoutGroup:l,switchLayoutGroup:r}=this.props,{projection:d}=s;td=!0,d&&(d.scheduleCheckAfterUnmount(),l&&l.group&&l.group.remove(d),r&&r.deregister&&r.deregister(d))}safeToRemove(){const{safeToRemove:s}=this.props;s&&s()}render(){return null}}function Cb(a){const[s,l]=pb(),r=P.useContext(Rd);return N.jsx(G1,{...a,layoutGroup:r,switchLayoutGroup:P.useContext(xb),isPresent:s,safeToRemove:l})}const Y1={pan:{Feature:I1},drag:{Feature:P1,ProjectionNode:fb,MeasureLayout:Cb}};function Dh(a,s,l){const{props:r}=a;a.animationState&&r.whileHover&&a.animationState.setActive("whileHover",l==="Start");const d="onHover"+l,p=r[d];p&&Me.postRender(()=>p(s,ks(s)))}class X1 extends Ki{mount(){const{current:s}=this.node;s&&(this.unmount=pT(s,(l,r)=>(Dh(this.node,r,"Start"),d=>Dh(this.node,d,"End"))))}unmount(){}}class F1 extends Ki{constructor(){super(...arguments),this.isActive=!1}onFocus(){let s=!1;try{s=this.node.current.matches(":focus-visible")}catch{s=!0}!s||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=ws(xs(this.node.current,"focus",()=>this.onFocus()),xs(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function jh(a,s,l){const{props:r}=a;if(a.current instanceof HTMLButtonElement&&a.current.disabled)return;a.animationState&&r.whileTap&&a.animationState.setActive("whileTap",l==="Start");const d="onTap"+(l==="End"?"":l),p=r[d];p&&Me.postRender(()=>p(s,ks(s)))}class Q1 extends Ki{mount(){const{current:s}=this.node;if(!s)return;const{globalTapTarget:l,propagate:r}=this.node.props;this.unmount=vT(s,(d,p)=>(jh(this.node,p,"Start"),(f,{success:g})=>jh(this.node,f,g?"End":"Cancel")),{useGlobalTarget:l,stopPropagation:(r==null?void 0:r.tap)===!1})}unmount(){}}const Ad=new WeakMap,id=new WeakMap,K1=a=>{const s=Ad.get(a.target);s&&s(a)},Z1=a=>{a.forEach(K1)};function J1({root:a,...s}){const l=a||document;id.has(l)||id.set(l,{});const r=id.get(l),d=JSON.stringify(s);return r[d]||(r[d]=new IntersectionObserver(Z1,{root:a,...s})),r[d]}function W1(a,s,l){const r=J1(s);return Ad.set(a,l),r.observe(a),()=>{Ad.delete(a),r.unobserve(a)}}const $1={some:0,all:1};class ek extends Ki{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var y;(y=this.stopObserver)==null||y.call(this);const{viewport:s={}}=this.node.getProps(),{root:l,margin:r,amount:d="some",once:p}=s,f={root:l?l.current:void 0,rootMargin:r,threshold:typeof d=="number"?d:$1[d]},g=m=>{const{isIntersecting:b}=m;if(this.isInView===b||(this.isInView=b,p&&!b&&this.hasEnteredView))return;b&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",b);const{onViewportEnter:v,onViewportLeave:w}=this.node.getProps(),C=b?v:w;C&&C(m)};this.stopObserver=W1(this.node.current,f,g)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:s,prevProps:l}=this.node;["amount","margin","root"].some(tk(s,l))&&this.startObserver()}unmount(){var s;(s=this.stopObserver)==null||s.call(this),this.hasEnteredView=!1,this.isInView=!1}}function tk({viewport:a={}},{viewport:s={}}={}){return l=>a[l]!==s[l]}const ik={inView:{Feature:ek},tap:{Feature:Q1},focus:{Feature:F1},hover:{Feature:X1}},ak={layout:{ProjectionNode:fb,MeasureLayout:Cb}},nk={...A1,...ik,...Y1,...ak},hs=T1(nk,S1);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sk=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ok=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(s,l,r)=>r?r.toUpperCase():l.toLowerCase()),Uh=a=>{const s=ok(a);return s.charAt(0).toUpperCase()+s.slice(1)},Nb=(...a)=>a.filter((s,l,r)=>!!s&&s.trim()!==""&&r.indexOf(s)===l).join(" ").trim(),rk=a=>{for(const s in a)if(s.startsWith("aria-")||s==="role"||s==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lk={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ck=P.forwardRef(({color:a="currentColor",size:s=24,strokeWidth:l=2,absoluteStrokeWidth:r,className:d="",children:p,iconNode:f,...g},y)=>P.createElement("svg",{ref:y,...lk,width:s,height:s,stroke:a,strokeWidth:r?Number(l)*24/Number(s):l,className:Nb("lucide",d),...!p&&!rk(g)&&{"aria-hidden":"true"},...g},[...f.map(([m,b])=>P.createElement(m,b)),...Array.isArray(p)?p:[p]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fe=(a,s)=>{const l=P.forwardRef(({className:r,...d},p)=>P.createElement(ck,{ref:p,iconNode:s,className:Nb(`lucide-${sk(Uh(a))}`,`lucide-${a}`,r),...d}));return l.displayName=Uh(a),l};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dk=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],uk=Fe("activity",dk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fk=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],pk=Fe("arrow-up-right",fk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mk=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],qh=Fe("check",mk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gk=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]],hk=Fe("cloud",gk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yk=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],bk=Fe("code-xml",yk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vk=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],zh=Fe("copy",vk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xk=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],Oh=Fe("cpu",xk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wk=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Tk=Fe("database",wk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sk=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],kk=Fe("funnel",Sk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ck=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Nk=Fe("globe",Ck);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ak=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],Ek=Fe("grid-3x3",Ak);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mk=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Rk=Fe("layers",Mk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dk=[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]],jk=Fe("list",Dk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uk=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]],Lh=Fe("palette",Uk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qk=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 21V9",key:"1oto5p"}]],Vh=Fe("panels-top-left",qk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zk=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Hh=Fe("search",zk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ok=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Lk=Fe("shield",Ok);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vk=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],Hk=Fe("smartphone",Vk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bk=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],Ed=Fe("terminal",Bk);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _k=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],ad=Fe("zap",_k),Pk=[{id:"glass-card",title:"Glassmorphism Card Effect",description:"A modern frosted glass effect with backdrop blur and subtle borders.",promptText:"Create a glassmorphism card component with a 10px backdrop blur, semi-transparent white background (0.1 opacity), and a thin 1px border with 0.2 opacity white. Include a soft drop shadow.",code:`.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 2rem;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}`,category:"ui-ux",tags:["css","glassmorphism","modern"],difficulty:"intermediate"},{id:"typewriter-effect",title:"Running Letter (Typewriter)",description:"An animated text effect that mimics typing.",promptText:"Implement a typewriter animation for a heading. The text should appear character by character, then pause, then delete itself and repeat with a different string.",code:`@keyframes typing {
  from { width: 0 }
  to { width: 100% }
}

@keyframes blink {
  50% { border-color: transparent }
}

.typewriter h1 {
  overflow: hidden;
  border-right: .15em solid orange;
  white-space: nowrap;
  margin: 0 auto;
  letter-spacing: .15em;
  animation: 
    typing 3.5s steps(40, end),
    blink .75s step-end infinite;
}`,category:"ui-ux",tags:["animation","typography","css"],difficulty:"beginner"},{id:"dark-mode-toggle",title:"Smooth Theme Switcher",description:"A day/night toggle with sliding animation.",promptText:"Create a dark/light mode toggle switch using CSS variables. The transition between themes should be smooth (0.3s) and the toggle itself should have a sun/moon icon sliding effect.",code:`/* CSS Variables */
:root {
  --bg: #ffffff;
  --text: #000000;
}

[data-theme='dark'] {
  --bg: #0a0a0a;
  --text: #f5f5f5;
}

body {
  background-color: var(--bg);
  color: var(--text);
  transition: background-color 0.3s ease, color 0.3s ease;
}

/* Toggle Switch */
.theme-switch {
  position: relative;
  width: 60px;
  height: 30px;
  background: #ccc;
  border-radius: 15px;
  cursor: pointer;
}

.theme-switch::after {
  content: '';
  position: absolute;
  width: 26px;
  height: 26px;
  background: white;
  border-radius: 50%;
  top: 2px;
  left: 2px;
  transition: transform 0.3s ease;
}

[data-theme='dark'] .theme-switch::after {
  transform: translateX(30px);
}`,category:"ui-ux",tags:["theme","dark-mode","ux"],difficulty:"intermediate"},{id:"magnetic-button",title:"Magnetic Hover Button",description:"A button that follows the cursor slightly when hovered.",promptText:"Create a magnetic button effect using Framer Motion. When the mouse enters a 50px radius of the button, the button should gently move towards the cursor position.",code:`import { motion, useMotionValue, useSpring } from "framer-motion";

const MagneticButton = ({ children }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set(clientX - centerX);
    y.set(clientY - centerY);
  };

  return (
    <motion.button
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ x: springX, y: springY }}
      className="px-6 py-3 bg-accent rounded-full"
    >
      {children}
    </motion.button>
  );
};`,category:"ui-ux",tags:["animation","framer-motion","interaction"],difficulty:"advanced"},{id:"bento-grid",title:"Modern Bento Grid Layout",description:"A responsive grid layout inspired by Apple and modern SaaS designs.",promptText:"Design a responsive bento grid layout using CSS Grid. The layout should feature cards of varying sizes (span 2 columns, span 2 rows) that rearrange gracefully on mobile devices.",code:`.bento-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 200px;
  gap: 1rem;
}

.card-large {
  grid-column: span 2;
  grid-row: span 2;
}

.card-wide {
  grid-column: span 2;
}

@media (max-width: 768px) {
  .bento-grid {
    grid-template-columns: 1fr;
    grid-auto-rows: auto;
  }
  .card-large, .card-wide {
    grid-column: span 1;
    grid-row: span 1;
  }
}`,category:"ui-ux",tags:["layout","grid","responsive"],difficulty:"intermediate"},{id:"liquid-button",title:"Liquid Fill Button",description:"A button that fills with a liquid-like wave animation on hover.",promptText:"Create a button with a liquid fill effect. On hover, a wave-like background should rise from the bottom to fill the entire button area.",code:`.liquid-btn {
  position: relative;
  padding: 15px 30px;
  color: #fff;
  background: #222;
  overflow: hidden;
}

.liquid-btn .wave {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 100%;
  background: #6366f1;
  transition: top 0.5s ease;
  z-index: -1;
}

.liquid-btn:hover .wave {
  top: 0;
}`,category:"ui-ux",tags:["animation","button","css"],difficulty:"intermediate"},{id:"parallax-scroll",title:"Simple Parallax Hero",description:"A hero section where the background moves slower than the foreground.",promptText:"Implement a simple parallax scrolling effect for a hero section. As the user scrolls, the background image should move at a different speed than the text content.",code:`.hero-parallax {
  height: 100vh;
  background-attachment: fixed;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  background-image: url('hero.jpg');
  display: flex;
  align-items: center;
  justify-content: center;
}`,category:"ui-ux",tags:["parallax","scroll","hero"],difficulty:"beginner"},{id:"neumorphic-input",title:"Neumorphic Input Field",description:"A soft UI input field with inner shadows.",promptText:"Design a neumorphic input field. It should appear recessed into the background using inner shadows and have a subtle glow when focused.",code:`.neu-input {
  background: #e0e0e0;
  border-radius: 10px;
  box-shadow: inset 5px 5px 10px #bebebe, 
              inset -5px -5px 10px #ffffff;
  border: none;
  padding: 15px;
  outline: none;
}

.neu-input:focus {
  box-shadow: inset 2px 2px 5px #bebebe, 
              inset -2px -2px 5px #ffffff,
              0 0 10px rgba(99, 102, 241, 0.5);
}`,category:"ui-ux",tags:["neumorphism","ui","input"],difficulty:"intermediate"},{id:"skeleton-loader",title:"Shimmer Skeleton Loader",description:"A placeholder loading state with a shimmering animation.",promptText:"Create a skeleton loader for a profile card. Use a linear gradient animation to create a shimmering effect that moves from left to right across the placeholder elements.",code:`@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.skeleton {
  background: linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}`,category:"ui-ux",tags:["loading","ux","animation"],difficulty:"beginner"},{id:"gradient-border",title:"Animated Gradient Border",description:"A card with a border that cycles through a gradient of colors.",promptText:"Implement an animated gradient border for a card. The border should look like a rotating rainbow or a flowing neon light around the edges of the component.",code:`.gradient-border {
  position: relative;
  background: #1a1a1a;
  border-radius: 10px;
}

.gradient-border::before {
  content: "";
  position: absolute;
  top: -2px; left: -2px; right: -2px; bottom: -2px;
  background: linear-gradient(45deg, #ff0000, #ff7300, #fffb00, #48ff00, #00ffd5, #002bff, #7a00ff, #ff00c8, #ff0000);
  background-size: 400%;
  z-index: -1;
  filter: blur(5px);
  animation: glowing 20s linear infinite;
  border-radius: 12px;
}

@keyframes glowing {
  0% { background-position: 0 0; }
  50% { background-position: 400% 0; }
  100% { background-position: 0 0; }
}`,category:"ui-ux",tags:["css","border","animation"],difficulty:"intermediate"},{id:"jwt-auth",title:"JWT Authentication Flow",description:"Secure user login with JSON Web Tokens.",promptText:'Write a Node.js/Express middleware for JWT authentication. It should verify the "Authorization" header, handle expired tokens, and attach the decoded user payload to the request object.',code:`const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(403).json({ error: 'Token expired' });
      }
      return res.sendStatus(403);
    }
    req.user = user;
    next();
  });
};`,category:"backend",tags:["security","auth","node.js"],difficulty:"intermediate"},{id:"rate-limiting",title:"API Rate Limiting",description:"Prevent brute force and DDoS attacks.",promptText:"Implement a rate limiting middleware in Express that limits each IP to 100 requests per 15 minutes. Return a 429 status code when the limit is exceeded.",code:`const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    status: 429,
    error: 'Too many requests, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', apiLimiter);`,category:"backend",tags:["security","performance","middleware"],difficulty:"beginner"},{id:"db-transaction",title:"SQL Database Transaction",description:"Ensure data integrity with ACID transactions.",promptText:"Write a function using Prisma that performs a bank transfer between two accounts. The operation must be atomic—either both accounts are updated or none are.",code:`const transferFunds = async (fromId, toId, amount) => {
  return await prisma.$transaction(async (tx) => {
    const sender = await tx.account.update({
      where: { id: fromId },
      data: { balance: { decrement: amount } },
    });

    if (sender.balance < 0) {
      throw new Error('Insufficient funds');
    }

    await tx.account.update({
      where: { id: toId },
      data: { balance: { increment: amount } },
    });
  });
};`,category:"backend",tags:["database","sql","integrity"],difficulty:"advanced"},{id:"error-handling",title:"Global Error Handler",description:"Centralized error management for Express.",promptText:"Create a global error handling middleware for an Express app. It should log the error stack in development but hide it in production, and return a consistent JSON error response.",code:`const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};`,category:"backend",tags:["middleware","best-practices","node.js"],difficulty:"beginner"},{id:"file-upload-s3",title:"S3 File Upload Utility",description:"Stream files directly to AWS S3 bucket.",promptText:"Write a utility function using AWS SDK v3 to upload a file buffer to an S3 bucket. Include parameters for bucket name, file key, and content type.",code:`import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const s3Client = new S3Client({ region: "us-east-1" });

export const uploadToS3 = async (bucket, key, body, contentType) => {
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: body,
    ContentType: contentType,
  });
  return await s3Client.send(command);
};`,category:"backend",tags:["cloud","aws","storage"],difficulty:"intermediate"},{id:"redis-caching",title:"Redis Caching Middleware",description:"Cache API responses to reduce database load.",promptText:"Implement a caching middleware for Express using Redis. It should check if a key exists for the current URL; if yes, return cached data; if no, proceed and cache the result.",code:`const redis = require('redis');
const client = redis.createClient();

const cacheMiddleware = async (req, res, next) => {
  const key = req.originalUrl;
  const cachedData = await client.get(key);
  
  if (cachedData) {
    return res.json(JSON.parse(cachedData));
  }
  
  res.sendResponse = res.json;
  res.json = (body) => {
    client.setEx(key, 3600, JSON.stringify(body));
    res.sendResponse(body);
  };
  next();
};`,category:"backend",tags:["performance","redis","caching"],difficulty:"advanced"},{id:"webhook-verification",title:"Stripe Webhook Verification",description:"Securely handle incoming webhooks from Stripe.",promptText:'Write an Express route handler that verifies a Stripe webhook signature. Use the raw request body and the "stripe-signature" header to ensure the request is authentic.',code:`const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

app.post('/webhook', express.raw({type: 'application/json'}), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(\`Webhook Error: \${err.message}\`);
  }

  // Handle the event
  res.json({received: true});
});`,category:"backend",tags:["security","stripe","webhooks"],difficulty:"intermediate"},{id:"pagination-logic",title:"Reusable Pagination Logic",description:"Calculate skip and take values for database queries.",promptText:'Create a utility function that takes page and limit parameters and returns an object with "skip", "take", and "totalPages" metadata based on a total count.',code:`const getPagination = (page, limit, totalItems) => {
  const take = limit ? +limit : 10;
  const skip = page ? (page - 1) * take : 0;
  const totalPages = Math.ceil(totalItems / take);
  
  return { skip, take, totalPages };
};`,category:"backend",tags:["utility","database","logic"],difficulty:"beginner"},{id:"cors-config",title:"Strict CORS Configuration",description:"Configure Cross-Origin Resource Sharing for security.",promptText:"Set up the CORS middleware in Express to only allow requests from a specific whitelist of domains and allow only GET, POST, and PUT methods.",code:`const cors = require('cors');

const whitelist = ['https://myapp.com', 'https://admin.myapp.com'];
const corsOptions = {
  origin: (origin, callback) => {
    if (whitelist.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT'],
};

app.use(cors(corsOptions));`,category:"backend",tags:["security","web","middleware"],difficulty:"intermediate"},{id:"zod-validation",title:"Request Validation with Zod",description:"Schema-based validation for incoming request bodies.",promptText:"Use Zod to define a schema for a user registration request (email, password, age). Create a middleware that validates the request body against this schema.",code:`import { z } from 'zod';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  age: z.number().min(18).optional(),
});

const validateRegister = (req, res, next) => {
  const result = registerSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json(result.error.format());
  }
  req.validatedData = result.data;
  next();
};`,category:"backend",tags:["validation","security","zod"],difficulty:"intermediate"},{id:"floating-nav",title:"Floating Glass Navigation",description:"A pill-shaped navigation bar that floats at the bottom of the screen.",promptText:"Design a floating navigation bar with a glassmorphism effect. It should be fixed at the bottom center of the viewport, have a pill shape, and icons that scale up slightly on hover.",code:`.floating-nav {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 9999px;
  padding: 0.75rem 1.5rem;
  display: flex;
  gap: 2rem;
}`,category:"ui-ux",tags:["navigation","glassmorphism","layout"],difficulty:"intermediate"},{id:"image-reveal",title:"Image Reveal on Scroll",description:"Images that fade and slide in as they enter the viewport.",promptText:"Implement an image reveal effect using Intersection Observer. When an image enters the viewport, it should fade from 0 to 1 opacity and slide up by 20px over 0.6 seconds.",code:`const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-active');
    }
  });
});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* CSS */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.6s ease-out;
}
.reveal-active {
  opacity: 1;
  transform: translateY(0);
}`,category:"ui-ux",tags:["animation","scroll","ux"],difficulty:"intermediate"},{id:"custom-cursor",title:"Interactive Custom Cursor",description:"A cursor that changes shape or size when hovering over links.",promptText:'Create a custom cursor using React and Framer Motion. The cursor should be a small circle that follows the mouse and expands/blurs when hovering over elements with a "data-hover" attribute.',code:`const Cursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  useEffect(() => {
    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", moveMouse);
    return () => window.removeEventListener("mousemove", moveMouse);
  }, []);

  return (
    <motion.div 
      style={{ x: mouseX, y: mouseY }}
      className="fixed top-0 left-0 w-4 h-4 bg-accent rounded-full pointer-events-none z-50"
    />
  );
};`,category:"ui-ux",tags:["interaction","framer-motion","ux"],difficulty:"advanced"},{id:"infinite-marquee",title:"Infinite Logo Marquee",description:"A continuous horizontal scroll of logos or text.",promptText:"Implement an infinite horizontal marquee using CSS animations. The logos should scroll smoothly from right to left and loop seamlessly without any visible jumps.",code:`@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.marquee-container {
  display: flex;
  overflow: hidden;
  white-space: nowrap;
}

.marquee-content {
  display: flex;
  animation: marquee 20s linear infinite;
}

.marquee-content:hover {
  animation-play-state: paused;
}`,category:"ui-ux",tags:["animation","css","layout"],difficulty:"beginner"},{id:"expandable-search",title:"Expandable Search Bar",description:"A search icon that expands into a full input field on click.",promptText:"Create an expandable search bar. Initially, only a search icon is visible. When clicked, it should smoothly expand to show a text input field with a focus effect.",code:`.search-box {
  width: 40px;
  height: 40px;
  transition: width 0.4s ease;
  overflow: hidden;
  border: 1px solid #333;
  border-radius: 20px;
}

.search-box.expanded {
  width: 250px;
}

.search-box input {
  width: 100%;
  border: none;
  background: transparent;
  padding: 10px 40px 10px 15px;
}`,category:"ui-ux",tags:["interaction","search","ux"],difficulty:"beginner"},{id:"pino-logging",title:"Structured Logging with Pino",description:"High-performance structured logging for production.",promptText:"Set up Pino logger in a Node.js application. Configure it to output JSON logs in production and pretty-printed logs in development. Include a request ID in every log.",code:`const pino = require('pino');
const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: process.env.NODE_ENV === 'development' ? {
    target: 'pino-pretty'
  } : undefined
});

// Middleware to add request ID
app.use((req, res, next) => {
  req.log = logger.child({ reqId: uuid() });
  next();
});`,category:"backend",tags:["logging","performance","node.js"],difficulty:"intermediate"},{id:"bullmq-queues",title:"Background Jobs with BullMQ",description:"Handle heavy tasks asynchronously using Redis-backed queues.",promptText:'Implement a background job queue using BullMQ. Create a producer that adds an "email-send" job to the queue and a worker that processes the job and logs the result.',code:`import { Queue, Worker } from 'bullmq';

const emailQueue = new Queue('emails');

// Producer
await emailQueue.add('send-welcome', { email: 'user@example.com' });

// Worker
const worker = new Worker('emails', async job => {
  console.log(\`Sending email to \${job.data.email}\`);
  // Logic to send email
});`,category:"backend",tags:["queues","redis","async"],difficulty:"advanced"},{id:"graphql-schema",title:"Basic GraphQL Schema",description:"Define types and resolvers for a simple API.",promptText:'Create a GraphQL schema for a "Book" entity with fields for id, title, and author. Write a simple resolver for a "books" query that returns a hardcoded list of books.',code:`const typeDefs = \`
  type Book {
    id: ID!
    title: String!
    author: String!
  }

  type Query {
    books: [Book]
  }
\`;

const resolvers = {
  Query: {
    books: () => [{ id: '1', title: 'The Hobbit', author: 'J.R.R. Tolkien' }],
  },
};`,category:"backend",tags:["graphql","api","schema"],difficulty:"intermediate"},{id:"health-check",title:"Advanced Health Check API",description:"Monitor system health including database and cache status.",promptText:'Implement a "/health" endpoint that checks the status of the database connection and Redis connection. Return a 200 status if all are healthy, and a 503 if any dependency is down.',code:`app.get('/health', async (req, res) => {
  const dbStatus = await checkDb();
  const redisStatus = await checkRedis();
  
  const status = dbStatus && redisStatus ? 200 : 503;
  
  res.status(status).json({
    status: status === 200 ? 'UP' : 'DOWN',
    checks: { database: dbStatus, redis: redisStatus }
  });
});`,category:"backend",tags:["monitoring","devops","api"],difficulty:"intermediate"},{id:"password-hashing",title:"Secure Password Hashing",description:"Use bcrypt to hash and verify user passwords.",promptText:'Write two functions: "hashPassword" which takes a plain text password and returns a hash, and "comparePassword" which takes a plain text password and a hash and returns a boolean.',code:`const bcrypt = require('bcrypt');

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};`,category:"backend",tags:["security","auth","cryptography"],difficulty:"beginner"},{id:"accordion-component",title:"Animated Accordion",description:"A collapsible content section with smooth height transitions.",promptText:"Create a reusable Accordion component in React. It should support multiple items, smooth height animations using Framer Motion, and only allow one item to be open at a time.",code:`import { motion, AnimatePresence } from "framer-motion";

const AccordionItem = ({ title, children, isOpen, onClick }) => (
  <div className="border-b border-border">
    <button onClick={onClick} className="w-full py-4 text-left font-bold">
      {title}
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <div className="pb-4 text-text-secondary">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);`,category:"ui-ux",tags:["component","animation","react"],difficulty:"intermediate"},{id:"tooltip-system",title:"Smart Tooltip System",description:"A floating label that appears on hover with auto-positioning.",promptText:"Implement a Tooltip component using Radix UI or Floating UI. It should automatically position itself (top, bottom, left, right) based on available space and have a subtle fade-in animation.",code:`import * as Tooltip from '@radix-ui/react-tooltip';

const CustomTooltip = ({ children, content }) => (
  <Tooltip.Provider>
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content className="bg-card p-2 rounded border border-border shadow-lg">
          {content}
          <Tooltip.Arrow className="fill-border" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  </Tooltip.Provider>
);`,category:"ui-ux",tags:["component","ux","radix-ui"],difficulty:"intermediate"},{id:"progress-stepper",title:"Multi-step Progress Stepper",description:"A visual indicator for multi-step processes.",promptText:"Design a horizontal progress stepper. It should show completed steps with a checkmark, the current step with a glow, and future steps as dimmed circles. Connect them with a line.",code:`.stepper {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.step-circle {
  width: 30px; height: 30px;
  border-radius: 50%;
  background: #333;
  display: flex;
  align-items: center;
  justify-content: center;
}

.step-circle.active {
  background: #6366f1;
  box-shadow: 0 0 15px rgba(99, 102, 241, 0.5);
}

.step-line {
  flex: 1;
  height: 2px;
  background: #333;
}`,category:"ui-ux",tags:["ui","navigation","layout"],difficulty:"beginner"},{id:"toast-notifications",title:"Animated Toast System",description:"Non-intrusive alerts that slide in from the corner.",promptText:"Create a toast notification system using Sonner or React Hot Toast. It should support different types (success, error, loading) and allow manual dismissal.",code:`import { toast } from 'sonner';

const notify = () => toast.success('Action completed!', {
  description: 'Your changes have been saved successfully.',
  action: {
    label: 'Undo',
    onClick: () => console.log('Undo'),
  },
});`,category:"ui-ux",tags:["ux","notifications","react"],difficulty:"beginner"},{id:"command-palette",title:"Command Palette (CMD+K)",description:"A searchable overlay for quick actions and navigation.",promptText:"Implement a command palette using CMDK or a similar library. It should open with a keyboard shortcut, allow searching through a list of actions, and support keyboard navigation.",code:`import { Command } from 'cmdk';

const CommandMenu = () => {
  return (
    <Command.Dialog open={open} onOpenChange={setOpen}>
      <Command.Input placeholder="Type a command..." />
      <Command.List>
        <Command.Empty>No results found.</Command.Empty>
        <Command.Group heading="Actions">
          <Command.Item>New Project</Command.Item>
          <Command.Item>Settings</Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
};`,category:"ui-ux",tags:["ux","interaction","advanced"],difficulty:"advanced"},{id:"data-table-sort",title:"Sortable Data Table",description:"A table with columns that can be sorted by clicking headers.",promptText:"Create a data table where clicking on column headers sorts the data in ascending or descending order. Include visual indicators (up/down arrows) for the current sort state.",code:`const [sort, setSort] = useState({ key: 'name', dir: 'asc' });

const sortedData = [...data].sort((a, b) => {
  if (a[sort.key] < b[sort.key]) return sort.dir === 'asc' ? -1 : 1;
  if (a[sort.key] > b[sort.key]) return sort.dir === 'asc' ? 1 : -1;
  return 0;
});`,category:"ui-ux",tags:["data","table","ux"],difficulty:"intermediate"},{id:"file-dropzone",title:"Drag & Drop File Upload",description:"An interactive area for uploading files via drag and drop.",promptText:"Build a file dropzone component. It should change its border color when a file is dragged over it, show a preview of selected images, and handle multiple file selections.",code:`const onDrop = useCallback(acceptedFiles => {
  // Handle files
}, []);

const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

return (
  <div {...getRootProps()} className={\`dropzone \${isDragActive ? 'active' : ''}\`}>
    <input {...getInputProps()} />
    <p>Drag 'n' drop some files here, or click to select files</p>
  </div>
);`,category:"ui-ux",tags:["interaction","file","ux"],difficulty:"intermediate"},{id:"helmet-security",title:"Helmet Security Headers",description:"Secure Express apps by setting various HTTP headers.",promptText:'Configure the Helmet middleware in an Express application to enhance security. Enable Content Security Policy (CSP) and hide the "X-Powered-By" header.',code:`const helmet = require('helmet');

app.use(helmet());

// Custom CSP
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "trusted-scripts.com"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  })
);`,category:"backend",tags:["security","middleware","node.js"],difficulty:"intermediate"},{id:"socket-io-setup",title:"Real-time WebSockets",description:"Enable bi-directional communication between client and server.",promptText:'Set up Socket.io with Express. Create a basic "chat" event where the server broadcasts incoming messages to all connected clients except the sender.',code:`const io = require('socket.io')(server);

io.on('connection', (socket) => {
  console.log('a user connected');
  
  socket.on('chat message', (msg) => {
    socket.broadcast.emit('chat message', msg);
  });
});`,category:"backend",tags:["real-time","websockets","node.js"],difficulty:"intermediate"},{id:"soft-delete-prisma",title:"Soft Delete with Prisma",description:"Mark records as deleted without removing them from the database.",promptText:'Implement a soft delete pattern using Prisma. Add a "deletedAt" field to your model and create a middleware that automatically filters out deleted records from "find" queries.',code:`prisma.$use(async (params, next) => {
  if (params.model === 'User') {
    if (params.action === 'findUnique' || params.action === 'findFirst') {
      params.action = 'findFirst';
      params.args.where['deletedAt'] = null;
    }
    if (params.action === 'findMany') {
      if (params.args.where) {
        if (params.args.where.deletedAt === undefined) {
          params.args.where['deletedAt'] = null;
        }
      } else {
        params.args['where'] = { deletedAt: null };
      }
    }
  }
  return next(params);
});`,category:"backend",tags:["database","prisma","patterns"],difficulty:"advanced"},{id:"image-optimization-sharp",title:"Image Processing with Sharp",description:"Resize and compress images on the fly.",promptText:"Write a function using Sharp that takes an image buffer, resizes it to 800x600, converts it to WebP format, and returns the processed buffer.",code:`const sharp = require('sharp');

const processImage = async (buffer) => {
  return await sharp(buffer)
    .resize(800, 600, { fit: 'cover' })
    .webp({ quality: 80 })
    .toBuffer();
};`,category:"backend",tags:["images","performance","node.js"],difficulty:"intermediate"},{id:"api-versioning",title:"API Versioning Strategy",description:"Manage multiple versions of an API concurrently.",promptText:'Implement URL-based API versioning in Express. Create separate router files for v1 and v2, and mount them under "/api/v1" and "/api/v2" respectively.',code:`const v1Router = require('./routes/v1');
const v2Router = require('./routes/v2');

app.use('/api/v1', v1Router);
app.use('/api/v2', v2Router);`,category:"backend",tags:["api","architecture","best-practices"],difficulty:"beginner"},{id:"cron-jobs-node",title:"Scheduled Tasks (Cron)",description:"Run code at specific intervals or times.",promptText:'Use "node-cron" to schedule a task that runs every day at midnight. The task should clear a "temp" directory in the file system.',code:`const cron = require('node-cron');
const fs = require('fs');

cron.schedule('0 0 * * *', () => {
  console.log('Running daily cleanup...');
  fs.rmSync('./temp', { recursive: true, force: true });
  fs.mkdirSync('./temp');
});`,category:"backend",tags:["automation","node.js","utility"],difficulty:"beginner"},{id:"data-seeding-script",title:"Database Seeding Script",description:"Populate your database with initial or mock data.",promptText:"Write a script that uses Faker.js to generate 50 mock users and inserts them into a database using an ORM like Prisma or Sequelize.",code:`const { faker } = require('@faker-js/faker');

const seedUsers = async () => {
  const users = Array.from({ length: 50 }).map(() => ({
    email: faker.internet.email(),
    name: faker.person.fullName(),
    avatar: faker.image.avatar(),
  }));

  await prisma.user.createMany({ data: users });
};`,category:"backend",tags:["database","testing","utility"],difficulty:"beginner"},{id:"graphql-dataloader",title:"GraphQL N+1 Solution (DataLoader)",description:"Optimize database queries in GraphQL resolvers.",promptText:'Implement DataLoader to solve the N+1 query problem in a GraphQL API. Create a loader for "User" entities that batches multiple IDs into a single database query.',code:`const DataLoader = require('dataloader');

const userLoader = new DataLoader(async (ids) => {
  const users = await prisma.user.findMany({
    where: { id: { in: ids } }
  });
  // Ensure order matches IDs
  return ids.map(id => users.find(u => u.id === id));
});

// Resolver
const resolvers = {
  Post: {
    author: (post) => userLoader.load(post.authorId),
  }
};`,category:"backend",tags:["graphql","performance","database"],difficulty:"advanced"},{id:"input-sanitization",title:"HTML Input Sanitization",description:"Prevent XSS by cleaning user-provided HTML.",promptText:'Use "dompurify" or "sanitize-html" to clean a string of HTML. Allow only basic tags like <b>, <i>, and <a>, and strip all attributes except "href".',code:`const sanitizeHtml = require('sanitize-html');

const clean = sanitizeHtml(dirty, {
  allowedTags: ['b', 'i', 'em', 'strong', 'a'],
  allowedAttributes: {
    'a': ['href']
  }
});`,category:"backend",tags:["security","xss","utility"],difficulty:"beginner"},{id:"deep-merge-utility",title:"Deep Object Merge",description:"Recursively merge two objects into one.",promptText:"Write a utility function that performs a deep merge of two objects. It should handle nested objects and arrays correctly without mutating the original objects.",code:`const deepMerge = (target, source) => {
  for (const key in source) {
    if (source[key] instanceof Object && key in target) {
      Object.assign(source[key], deepMerge(target[key], source[key]));
    }
  }
  Object.assign(target || {}, source);
  return target;
};`,category:"backend",tags:["utility","javascript","logic"],difficulty:"intermediate"},{id:"sendgrid-email",title:"Transactional Email (SendGrid)",description:"Send emails using the SendGrid API.",promptText:"Implement an email sending function using the SendGrid SDK. It should support HTML content, multiple recipients, and attachments.",code:`const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const sendEmail = async (to, subject, html) => {
  const msg = {
    to,
    from: 'noreply@myapp.com',
    subject,
    html,
  };
  await sgMail.send(msg);
};`,category:"backend",tags:["email","integration","node.js"],difficulty:"beginner"},{id:"morgan-logging",title:"HTTP Request Logging (Morgan)",description:"Log incoming HTTP requests for debugging and monitoring.",promptText:'Configure Morgan middleware in Express to log requests in "combined" format in production and "dev" format in development.',code:`const morgan = require('morgan');

if (process.env.NODE_ENV === 'production') {
  app.use(morgan('combined'));
} else {
  app.use(morgan('dev'));
}`,category:"backend",tags:["logging","middleware","node.js"],difficulty:"beginner"},{id:"custom-hook-fetch",title:"Reusable useFetch Hook",description:"A React hook for handling API requests with loading and error states.",promptText:'Create a custom React hook called "useFetch". It should take a URL, handle the fetch request, and return { data, loading, error } states.',code:`const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
};`,category:"ui-ux",tags:["react","hook","data"],difficulty:"intermediate"},{id:"infinite-scroll-react",title:"Infinite Scroll Component",description:"Load more content automatically as the user scrolls down.",promptText:'Implement infinite scrolling in a React component. Use an Intersection Observer to detect when the user reaches the bottom of the list and trigger a "loadMore" function.',code:`const observer = useRef();
const lastElementRef = useCallback(node => {
  if (loading) return;
  if (observer.current) observer.current.disconnect();
  observer.current = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && hasMore) {
      setPage(prev => prev + 1);
    }
  });
  if (node) observer.current.observe(node);
}, [loading, hasMore]);`,category:"ui-ux",tags:["ux","scroll","react"],difficulty:"advanced"},{id:"breadcrumbs-nav",title:"Dynamic Breadcrumbs",description:"A navigation aid that shows the user's location in the site hierarchy.",promptText:'Create a Breadcrumbs component that takes an array of paths and labels. It should automatically add separators between items and handle the "active" state for the last item.',code:`const Breadcrumbs = ({ items }) => (
  <nav className="flex items-center gap-2 text-sm">
    {items.map((item, i) => (
      <React.Fragment key={i}>
        <a href={item.href} className={i === items.length - 1 ? 'text-text-primary' : 'text-text-secondary'}>
          {item.label}
        </a>
        {i < items.length - 1 && <ChevronRight className="w-4 h-4 text-text-secondary" />}
      </React.Fragment>
    ))}
  </nav>
);`,category:"ui-ux",tags:["navigation","ui","ux"],difficulty:"beginner"},{id:"pagination-numbered",title:"Numbered Pagination",description:"A list of page numbers for navigating large datasets.",promptText:'Design a numbered pagination component. It should show the current page, a few surrounding pages, and "..." for skipped ranges. Include "Previous" and "Next" buttons.',code:`.pagination-btn {
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  border: 1px solid #333;
  border-radius: 6px;
  cursor: pointer;
}

.pagination-btn.active {
  background: #6366f1;
  border-color: #6366f1;
  color: #fff;
}`,category:"ui-ux",tags:["navigation","data","ui"],difficulty:"intermediate"},{id:"progress-circle",title:"Circular Progress Bar",description:"A round indicator showing progress percentage.",promptText:'Create a circular progress bar using SVG. It should take a "percentage" prop and animate the stroke-dashoffset to fill the circle smoothly.',code:`<svg className="w-20 h-20 transform -rotate-90">
  <circle
    cx="40" cy="40" r="36"
    stroke="currentColor" strokeWidth="8"
    fill="transparent" className="text-border"
  />
  <circle
    cx="40" cy="40" r="36"
    stroke="currentColor" strokeWidth="8"
    fill="transparent"
    strokeDasharray={226.2}
    strokeDashoffset={226.2 - (226.2 * percentage) / 100}
    className="text-accent transition-all duration-500"
  />
</svg>`,category:"ui-ux",tags:["ui","svg","animation"],difficulty:"intermediate"},{id:"avatar-group",title:"Stacked Avatar Group",description:"A group of overlapping user avatars.",promptText:'Design an avatar group where avatars overlap each other. The last avatar should show a "+X" count if there are more users than the display limit.',code:`.avatar-group {
  display: flex;
  margin-left: 0.5rem;
}

.avatar {
  width: 40px; height: 40px;
  border-radius: 50%;
  border: 2px solid #000;
  margin-left: -0.5rem;
  background: #222;
}`,category:"ui-ux",tags:["ui","layout","css"],difficulty:"beginner"},{id:"alert-variants",title:"Semantic Alert System",description:"Visual feedback messages for different states.",promptText:"Create a set of Alert components for Success, Error, Warning, and Info states. Each should have a distinct background color, border, and icon.",code:`const Alert = ({ type, message }) => {
  const styles = {
    success: 'bg-emerald-500/10 border-emerald-500 text-emerald-500',
    error: 'bg-rose-500/10 border-rose-500 text-rose-500',
    warning: 'bg-amber-500/10 border-amber-500 text-amber-500',
    info: 'bg-blue-500/10 border-blue-500 text-blue-500',
  };
  
  return (
    <div className={\`p-4 border rounded-lg \${styles[type]}\`}>
      {message}
    </div>
  );
};`,category:"ui-ux",tags:["ui","ux","feedback"],difficulty:"beginner"},{id:"popover-radix",title:"Accessible Popover",description:"A floating content area triggered by a button.",promptText:"Implement an accessible Popover component using Radix UI. It should support custom positioning, have a fade-in animation, and close when clicking outside or pressing Escape.",code:`import * as Popover from '@radix-ui/react-popover';

const CustomPopover = ({ trigger, children }) => (
  <Popover.Root>
    <Popover.Trigger asChild>{trigger}</Popover.Trigger>
    <Popover.Portal>
      <Popover.Content className="bg-card p-4 rounded-xl border border-border shadow-2xl">
        {children}
        <Popover.Arrow className="fill-border" />
      </Popover.Content>
    </Popover.Portal>
  </Popover.Root>
);`,category:"ui-ux",tags:["component","ux","radix-ui"],difficulty:"intermediate"},{id:"context-menu-radix",title:"Custom Context Menu",description:"A menu that appears on right-click.",promptText:"Create a custom context menu using Radix UI. It should appear at the cursor position on right-click and support nested submenus and keyboard shortcuts.",code:`import * as ContextMenu from '@radix-ui/react-context-menu';

const MyContextMenu = ({ children }) => (
  <ContextMenu.Root>
    <ContextMenu.Trigger>{children}</ContextMenu.Trigger>
    <ContextMenu.Portal>
      <ContextMenu.Content className="bg-card min-w-[160px] p-1 rounded-lg border border-border">
        <ContextMenu.Item className="p-2 hover:bg-accent rounded">Edit</ContextMenu.Item>
        <ContextMenu.Item className="p-2 hover:bg-accent rounded">Delete</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Portal>
  </ContextMenu.Root>
);`,category:"ui-ux",tags:["interaction","ux","radix-ui"],difficulty:"advanced"},{id:"tree-view-recursive",title:"Recursive Tree View",description:"A hierarchical list for displaying nested data structures.",promptText:"Build a recursive Tree View component in React. It should take a nested object structure and render it with collapsible folders and file icons.",code:`const TreeNode = ({ node }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="ml-4">
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer py-1">
        {hasChildren ? (isOpen ? '▼' : '▶') : '•'} {node.name}
      </div>
      {isOpen && hasChildren && (
        <div>
          {node.children.map(child => <TreeNode key={child.id} node={child} />)}
        </div>
      )}
    </div>
  );
};`,category:"ui-ux",tags:["component","data","react"],difficulty:"advanced"},{id:"vertical-timeline",title:"Vertical Timeline",description:"A chronological list of events displayed vertically.",promptText:"Design a vertical timeline. Each event should have a date, a title, and a description. Connect the events with a vertical line and use circles for the timestamps.",code:`.timeline-item {
  position: relative;
  padding-left: 2rem;
  border-left: 2px solid #333;
  padding-bottom: 2rem;
}

.timeline-dot {
  position: absolute;
  left: -9px; top: 0;
  width: 16px; height: 16px;
  border-radius: 50%;
  background: #6366f1;
  border: 4px solid #000;
}`,category:"ui-ux",tags:["ui","layout","css"],difficulty:"intermediate"},{id:"stepper-vertical",title:"Vertical Step Indicator",description:"A vertical progress indicator for multi-step forms.",promptText:"Create a vertical stepper component. It should show the step number, title, and a brief description for each step. The current step should be highlighted.",code:`.step-vertical {
  display: flex;
  gap: 1rem;
}

.step-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.step-line-v {
  width: 2px;
  flex: 1;
  background: #333;
}`,category:"ui-ux",tags:["ui","navigation","layout"],difficulty:"intermediate"},{id:"carousel-embla",title:"Touch-enabled Carousel",description:"A smooth, touch-friendly image or content slider.",promptText:'Implement a carousel using Embla Carousel or Keen-Slider. It should support touch dragging, infinite looping, and have custom "Previous" and "Next" buttons.',code:`import useEmblaCarousel from 'embla-carousel-react';

const Carousel = ({ children }) => {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {children}
      </div>
    </div>
  );
};`,category:"ui-ux",tags:["component","ux","animation"],difficulty:"intermediate"},{id:"image-gallery-grid",title:"Responsive Image Gallery",description:"A grid of images that opens a lightbox on click.",promptText:"Design a responsive image gallery using CSS Grid. On click, an image should open in a full-screen modal (lightbox) with navigation controls.",code:`.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}

.gallery-item {
  aspect-ratio: 1;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.gallery-item:hover {
  transform: scale(1.05);
}`,category:"ui-ux",tags:["ui","layout","images"],difficulty:"intermediate"},{id:"video-player-custom",title:"Custom Video Player",description:"A video player with styled controls and progress bar.",promptText:"Build a custom video player UI. Hide the default browser controls and implement your own play/pause button, volume slider, and a custom progress bar that can be scrubbed.",code:`const togglePlay = () => {
  if (videoRef.current.paused) videoRef.current.play();
  else videoRef.current.pause();
};

const handleProgress = () => {
  const percent = (videoRef.current.currentTime / videoRef.current.duration) * 100;
  setProgress(percent);
};`,category:"ui-ux",tags:["media","interaction","ux"],difficulty:"advanced"},{id:"audio-player-wave",title:"Waveform Audio Player",description:"An audio player that displays the sound waveform.",promptText:"Implement an audio player using Wavesurfer.js. It should visualize the audio file as a waveform and allow the user to click on the waveform to skip to that part of the track.",code:`import WaveSurfer from 'wavesurfer.js';

useEffect(() => {
  const wavesurfer = WaveSurfer.create({
    container: '#waveform',
    waveColor: '#444',
    progressColor: '#6366f1',
  });
  wavesurfer.load(url);
}, [url]);`,category:"ui-ux",tags:["media","interaction","visualization"],difficulty:"advanced"},{id:"chat-bubbles-ui",title:"Chat Message Bubbles",description:"Styled bubbles for displaying chat conversations.",promptText:"Design chat bubbles for a messaging app. Sent messages should be on the right (accent color), and received messages on the left (dark gray). Include timestamps and read receipts.",code:`.message {
  max-width: 70%;
  padding: 0.75rem 1rem;
  border-radius: 1rem;
  margin-bottom: 0.5rem;
}

.sent {
  align-self: flex-end;
  background: #6366f1;
  border-bottom-right-radius: 0.25rem;
}

.received {
  align-self: flex-start;
  background: #262626;
  border-bottom-left-radius: 0.25rem;
}`,category:"ui-ux",tags:["ui","layout","chat"],difficulty:"beginner"},{id:"comment-section-nested",title:"Nested Comment Section",description:"A threaded comment system with replies.",promptText:'Create a nested comment section. Each comment should have an author, timestamp, content, and a "Reply" button that opens an inline text area.',code:`const Comment = ({ comment }) => (
  <div className="border-l-2 border-border pl-4 mt-4">
    <div className="font-bold">{comment.author}</div>
    <p>{comment.text}</p>
    {comment.replies.map(reply => <Comment key={reply.id} comment={reply} />)}
  </div>
);`,category:"ui-ux",tags:["ui","layout","ux"],difficulty:"intermediate"},{id:"star-rating-form",title:"Interactive Star Rating",description:"A form input for rating items with stars.",promptText:"Build a star rating component. It should allow users to hover over stars to see the potential rating and click to set the value. Use SVG icons for the stars.",code:`const StarRating = ({ value, onChange }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map(star => (
      <Star
        key={star}
        className={star <= value ? 'fill-amber-500 text-amber-500' : 'text-text-secondary'}
        onClick={() => onChange(star)}
      />
    ))}
  </div>
);`,category:"ui-ux",tags:["interaction","form","ui"],difficulty:"beginner"},{id:"pricing-table-toggle",title:"Pricing Table with Toggle",description:"A pricing section with a monthly/yearly billing switch.",promptText:'Design a pricing table with three tiers. Include a toggle switch at the top to switch between monthly and yearly pricing, with a "20% off" badge for yearly billing.',code:`.pricing-card {
  padding: 2rem;
  border: 1px solid #262626;
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.pricing-card.featured {
  border-color: #6366f1;
  background: rgba(99, 102, 241, 0.05);
}`,category:"ui-ux",tags:["ui","layout","marketing"],difficulty:"intermediate"},{id:"testimonial-slider",title:"Testimonial Carousel",description:"A slider for displaying customer reviews and feedback.",promptText:"Create a testimonial slider. Each slide should feature a quote, the customer's name, their role, and their avatar. Use a smooth fade transition between slides.",code:`<motion.div
  key={currentIndex}
  initial={{ opacity: 0, x: 20 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -20 }}
  className="text-center"
>
  <blockquote className="text-xl italic">"{testimonials[currentIndex].quote}"</blockquote>
  <div className="mt-4 font-bold">{testimonials[currentIndex].name}</div>
</motion.div>`,category:"ui-ux",tags:["ui","animation","marketing"],difficulty:"intermediate"},{id:"faq-accordion-section",title:"FAQ Accordion Section",description:"A list of frequently asked questions with collapsible answers.",promptText:"Design an FAQ section using an accordion pattern. Each question should be a clickable header that reveals the answer when expanded.",code:`const FAQ = () => (
  <div className="max-w-3xl mx-auto">
    <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
    {faqs.map(faq => (
      <AccordionItem key={faq.id} title={faq.question}>
        {faq.answer}
      </AccordionItem>
    ))}
  </div>
);`,category:"ui-ux",tags:["ui","ux","marketing"],difficulty:"beginner"},{id:"footer-multi-column",title:"Multi-column Footer",description:"A comprehensive footer with links, social icons, and newsletter signup.",promptText:'Create a multi-column footer layout. Include sections for "Product", "Company", "Resources", and "Legal", plus a newsletter signup form and social media links.',code:`<footer className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-border">
  <div>
    <h4 className="font-bold mb-4">Product</h4>
    <ul className="space-y-2 text-sm text-text-secondary">
      <li>Features</li>
      <li>Pricing</li>
    </ul>
  </div>
  {/* ... other columns */}
</footer>`,category:"ui-ux",tags:["ui","layout","navigation"],difficulty:"beginner"},{id:"sticky-header-hide",title:"Sticky Header (Hide on Scroll)",description:"A header that stays at the top but hides when scrolling down.",promptText:"Implement a sticky header that hides when the user scrolls down and reappears when they scroll up. Use React state and a scroll event listener.",code:`const [visible, setVisible] = useState(true);
const [prevScrollPos, setPrevScrollPos] = useState(0);

useEffect(() => {
  const handleScroll = () => {
    const currentScrollPos = window.pageYOffset;
    setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
    setPrevScrollPos(currentScrollPos);
  };
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, [prevScrollPos]);`,category:"ui-ux",tags:["navigation","interaction","ux"],difficulty:"intermediate"},{id:"sidebar-collapsible",title:"Collapsible Sidebar",description:"A navigation sidebar that can be collapsed to icons only.",promptText:"Design a collapsible sidebar. In its expanded state, it shows icons and labels. When collapsed, it only shows icons. Use a smooth width transition.",code:`.sidebar {
  width: 260px;
  transition: width 0.3s ease;
  border-right: 1px solid #262626;
}

.sidebar.collapsed {
  width: 80px;
}

.sidebar-label {
  opacity: 1;
  transition: opacity 0.2s ease;
}

.sidebar.collapsed .sidebar-label {
  opacity: 0;
  pointer-events: none;
}`,category:"ui-ux",tags:["navigation","layout","ux"],difficulty:"intermediate"},{id:"dashboard-widgets-ui",title:"Dashboard Widget Grid",description:"A collection of cards for displaying key metrics and charts.",promptText:'Create a dashboard layout with various widgets: a line chart for sales, a bar chart for users, and small cards for "Total Revenue" and "Active Sessions".',code:`<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div className="col-span-2 bg-card p-6 rounded-xl border border-border">
    <h4 className="font-bold mb-4">Revenue Over Time</h4>
    <LineChart data={revenueData} />
  </div>
  <div className="bg-card p-6 rounded-xl border border-border">
    <h4 className="font-bold mb-4">Recent Activity</h4>
    <ActivityList />
  </div>
</div>`,category:"ui-ux",tags:["ui","layout","dashboard"],difficulty:"intermediate"},{id:"socket-rooms",title:"Socket.io Rooms",description:"Group WebSocket connections into private rooms.",promptText:'Implement room-based messaging in Socket.io. Create events for "join-room" and "send-to-room" that allow users to communicate privately within a specific group.',code:`io.on('connection', (socket) => {
  socket.on('join-room', (roomId) => {
    socket.join(roomId);
    console.log(\`User joined room: \${roomId}\`);
  });

  socket.on('send-to-room', ({ roomId, message }) => {
    io.to(roomId).emit('new-message', message);
  });
});`,category:"backend",tags:["real-time","websockets","node.js"],difficulty:"intermediate"},{id:"graphql-mutations",title:"GraphQL Mutations",description:"Define operations for creating, updating, and deleting data.",promptText:'Add a "createBook" mutation to your GraphQL schema. It should take an "Input" type with title and author, and return the newly created book object.',code:`const typeDefs = \`
  input BookInput {
    title: String!
    author: String!
  }

  type Mutation {
    createBook(input: BookInput!): Book
  }
\`;

const resolvers = {
  Mutation: {
    createBook: (_, { input }) => {
      const newBook = { id: Date.now().toString(), ...input };
      books.push(newBook);
      return newBook;
    },
  },
};`,category:"backend",tags:["graphql","api","schema"],difficulty:"intermediate"},{id:"many-to-many-prisma",title:"Many-to-Many Relationships",description:"Define and query complex data relationships in Prisma.",promptText:'Set up a many-to-many relationship between "Post" and "Tag" models in Prisma. Write a query to fetch a post along with all its associated tags.',code:`// schema.prisma
model Post {
  id    Int    @id @default(autoincrement())
  tags  Tag[]
}

model Tag {
  id    Int    @id @default(autoincrement())
  posts Post[]
}

// Query
const post = await prisma.post.findUnique({
  where: { id: 1 },
  include: { tags: true }
});`,category:"backend",tags:["database","prisma","architecture"],difficulty:"intermediate"},{id:"hpp-protection",title:"HTTP Parameter Pollution (HPP)",description:"Protect against attacks that exploit duplicate query parameters.",promptText:'Use the "hpp" middleware in Express to prevent HTTP Parameter Pollution attacks. Configure it to whitelist specific parameters that are allowed to have multiple values.',code:`const hpp = require('hpp');

app.use(hpp({
  whitelist: ['filter', 'sort', 'page']
}));`,category:"backend",tags:["security","middleware","node.js"],difficulty:"beginner"},{id:"brotli-compression",title:"Brotli Compression",description:"Use advanced compression to reduce payload sizes.",promptText:'Configure the "shrink-ray-current" or "compression" middleware in Express to use Brotli compression for supported browsers, falling back to Gzip for others.',code:`const compression = require('compression');

app.use(compression({
  filter: (req, res) => {
    if (req.headers['x-no-compression']) return false;
    return compression.filter(req, res);
  },
  level: 6, // Compression level
}));`,category:"backend",tags:["performance","middleware","node.js"],difficulty:"intermediate"},{id:"slugify-utility",title:"String Slugify Utility",description:"Convert strings into URL-friendly slugs.",promptText:'Write a utility function that converts a string (e.g., "Hello World!") into a URL slug (e.g., "hello-world"). It should handle special characters and multiple spaces.',code:`const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\\s+/g, '-')     // Replace spaces with -
    .replace(/[^\\w-]+/g, '')    // Remove all non-word chars
    .replace(/--+/g, '-');    // Replace multiple - with single -
};`,category:"backend",tags:["utility","javascript","logic"],difficulty:"beginner"},{id:"slack-webhook-integration",title:"Slack Webhook Integration",description:"Send automated messages to a Slack channel.",promptText:"Implement a function that sends a JSON payload to a Slack Incoming Webhook URL. Use it to notify a channel whenever a new user signs up.",code:`const axios = require('axios');

const notifySlack = async (message) => {
  await axios.post(process.env.SLACK_WEBHOOK_URL, {
    text: message,
    blocks: [
      {
        type: "section",
        text: { type: "mrkdwn", text: \`*New Signup:* \${message}\` }
      }
    ]
  });
};`,category:"backend",tags:["integration","slack","notifications"],difficulty:"intermediate"},{id:"sentry-error-reporting",title:"Sentry Error Reporting",description:"Track and monitor application errors in real-time.",promptText:"Initialize Sentry in a Node.js application. Add the Sentry request and error handlers to your Express app to automatically capture all unhandled exceptions.",code:`const Sentry = require("@sentry/node");

Sentry.init({ dsn: process.env.SENTRY_DSN });

app.use(Sentry.Handlers.requestHandler());
// ... routes
app.use(Sentry.Handlers.errorHandler());`,category:"backend",tags:["monitoring","error-handling","node.js"],difficulty:"intermediate"},{id:"docker-compose-setup",title:"Docker Compose Config",description:"Orchestrate multiple containers (App, DB, Redis).",promptText:'Create a "docker-compose.yml" file that sets up three services: a Node.js API, a PostgreSQL database, and a Redis cache. Include environment variables and volume mapping.',code:`version: '3.8'
services:
  api:
    build: .
    ports: ["3000:3000"]
    depends_on: ["db", "redis"]
  db:
    image: postgres:13
    environment:
      POSTGRES_PASSWORD: password
  redis:
    image: redis:alpine`,category:"backend",tags:["devops","docker","infrastructure"],difficulty:"intermediate"},{id:"multi-select-dropdown",title:"Multi-select Dropdown",description:"A dropdown that allows selecting multiple options with tags.",promptText:"Build a multi-select dropdown component in React. Selected items should appear as removable tags within the input area, and the dropdown should support searching through options.",code:`const MultiSelect = ({ options, selected, onChange }) => {
  const toggleOption = (opt) => {
    const next = selected.includes(opt) 
      ? selected.filter(s => s !== opt) 
      : [...selected, opt];
    onChange(next);
  };

  return (
    <div className="relative border border-border rounded-lg p-2 flex flex-wrap gap-2">
      {selected.map(s => (
        <span key={s} className="bg-accent/20 text-accent px-2 py-1 rounded text-xs flex items-center gap-1">
          {s} <X className="w-3 h-3 cursor-pointer" onClick={() => toggleOption(s)} />
        </span>
      ))}
      <input className="flex-1 bg-transparent outline-none" placeholder="Search..." />
    </div>
  );
};`,category:"ui-ux",tags:["component","form","ux"],difficulty:"intermediate"},{id:"combobox-autocomplete",title:"Autocomplete Combobox",description:"An input field that suggests options as the user types.",promptText:"Implement an autocomplete combobox using Headless UI or Radix UI. It should filter a large list of options based on user input and support keyboard navigation (arrows, enter).",code:`import { Combobox } from '@headlessui/react';

const MyCombobox = ({ items }) => {
  const [query, setQuery] = useState('');
  const filtered = items.filter(item => item.toLowerCase().includes(query.toLowerCase()));

  return (
    <Combobox value={selected} onChange={setSelected}>
      <Combobox.Input onChange={(e) => setQuery(e.target.value)} />
      <Combobox.Options className="absolute mt-1 max-h-60 overflow-auto bg-card border border-border rounded-md shadow-lg">
        {filtered.map(item => (
          <Combobox.Option key={item} value={item} className="p-2 hover:bg-accent cursor-pointer">
            {item}
          </Combobox.Option>
        ))}
      </Combobox.Options>
    </Combobox>
  );
};`,category:"ui-ux",tags:["component","form","ux"],difficulty:"intermediate"},{id:"date-range-picker-ui",title:"Date Range Picker",description:"A calendar component for selecting a start and end date.",promptText:"Design a date range picker UI. It should show two calendars side-by-side or a single calendar where the user clicks twice to select a range. Highlight the dates between the selection.",code:`.calendar-day.in-range {
  background: rgba(99, 102, 241, 0.1);
  color: #6366f1;
}

.calendar-day.range-start,
.calendar-day.range-end {
  background: #6366f1;
  color: #fff;
  border-radius: 50%;
}`,category:"ui-ux",tags:["ui","form","ux"],difficulty:"advanced"},{id:"color-picker-hex",title:"Hex Color Picker",description:"An input for selecting colors with a visual palette and hex input.",promptText:"Create a color picker component. It should feature a saturation/brightness square, a hue slider, and a text input for manual hex code entry.",code:`const ColorPicker = ({ color, onChange }) => (
  <div className="p-4 bg-card border border-border rounded-xl shadow-xl w-64">
    <div className="w-full aspect-square rounded-lg mb-4" style={{ background: color }} />
    <input 
      type="text" 
      value={color} 
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-black/20 border border-border rounded p-2 text-center font-mono"
    />
  </div>
);`,category:"ui-ux",tags:["ui","form","ux"],difficulty:"intermediate"},{id:"range-slider-dual",title:"Dual Handle Range Slider",description:"A slider with two handles for selecting a numeric range (e.g., price).",promptText:"Implement a dual-handle range slider using Radix UI Slider. It should allow users to set a minimum and maximum value and display the current range in real-time.",code:`import * as Slider from '@radix-ui/react-slider';

const PriceRange = () => (
  <Slider.Root className="relative flex items-center select-none touch-none w-full h-5" defaultValue={[20, 80]} max={100} step={1}>
    <Slider.Track className="bg-border relative grow rounded-full h-[3px]">
      <Slider.Range className="absolute bg-accent rounded-full h-full" />
    </Slider.Track>
    <Slider.Thumb className="block w-5 h-5 bg-white shadow-lg rounded-full hover:bg-neutral-100 focus:outline-none" />
    <Slider.Thumb className="block w-5 h-5 bg-white shadow-lg rounded-full hover:bg-neutral-100 focus:outline-none" />
  </Slider.Root>
);`,category:"ui-ux",tags:["component","form","ux"],difficulty:"intermediate"},{id:"star-rating-half",title:"Half-star Rating",description:"A rating component that supports 0.5 increments.",promptText:"Build a star rating component that allows half-star ratings. Use SVG masks or partial fills to render the stars accurately based on a decimal value (e.g., 3.5).",code:`<div className="relative inline-block">
  <Star className="text-text-secondary w-6 h-6" />
  <div className="absolute top-0 left-0 overflow-hidden" style={{ width: '50%' }}>
    <Star className="text-amber-500 fill-amber-500 w-6 h-6" />
  </div>
</div>`,category:"ui-ux",tags:["ui","ux","feedback"],difficulty:"intermediate"},{id:"toggle-group-radio",title:"Toggle Button Group",description:"A set of buttons where only one can be active at a time.",promptText:"Design a toggle group component. It should look like a single segmented control where clicking a button deactivates the others. Use a sliding background to highlight the active item.",code:`<div className="relative flex bg-black/20 p-1 rounded-lg border border-border">
  <motion.div 
    layoutId="active-bg"
    className="absolute inset-y-1 bg-accent rounded-md shadow-sm"
    style={{ width: \`\${100 / options.length}%\`, left: \`\${(100 / options.length) * activeIndex}%\` }}
  />
  {options.map((opt, i) => (
    <button key={opt} onClick={() => setActive(i)} className="relative z-10 flex-1 py-1 text-xs font-bold uppercase">
      {opt}
    </button>
  ))}
</div>`,category:"ui-ux",tags:["ui","interaction","animation"],difficulty:"intermediate"},{id:"tree-view-drag-drop",title:"Draggable Tree View",description:"A tree view where items can be reordered via drag and drop.",promptText:'Implement a draggable tree view using "dnd-kit" or "react-beautiful-dnd". Users should be able to move items between different levels of the hierarchy.',code:`// Using dnd-kit
const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: props.id });

const style = {
  transform: CSS.Transform.toString(transform),
  transition,
};

return (
  <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
    {props.children}
  </div>
);`,category:"ui-ux",tags:["interaction","data","advanced"],difficulty:"advanced"},{id:"data-table-filter",title:"Data Table with Filtering",description:"A table with an integrated search bar and category filters.",promptText:'Create a data table that includes a global search input and dropdown filters for specific columns (e.g., "Status", "Role"). The table should update instantly as filters change.',code:`const filteredData = data.filter(item => {
  const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
  const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
  return matchesSearch && matchesStatus;
});`,category:"ui-ux",tags:["data","table","ux"],difficulty:"intermediate"},{id:"horizontal-timeline-ui",title:"Horizontal Timeline",description:"A chronological list of events displayed horizontally.",promptText:"Design a horizontal timeline. It should be scrollable if there are many events. Use a central horizontal line and place event markers above and below it alternately.",code:`.timeline-h {
  display: flex;
  align-items: center;
  padding: 4rem 0;
  overflow-x: auto;
}

.timeline-line-h {
  height: 2px;
  background: #333;
  min-width: 100%;
  position: absolute;
}`,category:"ui-ux",tags:["ui","layout","css"],difficulty:"intermediate"},{id:"circular-steps-indicator",title:"Circular Step Indicator",description:"A step indicator where steps are arranged in a circle.",promptText:"Create a circular step indicator. Each step is a point on a circle, and a progress line follows the circumference as steps are completed. Use SVG and Framer Motion.",code:`<svg className="w-48 h-48">
  {steps.map((step, i) => {
    const angle = (i / steps.length) * 2 * Math.PI;
    const x = 96 + 80 * Math.cos(angle);
    const y = 96 + 80 * Math.sin(angle);
    return <circle key={i} cx={x} cy={y} r="10" className={i <= current ? 'fill-accent' : 'fill-border'} />;
  })}
</svg>`,category:"ui-ux",tags:["ui","svg","animation"],difficulty:"advanced"},{id:"carousel-fade-transition",title:"Fade Transition Carousel",description:"A carousel where slides fade in and out instead of sliding.",promptText:"Implement a carousel with a cross-fade transition. When moving between slides, the current slide should fade out while the next slide fades in simultaneously.",code:`<div className="relative w-full aspect-video">
  <AnimatePresence mode="wait">
    <motion.img
      key={currentImage}
      src={currentImage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 w-full h-full object-cover"
    />
  </AnimatePresence>
</div>`,category:"ui-ux",tags:["animation","images","ux"],difficulty:"intermediate"},{id:"masonry-image-gallery",title:"Masonry Image Gallery",description:"A grid of images with varying heights (Pinterest-style).",promptText:'Design a masonry image gallery using "react-masonry-css" or pure CSS columns. The images should maintain their aspect ratio and fit together without gaps.',code:`.masonry-grid {
  display: flex;
  margin-left: -1rem;
  width: auto;
}

.masonry-column {
  padding-left: 1rem;
  background-clip: padding-box;
}

.masonry-item {
  margin-bottom: 1rem;
}`,category:"ui-ux",tags:["ui","layout","images"],difficulty:"intermediate"},{id:"video-pip-mode",title:"Picture-in-Picture Video",description:"A button to trigger the browser's native Picture-in-Picture mode.",promptText:`Add a "Picture-in-Picture" button to a custom video player. Use the "requestPictureInPicture" API and handle cases where the browser doesn't support it.`,code:`const togglePiP = async () => {
  try {
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
    } else {
      await videoRef.current.requestPictureInPicture();
    }
  } catch (error) {
    console.error('PiP failed', error);
  }
};`,category:"ui-ux",tags:["media","interaction","ux"],difficulty:"intermediate"},{id:"audio-playlist-ui",title:"Audio Player Playlist",description:"A list of tracks for an audio player with active state.",promptText:"Create a playlist UI for an audio player. It should show track titles, artists, and durations. The currently playing track should have a visual indicator (e.g., an animated equalizer icon).",code:`<div className="space-y-2">
  {playlist.map((track, i) => (
    <div key={i} className={\`p-3 rounded-lg flex items-center gap-4 \${i === current ? 'bg-accent/10' : 'hover:bg-white/5'}\`}>
      <div className="w-8 text-center">{i === current ? <PlayingIcon /> : i + 1}</div>
      <div className="flex-1 font-bold">{track.title}</div>
      <div className="text-xs text-text-secondary">{track.duration}</div>
    </div>
  ))}
</div>`,category:"ui-ux",tags:["ui","layout","media"],difficulty:"beginner"},{id:"chat-typing-indicator",title:"Chat Typing Indicator",description:"An animated indicator showing that someone is typing.",promptText:"Design a typing indicator for a chat app. It should feature three dots that bounce in sequence. Use CSS animations for the bouncing effect.",code:`@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-5px); }
}

.dot {
  width: 6px; height: 6px;
  background: #a3a3a3;
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out;
}

.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }`,category:"ui-ux",tags:["ui","animation","chat"],difficulty:"beginner"},{id:"comment-upvoting-logic",title:"Comment Upvoting System",description:"Interactive buttons for upvoting and downvoting comments.",promptText:"Implement upvote/downvote logic for a comment section. Users should be able to toggle their vote, and the total score should update accordingly. Prevent multiple votes from the same user.",code:`const handleVote = (type) => {
  if (userVote === type) {
    setScore(s => s - (type === 'up' ? 1 : -1));
    setUserVote(null);
  } else {
    setScore(s => s + (type === 'up' ? (userVote ? 2 : 1) : (userVote ? -2 : -1)));
    setUserVote(type);
  }
};`,category:"ui-ux",tags:["interaction","logic","ux"],difficulty:"intermediate"},{id:"emoji-feedback-form",title:"Emoji Rating Feedback",description:"A feedback form where users select an emoji representing their mood.",promptText:"Create a feedback component with five emojis (Angry, Sad, Neutral, Happy, Excited). On hover, the emoji should scale up and change color. On click, it should be selected.",code:`<div className="flex justify-around p-6">
  {['😠', '🙁', '😐', '🙂', '🤩'].map((emoji, i) => (
    <button 
      key={i} 
      className={\`text-4xl transition-transform hover:scale-125 \${selected === i ? 'grayscale-0' : 'grayscale'}\`}
      onClick={() => setSelected(i)}
    >
      {emoji}
    </button>
  ))}
</div>`,category:"ui-ux",tags:["ui","interaction","ux"],difficulty:"beginner"},{id:"pricing-feature-comparison",title:"Pricing Feature Comparison",description:"A detailed table comparing features across pricing tiers.",promptText:"Design a feature comparison table for a SaaS product. Rows are features, columns are pricing tiers. Use checkmarks for included features and dashes for excluded ones.",code:`<table className="w-full text-left border-collapse">
  <thead>
    <tr>
      <th className="p-4">Feature</th>
      <th className="p-4">Basic</th>
      <th className="p-4">Pro</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td className="p-4 border-t border-border">API Access</td>
      <td className="p-4 border-t border-border text-rose-500">—</td>
      <td className="p-4 border-t border-border text-emerald-500">✓</td>
    </tr>
  </tbody>
</table>`,category:"ui-ux",tags:["ui","layout","marketing"],difficulty:"beginner"},{id:"testimonial-grid-ui",title:"Testimonial Grid",description:"A grid layout for displaying multiple customer testimonials.",promptText:"Create a grid of testimonial cards. Each card should have a border, a small quote icon, the testimonial text, and the customer's profile info at the bottom.",code:`<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {testimonials.map(t => (
    <div key={t.id} className="p-6 bg-card border border-border rounded-xl">
      <Quote className="w-8 h-8 text-accent/20 mb-4" />
      <p className="mb-6 text-text-secondary italic">"{t.text}"</p>
      <div className="flex items-center gap-3">
        <img src={t.avatar} className="w-10 h-10 rounded-full" />
        <div>
          <div className="font-bold text-sm">{t.name}</div>
          <div className="text-[10px] text-text-secondary">{t.role}</div>
        </div>
      </div>
    </div>
  ))}
</div>`,category:"ui-ux",tags:["ui","layout","marketing"],difficulty:"beginner"},{id:"faq-searchable-section",title:"Searchable FAQ",description:"An FAQ section with a search bar to filter questions.",promptText:"Implement a searchable FAQ section. As the user types in the search bar, the list of questions should filter in real-time. Highlight the matching text in the questions.",code:`const filteredFaqs = faqs.filter(f => 
  f.question.toLowerCase().includes(query.toLowerCase()) ||
  f.answer.toLowerCase().includes(query.toLowerCase())
);`,category:"ui-ux",tags:["ui","ux","search"],difficulty:"intermediate"},{id:"footer-simple-ui",title:"Simple Minimal Footer",description:"A clean, single-line footer for simple websites.",promptText:"Design a minimal footer. It should have the copyright notice on the left and a few essential links (Privacy, Terms, Contact) on the right.",code:`<footer className="py-8 border-t border-border flex justify-between items-center text-xs text-text-secondary">
  <div>© 2026 MyBrand</div>
  <div className="flex gap-6">
    <a href="/privacy">Privacy</a>
    <a href="/terms">Terms</a>
  </div>
</footer>`,category:"ui-ux",tags:["ui","layout","navigation"],difficulty:"beginner"},{id:"header-scroll-solid",title:"Header Solid on Scroll",description:"A transparent header that becomes solid when the user scrolls down.",promptText:"Create a header that starts as transparent. When the user scrolls past 50px, it should transition to a solid background with a blur effect and a bottom border.",code:`const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handle = () => setIsScrolled(window.scrollY > 50);
  window.addEventListener('scroll', handle);
  return () => window.removeEventListener('scroll', handle);
}, []);

return (
  <header className={\`fixed top-0 w-full transition-all \${isScrolled ? 'bg-bg/80 backdrop-blur-md border-b border-border' : 'bg-transparent'}\`}>
    {/* content */}
  </header>
);`,category:"ui-ux",tags:["navigation","interaction","ux"],difficulty:"intermediate"},{id:"sidebar-floating-ui",title:"Floating Sidebar",description:"A sidebar that floats over the content instead of pushing it.",promptText:"Design a floating sidebar for mobile. It should be hidden by default and slide in from the left when a hamburger menu is clicked. Include a dark overlay for the rest of the screen.",code:`<AnimatePresence>
  {isOpen && (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-40" onClick={close} />
      <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} className="fixed left-0 top-0 h-full w-64 bg-card z-50 shadow-2xl">
        {/* links */}
      </motion.aside>
    </>
  )}
</AnimatePresence>`,category:"ui-ux",tags:["navigation","layout","ux"],difficulty:"intermediate"},{id:"dashboard-pie-chart",title:"Dashboard Pie Chart",description:"A circular chart for displaying proportions of a whole.",promptText:"Implement a pie chart using Recharts or D3.js. It should show different categories with distinct colors and display a tooltip with the exact value when hovering over a slice.",code:`import { PieChart, Pie, Cell, Tooltip } from 'recharts';

const MyPieChart = ({ data }) => (
  <PieChart width={300} height={300}>
    <Pie data={data} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
      {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
    </Pie>
    <Tooltip />
  </PieChart>
);`,category:"ui-ux",tags:["visualization","dashboard","data"],difficulty:"intermediate"},{id:"profile-cover-photo",title:"Profile Page Header",description:"A header with a cover photo and an overlapping profile picture.",promptText:"Design a profile page header. It should have a large cover photo background and a circular profile picture that overlaps the bottom edge of the cover photo.",code:`<div className="relative mb-16">
  <div className="h-48 w-full bg-neutral-800 rounded-xl overflow-hidden">
    <img src={cover} className="w-full h-full object-cover" />
  </div>
  <div className="absolute -bottom-12 left-8">
    <img src={avatar} className="w-24 h-24 rounded-full border-4 border-bg shadow-lg" />
  </div>
</div>`,category:"ui-ux",tags:["ui","layout","profile"],difficulty:"beginner"},{id:"settings-danger-zone",title:"Settings Danger Zone",description:"A section for destructive actions with extra confirmation.",promptText:'Create a "Danger Zone" section for a settings page. It should have a red border, a warning icon, and buttons for "Delete Account" that trigger a confirmation modal.',code:`<div className="mt-12 p-6 border border-rose-500/50 rounded-xl bg-rose-500/5">
  <h4 className="text-rose-500 font-bold mb-2 flex items-center gap-2">
    <AlertTriangle className="w-4 h-4" /> Danger Zone
  </h4>
  <p className="text-sm text-text-secondary mb-4">Once you delete your account, there is no going back. Please be certain.</p>
  <button className="bg-rose-500 text-white px-4 py-2 rounded-lg font-bold">Delete Account</button>
</div>`,category:"ui-ux",tags:["ui","ux","settings"],difficulty:"beginner"},{id:"auth-social-buttons",title:"Social Login Buttons",description:"Buttons for logging in with Google, GitHub, etc.",promptText:"Design a set of social login buttons. Each button should feature the provider's logo, a consistent height, and a subtle hover effect. Include Google, GitHub, and Discord.",code:`<button className="w-full flex items-center justify-center gap-3 p-3 border border-border rounded-lg hover:bg-white/5 transition-colors">
  <img src="/google-logo.svg" className="w-5 h-5" />
  <span className="font-bold">Continue with Google</span>
</button>`,category:"ui-ux",tags:["ui","auth","ux"],difficulty:"beginner"},{id:"error-maintenance-mode",title:"Maintenance Mode Page",description:"A friendly page shown when the site is down for updates.",promptText:`Design a maintenance mode page. It should feature a large, friendly illustration, a "We'll be back soon" message, and links to your status page or social media.`,code:`<div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
  <div className="w-64 h-64 bg-accent/10 rounded-full flex items-center justify-center mb-8">
    <Wrench className="w-32 h-32 text-accent" />
  </div>
  <h2 className="text-4xl font-black mb-4">Under Maintenance</h2>
  <p className="text-text-secondary max-w-md">We're currently updating our systems to serve you better. We'll be back online shortly.</p>
</div>`,category:"ui-ux",tags:["ui","layout","error"],difficulty:"beginner"},{id:"landing-video-bg",title:"Hero with Video Background",description:"A hero section with a looping background video.",promptText:"Implement a hero section with a full-screen video background. The video should be muted, loop automatically, and have a dark overlay to ensure text readability.",code:`<section className="relative h-screen flex items-center justify-center overflow-hidden">
  <video autoPlay muted loop className="absolute inset-0 w-full h-full object-cover z-0">
    <source src="/hero-video.mp4" type="video/mp4" />
  </video>
  <div className="absolute inset-0 bg-black/60 z-10" />
  <div className="relative z-20 text-center">
    <h1 className="text-6xl font-black">Next Gen Tech</h1>
  </div>
</section>`,category:"ui-ux",tags:["ui","layout","media"],difficulty:"intermediate"},{id:"ws-binary-data",title:"WebSockets Binary Data",description:"Send and receive ArrayBuffers or Blobs over WebSockets.",promptText:"Configure a WebSocket server to handle binary data. Write a client-side script that sends an image file as an ArrayBuffer and a server-side handler that receives and saves it.",code:`// Client
const buffer = await file.arrayBuffer();
socket.send(buffer);

// Server
socket.on('message', (data) => {
  if (Buffer.isBuffer(data)) {
    fs.writeFileSync('upload.png', data);
  }
});`,category:"backend",tags:["real-time","websockets","performance"],difficulty:"advanced"},{id:"graphql-subscriptions-redis",title:"GraphQL Subscriptions",description:"Real-time updates in GraphQL using Redis PubSub.",promptText:'Set up GraphQL subscriptions using "graphql-redis-subscriptions". Create a "newComment" subscription that triggers whenever a comment is added to a post.',code:`const { RedisPubSub } = require('graphql-redis-subscriptions');
const pubsub = new RedisPubSub();

const resolvers = {
  Subscription: {
    newComment: {
      subscribe: () => pubsub.asyncIterator(['COMMENT_ADDED']),
    },
  },
};`,category:"backend",tags:["graphql","real-time","redis"],difficulty:"advanced"},{id:"db-savepoints",title:"Database Savepoints",description:"Partial rollbacks within a single transaction.",promptText:"Write a raw SQL transaction that uses SAVEPOINTs. Perform multiple operations and roll back only the last one if it fails, while committing the previous ones.",code:"await prisma.$executeRaw`BEGIN`;\nawait prisma.$executeRaw`INSERT INTO logs ...`;\nawait prisma.$executeRaw`SAVEPOINT sp1`;\ntry {\n  await prisma.$executeRaw`UPDATE accounts ...`;\n} catch (e) {\n  await prisma.$executeRaw`ROLLBACK TO SAVEPOINT sp1`;\n}\nawait prisma.$executeRaw`COMMIT`;",category:"backend",tags:["database","sql","integrity"],difficulty:"advanced"},{id:"api-key-rate-limit",title:"API Key Rate Limiting",description:"Limit requests based on a custom API key header.",promptText:'Implement a rate limiting middleware that identifies users by an "X-API-KEY" header instead of their IP address. Store the request counts in Redis.',code:`const key = req.headers['x-api-key'];
const count = await redis.incr(key);
if (count === 1) await redis.expire(key, 60);

if (count > 100) return res.status(429).send('Limit exceeded');`,category:"backend",tags:["security","performance","redis"],difficulty:"intermediate"},{id:"lazy-load-middleware",title:"Lazy Loading Middleware",description:"Delay heavy processing until absolutely necessary.",promptText:'Create an Express middleware that "lazy loads" a heavy dependency (like an ML model or a large JSON file) only when a specific route is accessed for the first time.',code:`let heavyModule = null;

const lazyLoad = async (req, res, next) => {
  if (!heavyModule) {
    console.log('Loading heavy module...');
    heavyModule = await import('./heavy-module.js');
  }
  req.heavy = heavyModule;
  next();
};`,category:"backend",tags:["performance","middleware","node.js"],difficulty:"intermediate"},{id:"object-flatten-utility",title:"Object Flatten Utility",description:"Convert a nested object into a single-level object with dot notation keys.",promptText:'Write a utility function that flattens a nested object. For example, { a: { b: 1 } } should become { "a.b": 1 }. This is useful for database updates or form handling.',code:`const flatten = (obj, prefix = '') => {
  return Object.keys(obj).reduce((acc, k) => {
    const pre = prefix.length ? prefix + '.' : '';
    if (typeof obj[k] === 'object') Object.assign(acc, flatten(obj[k], pre + k));
    else acc[pre + k] = obj[k];
    return acc;
  }, {});
};`,category:"backend",tags:["utility","javascript","logic"],difficulty:"intermediate"},{id:"discord-webhook-integration",title:"Discord Webhook Integration",description:"Send automated messages to a Discord channel.",promptText:'Implement a function that sends a rich embed message to a Discord channel using a Webhook URL. Include fields for "Event Name", "User", and "Timestamp".',code:`const notifyDiscord = async (embed) => {
  await axios.post(process.env.DISCORD_WEBHOOK_URL, {
    embeds: [{
      title: embed.title,
      color: 0x6366f1,
      fields: [
        { name: "User", value: embed.user, inline: true },
        { name: "Time", value: new Date().toISOString(), inline: true }
      ]
    }]
  });
};`,category:"backend",tags:["integration","discord","notifications"],difficulty:"intermediate"},{id:"health-check-memory",title:"Memory Usage Health Check",description:"Monitor the process memory usage in a health check endpoint.",promptText:'Add memory usage monitoring to your "/health" endpoint. Include fields for "rss", "heapTotal", and "heapUsed" from "process.memoryUsage()".',code:`app.get('/health', (req, res) => {
  const memory = process.memoryUsage();
  res.json({
    status: 'UP',
    memory: {
      heapUsed: \`\${Math.round(memory.heapUsed / 1024 / 1024)} MB\`,
      rss: \`\${Math.round(memory.rss / 1024 / 1024)} MB\`
    }
  });
});`,category:"backend",tags:["monitoring","performance","api"],difficulty:"beginner"},{id:"k8s-deployment-yaml",title:"Kubernetes Deployment YAML",description:"Define a deployment and service for a Node.js app in K8s.",promptText:'Create a Kubernetes "deployment.yaml" file for a Node.js application. Include resource limits (CPU/Memory), a liveness probe, and a LoadBalancer service.',code:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
spec:
  replicas: 3
  template:
    spec:
      containers:
      - name: app
        image: my-app:latest
        resources:
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000`,category:"backend",tags:["devops","kubernetes","infrastructure"],difficulty:"advanced"},{id:"skeleton-loader-grid",title:"Skeleton Loader Grid",description:"A placeholder UI shown while content is loading.",promptText:"Design a skeleton loader for a grid of cards. Use a shimmering animation effect to indicate that content is being fetched.",code:`@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.skeleton {
  background: linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%);
  background-size: 1000px 100%;
  animation: shimmer 2s infinite linear;
}`,category:"ui-ux",tags:["ui","ux","animation"],difficulty:"beginner"},{id:"confetti-success-effect",title:"Confetti Success Effect",description:"A celebratory confetti animation triggered on a successful action.",promptText:'Implement a confetti effect using "canvas-confetti". Trigger it when a user completes a form or makes a purchase.',code:`import confetti from 'canvas-confetti';

const handleSuccess = () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#6366f1', '#a855f7', '#ec4899']
  });
};`,category:"ui-ux",tags:["animation","ux","feedback"],difficulty:"beginner"},{id:"text-reveal-scroll",title:"Text Reveal on Scroll",description:"An animation where text fades or slides in as the user scrolls.",promptText:`Create a text reveal animation using Framer Motion's "whileInView" prop. The text should fade in and move up slightly when it enters the viewport.`,code:`<motion.h2
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  Revolutionary Design
</motion.h2>`,category:"ui-ux",tags:["animation","ux","scroll"],difficulty:"beginner"},{id:"parallax-bg-effect",title:"Parallax Background",description:"A background image that moves at a different speed than the foreground.",promptText:`Implement a parallax background effect using CSS "background-attachment: fixed" or Framer Motion's "useScroll" and "useTransform" for a more controlled effect.`,code:`const { scrollYProgress } = useScroll();
const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

return (
  <div className="relative h-screen overflow-hidden">
    <motion.div style={{ y }} className="absolute inset-0 z-0">
      <img src="/bg.jpg" className="w-full h-full object-cover" />
    </motion.div>
    <div className="relative z-10">Content</div>
  </div>
);`,category:"ui-ux",tags:["ui","animation","scroll"],difficulty:"intermediate"},{id:"floating-action-button",title:"Floating Action Button",description:"A circular button that floats in the bottom corner of the screen.",promptText:"Design a Floating Action Button (FAB). It should have a shadow, a primary color, and an icon. On hover, it should scale up slightly.",code:`<button className="fixed bottom-8 right-8 w-14 h-14 bg-accent text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50">
  <Plus className="w-6 h-6" />
</button>`,category:"ui-ux",tags:["ui","ux","navigation"],difficulty:"beginner"},{id:"bottom-sheet-mobile",title:"Mobile Bottom Sheet",description:"A panel that slides up from the bottom of the screen on mobile.",promptText:'Create a bottom sheet component for mobile devices. It should feature a "handle" at the top and be draggable or dismissible by clicking the overlay.',code:`<motion.div 
  initial={{ y: '100%' }} 
  animate={{ y: 0 }} 
  exit={{ y: '100%' }}
  className="fixed bottom-0 left-0 right-0 bg-card rounded-t-3xl p-6 z-50 shadow-2xl"
>
  <div className="w-12 h-1.5 bg-border rounded-full mx-auto mb-6" />
  {/* content */}
</motion.div>`,category:"ui-ux",tags:["ui","ux","mobile"],difficulty:"intermediate"},{id:"command-palette-ui",title:"Command Palette",description:"A keyboard-accessible search bar for quick actions.",promptText:'Implement a command palette using "kbar" or a custom modal. It should open with "Cmd+K" and allow users to search for and execute commands.',code:`import { KBarProvider, KBarPortal, KBarPositioner, KBarSearch } from 'kbar';

const actions = [{ id: 'home', name: 'Home', perform: () => router.push('/') }];

const App = () => (
  <KBarProvider actions={actions}>
    <KBarPortal>
      <KBarPositioner className="bg-black/50 backdrop-blur-sm">
        <KBarSearch className="p-4 bg-card border border-border rounded-lg w-full max-w-lg" />
      </KBarPositioner>
    </KBarPortal>
  </KBarProvider>
);`,category:"ui-ux",tags:["ui","ux","navigation"],difficulty:"advanced"},{id:"stacked-toasts-ui",title:"Stacked Notification Toasts",description:"Multiple notifications that stack on top of each other.",promptText:'Design a system for stacked notification toasts. New toasts should appear at the top or bottom and push existing ones down/up. Use "sonner" for a polished implementation.',code:`import { Toaster, toast } from 'sonner';

const App = () => (
  <>
    <Toaster position="bottom-right" theme="dark" />
    <button onClick={() => toast.success('Action completed!')}>Show Toast</button>
  </>
);`,category:"ui-ux",tags:["ui","ux","feedback"],difficulty:"intermediate"},{id:"inline-edit-ui",title:"Click-to-Edit Inline",description:"Text that turns into an input field when clicked.",promptText:'Create an inline edit component. When the user clicks on a piece of text, it should switch to an input field. Pressing "Enter" or clicking outside should save the value.',code:`const InlineEdit = ({ value, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [temp, setTemp] = useState(value);

  if (isEditing) {
    return <input 
      autoFocus 
      value={temp} 
      onChange={e => setTemp(e.target.value)}
      onBlur={() => { setIsEditing(false); onSave(temp); }}
      onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()}
    />;
  }
  return <span onClick={() => setIsEditing(true)}>{value}</span>;
};`,category:"ui-ux",tags:["ui","ux","interaction"],difficulty:"intermediate"},{id:"password-strength-meter",title:"Password Strength Meter",description:"A visual indicator of how strong a password is.",promptText:"Build a password strength meter. As the user types, evaluate the password based on length, numbers, symbols, and case. Show a progress bar that changes color (Red -> Yellow -> Green).",code:`const getStrength = (p) => {
  let s = 0;
  if (p.length > 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
};

const colors = ['bg-rose-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500'];`,category:"ui-ux",tags:["ui","ux","security"],difficulty:"beginner"},{id:"file-upload-dropzone",title:"File Upload Dropzone",description:"A drag-and-drop area for uploading files with previews.",promptText:'Implement a file upload dropzone using "react-dropzone". Show a preview of the uploaded images and a progress bar for the upload status.',code:`const { getRootProps, getInputProps } = useDropzone({
  onDrop: acceptedFiles => {
    setFiles(acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file)
    })));
  }
});`,category:"ui-ux",tags:["ui","ux","form"],difficulty:"intermediate"},{id:"otp-input-autofocus",title:"OTP Input (Auto-focus)",description:"A series of inputs for entering a one-time password.",promptText:"Create a 6-digit OTP input component. When a digit is entered, the focus should automatically move to the next input. Support backspace to move focus back.",code:`const handleChange = (e, i) => {
  const val = e.target.value;
  if (val.length === 1 && i < 5) {
    inputRefs.current[i + 1].focus();
  }
};

const handleKeyDown = (e, i) => {
  if (e.key === 'Backspace' && !otp[i] && i > 0) {
    inputRefs.current[i - 1].focus();
  }
};`,category:"ui-ux",tags:["ui","ux","form"],difficulty:"intermediate"},{id:"search-recent-history",title:"Search with History",description:"A search bar that shows recent search queries.",promptText:"Design a search bar that stores recent queries in local storage. When the user clicks the search bar, show a list of their last 5 searches.",code:`const [history, setHistory] = useState(JSON.parse(localStorage.getItem('recent') || '[]'));

const handleSearch = (q) => {
  const next = [q, ...history.filter(h => h !== q)].slice(0, 5);
  setHistory(next);
  localStorage.setItem('recent', JSON.stringify(next));
};`,category:"ui-ux",tags:["ui","ux","search"],difficulty:"intermediate"},{id:"breadcrumbs-collapsible-ui",title:"Collapsible Breadcrumbs",description:"Breadcrumbs that collapse into an ellipsis if they are too long.",promptText:"Implement breadcrumbs that show the first and last two items, and collapse the middle items into an ellipsis (...) if there are more than 4 items.",code:`const items = path.split('/');
const display = items.length > 4 
  ? [items[0], '...', ...items.slice(-2)] 
  : items;`,category:"ui-ux",tags:["ui","navigation","ux"],difficulty:"intermediate"},{id:"pagination-load-more",title:"Load More Pagination",description:"A button to load more content instead of numbered pages.",promptText:'Create a "Load More" pagination system. When the button is clicked, fetch the next set of items and append them to the existing list. Show a loading spinner on the button.',code:`const loadMore = async () => {
  setLoading(true);
  const next = await fetchItems(page + 1);
  setItems(prev => [...prev, ...next]);
  setPage(p => p + 1);
  setLoading(false);
};`,category:"ui-ux",tags:["ui","ux","data"],difficulty:"beginner"},{id:"infinite-scroll-windowed",title:"Windowed Infinite Scroll",description:"Efficient infinite scroll that only renders visible items.",promptText:'Implement infinite scroll using "react-window" or "virtuoso". This is crucial for performance when dealing with thousands of items.',code:`import { FixedSizeList as List } from 'react-window';

const MyList = ({ items }) => (
  <List height={500} itemCount={items.length} itemSize={50} width={300}>
    {({ index, style }) => (
      <div style={style}>{items[index].name}</div>
    )}
  </List>
);`,category:"ui-ux",tags:["performance","data","ux"],difficulty:"advanced"},{id:"progress-bar-gradient-ui",title:"Gradient Progress Bar",description:"A progress bar with a smooth color gradient.",promptText:"Design a progress bar that uses a linear gradient (e.g., Purple to Pink). Add a subtle glow effect to the moving end of the bar.",code:`<div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">
  <motion.div 
    initial={{ width: 0 }}
    animate={{ width: \`\${progress}%\` }}
    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
  />
</div>`,category:"ui-ux",tags:["ui","ux","animation"],difficulty:"beginner"},{id:"rich-content-tooltip",title:"Rich Content Tooltip",description:"A tooltip that can contain images, bold text, and links.",promptText:"Create a rich tooltip using Radix UI Popover or Tooltip. It should support HTML content and have a smooth fade-in animation.",code:`import * as Tooltip from '@radix-ui/react-tooltip';

const RichTooltip = () => (
  <Tooltip.Root>
    <Tooltip.Trigger>Hover me</Tooltip.Trigger>
    <Tooltip.Content className="bg-card p-3 rounded-lg border border-border shadow-xl max-w-xs">
      <img src="/thumb.jpg" className="w-full rounded mb-2" />
      <p className="text-xs">Detailed info about this item...</p>
      <Tooltip.Arrow className="fill-border" />
    </Tooltip.Content>
  </Tooltip.Root>
);`,category:"ui-ux",tags:["ui","ux","component"],difficulty:"intermediate"},{id:"nested-modals-ui",title:"Nested Modals",description:"A modal that opens another modal on top of it.",promptText:"Implement nested modals. Ensure that the second modal appears above the first one and that clicking the overlay of the second modal only closes the second one.",code:`// Ensure z-index management
.modal-overlay-1 { z-index: 100; }
.modal-content-1 { z-index: 101; }
.modal-overlay-2 { z-index: 110; }
.modal-content-2 { z-index: 111; }`,category:"ui-ux",tags:["ui","ux","layout"],difficulty:"intermediate"},{id:"drawer-right-side",title:"Right-side Drawer",description:"A panel that slides in from the right side of the screen.",promptText:'Design a right-side drawer component. It should be used for things like "Cart" or "Settings". Include a close button and a smooth slide-in animation.',code:`<motion.div 
  initial={{ x: '100%' }} 
  animate={{ x: 0 }} 
  exit={{ x: '100%' }}
  className="fixed right-0 top-0 h-full w-80 bg-card border-l border-border z-50 shadow-2xl"
>
  {/* content */}
</motion.div>`,category:"ui-ux",tags:["ui","navigation","layout"],difficulty:"beginner"},{id:"tabs-animated-underline",title:"Animated Tabs Underline",description:"Tabs where the underline slides smoothly between active items.",promptText:`Create a tabs component where the active tab is highlighted by an underline that slides into position using Framer Motion's "layoutId".`,code:`<div className="relative flex gap-8 border-b border-border">
  {tabs.map(tab => (
    <button key={tab} onClick={() => setActive(tab)} className="relative py-4 text-sm font-bold">
      {tab}
      {active === tab && (
        <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
      )}
    </button>
  ))}
</div>`,category:"ui-ux",tags:["ui","navigation","animation"],difficulty:"intermediate"},{id:"accordion-multiple-open",title:"Multi-open Accordion",description:"An accordion where multiple sections can be open at once.",promptText:"Build an accordion component that allows multiple items to be expanded simultaneously. Use a state array to track which IDs are currently open.",code:`const toggle = (id) => {
  setOpenIds(prev => prev.includes(id) 
    ? prev.filter(i => i !== id) 
    : [...prev, id]
  );
};`,category:"ui-ux",tags:["ui","ux","layout"],difficulty:"beginner"},{id:"card-3d-tilt-effect",title:"3D Tilt Card",description:"A card that tilts in 3D space based on mouse position.",promptText:'Implement a 3D tilt effect on a card using "framer-motion" or "vanilla-tilt". The card should follow the mouse movement with a subtle perspective shift.',code:`const x = useMotionValue(0);
const y = useMotionValue(0);
const rotateX = useTransform(y, [-100, 100], [30, -30]);
const rotateY = useTransform(x, [-100, 100], [-30, 30]);

return (
  <motion.div style={{ rotateX, rotateY, perspective: 1000 }}>
    {/* card content */}
  </motion.div>
);`,category:"ui-ux",tags:["ui","animation","ux"],difficulty:"advanced"},{id:"badge-pulse-animation",title:"Animated Pulse Badge",description:"A badge with a subtle pulsing animation to draw attention.",promptText:'Design a badge (e.g., "Live" or "New") that has a pulsing ring animation around it. Use CSS keyframes for the pulse effect.',code:`@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(2); opacity: 0; }
}

.pulse-ring {
  position: absolute;
  inset: 0;
  border: 2px solid currentColor;
  border-radius: 9999px;
  animation: pulse 2s infinite;
}`,category:"ui-ux",tags:["ui","animation","ux"],difficulty:"beginner"},{id:"avatar-status-indicator",title:"Avatar with Status",description:"A user avatar with a small dot indicating online status.",promptText:"Create an avatar component that includes a status indicator (Online, Busy, Offline). The indicator should be positioned in the bottom-right corner of the avatar.",code:'<div className="relative">\n  <img src={url} className="w-12 h-12 rounded-full" />\n  <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-bg ${statusColor}`} />\n</div>',category:"ui-ux",tags:["ui","ux","profile"],difficulty:"beginner"},{id:"alert-action-button",title:"Alert with Action",description:"An alert banner that includes a call-to-action button.",promptText:`Design an alert component (e.g., "Email not verified") that includes a "Resend" button on the right side. Ensure the button matches the alert's theme color.`,code:`<div className="p-4 bg-amber-500/10 border border-amber-500/50 rounded-lg flex items-center justify-between">
  <div className="flex items-center gap-3 text-amber-500">
    <AlertCircle className="w-5 h-5" />
    <span className="text-sm font-medium">Verify your email</span>
  </div>
  <button className="text-xs font-bold uppercase bg-amber-500 text-black px-3 py-1 rounded">Resend</button>
</div>`,category:"ui-ux",tags:["ui","ux","feedback"],difficulty:"beginner"},{id:"popover-with-arrow-ui",title:"Popover with Arrow",description:"A popover menu that includes a small arrow pointing to the trigger.",promptText:"Implement a popover using Radix UI. Ensure it has a small arrow (triangle) that is perfectly aligned with the trigger button.",code:`import * as Popover from '@radix-ui/react-popover';

const MyPopover = () => (
  <Popover.Root>
    <Popover.Trigger>Options</Popover.Trigger>
    <Popover.Content className="bg-card border border-border p-4 rounded-lg shadow-xl">
      <Popover.Arrow className="fill-border" />
      {/* content */}
    </Popover.Content>
  </Popover.Root>
);`,category:"ui-ux",tags:["ui","ux","component"],difficulty:"beginner"},{id:"context-menu-icons-ui",title:"Context Menu with Icons",description:"A right-click menu where each item has an icon.",promptText:"Design a context menu using Radix UI. Each menu item should have a Lucide icon on the left and a keyboard shortcut hint on the right.",code:`<ContextMenu.Item className="flex items-center justify-between p-2 hover:bg-accent rounded cursor-pointer">
  <div className="flex items-center gap-2">
    <Copy className="w-4 h-4" /> Copy
  </div>
  <span className="text-[10px] opacity-50">⌘C</span>
</ContextMenu.Item>`,category:"ui-ux",tags:["ui","ux","component"],difficulty:"intermediate"},{id:"oauth2-google-flow",title:"Google OAuth2 Flow",description:'Implement Google login using "passport-google-oauth20".',promptText:"Set up a Google OAuth2 authentication flow in Express. Include the strategy configuration, the login route, and the callback route that handles the user profile.",code:`passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => {
    User.findOrCreate({ googleId: profile.id }, done);
  }
));`,category:"backend",tags:["auth","security","integration"],difficulty:"intermediate"},{id:"password-reset-flow",title:"Password Reset Flow",description:'Secure "Forgot Password" logic with tokens and expiration.',promptText:"Implement a password reset flow. Generate a secure random token, store it in the database with an expiration time, and send a reset link to the user's email.",code:`const token = crypto.randomBytes(32).toString('hex');
const expires = Date.now() + 3600000; // 1 hour

await db.user.update({ 
  where: { email }, 
  data: { resetToken: token, resetExpires: expires } 
});`,category:"backend",tags:["auth","security","logic"],difficulty:"intermediate"},{id:"cors-config-express",title:"CORS Configuration",description:"Securely configure Cross-Origin Resource Sharing.",promptText:'Set up the "cors" middleware in Express. Allow only specific origins, methods, and headers. Include support for credentials (cookies).',code:`app.use(cors({
  origin: ['https://myapp.com', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
}));`,category:"backend",tags:["security","middleware","node.js"],difficulty:"beginner"},{id:"xss-protection-helmet",title:"XSS Protection with Helmet",description:"Use security headers to prevent XSS and other attacks.",promptText:'Configure "helmet" middleware in Express. Specifically, set up a Content Security Policy (CSP) that only allows scripts from your own domain and trusted CDNs.',code:`app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "https://trusted-cdn.com"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
}));`,category:"backend",tags:["security","middleware","node.js"],difficulty:"intermediate"},{id:"http2-server-push",title:"HTTP/2 Server Push",description:"Proactively send assets to the client before they are requested.",promptText:'Configure a Node.js server (using "spdy" or native "http2") to use Server Push for critical assets like "style.css" and "main.js".',code:`const stream = res.push('/style.css', {
  request: { accept: '*/*' },
  response: { 'content-type': 'text/css' }
});
stream.end('body { background: red; }');`,category:"backend",tags:["performance","node.js","advanced"],difficulty:"advanced"},{id:"stripe-checkout-session",title:"Stripe Checkout Session",description:"Create a hosted payment page for your customers.",promptText:"Implement a route that creates a Stripe Checkout Session. Include line items, success/cancel URLs, and metadata for tracking the order.",code:`const session = await stripe.checkout.sessions.create({
  payment_method_types: ['card'],
  line_items: [{
    price_data: { currency: 'usd', product_data: { name: 'T-shirt' }, unit_amount: 2000 },
    quantity: 1,
  }],
  mode: 'payment',
  success_url: 'https://example.com/success',
  cancel_url: 'https://example.com/cancel',
});`,category:"backend",tags:["integration","payments","stripe"],difficulty:"intermediate"},{id:"twilio-sms-otp",title:"Twilio SMS OTP",description:"Send a 6-digit code to a user's phone via SMS.",promptText:"Use the Twilio SDK to send an SMS message containing a generated OTP. Handle errors like invalid phone numbers or account balance issues.",code:`const client = require('twilio')(sid, auth);

await client.messages.create({
  body: \`Your verification code is: \${otp}\`,
  from: '+1234567890',
  to: userPhone
});`,category:"backend",tags:["integration","sms","auth"],difficulty:"intermediate"},{id:"prometheus-metrics-api",title:"Prometheus Metrics API",description:"Expose application metrics for monitoring with Prometheus.",promptText:'Use "prom-client" to expose a "/metrics" endpoint in Express. Track the number of HTTP requests and their response times.',code:`const client = require('prom-client');
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ timeout: 5000 });

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});`,category:"backend",tags:["monitoring","performance","devops"],difficulty:"intermediate"},{id:"deep-clone-utility",title:"Deep Clone Utility",description:"Create a complete copy of an object, including nested structures.",promptText:'Write a robust deep clone function that handles nested objects, arrays, and dates. Avoid using "JSON.parse(JSON.stringify())" to preserve non-JSON types.',code:`const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  const copy = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    copy[key] = deepClone(obj[key]);
  }
  return copy;
};`,category:"backend",tags:["utility","javascript","logic"],difficulty:"intermediate"},{id:"memoize-function-utility",title:"Memoize Function",description:"Cache the results of a function based on its arguments.",promptText:'Implement a "memoize" utility function. It should store the results of expensive function calls and return the cached result when the same inputs occur again.',code:`const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};`,category:"backend",tags:["utility","performance","javascript"],difficulty:"intermediate"},{id:"scroll-progress-bar",title:"Scroll Progress Bar",description:"A thin bar at the top of the page that fills as you scroll.",promptText:"Create a scroll progress indicator. It should be a fixed bar at the very top of the window that expands horizontally from 0% to 100% based on the current scroll position.",code:`const { scrollYProgress } = useScroll();

return (
  <motion.div 
    className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[100]"
    style={{ scaleX: scrollYProgress }}
  />
);`,category:"ui-ux",tags:["ui","ux","scroll"],difficulty:"beginner"},{id:"scroll-to-top-btn",title:"Scroll to Top Button",description:"A button that appears after scrolling down and takes you back to the top.",promptText:'Implement a "Scroll to Top" button. It should only be visible after the user has scrolled down 400px. Clicking it should smoothly animate the scroll back to the top of the page.',code:`const [visible, setVisible] = useState(false);

useEffect(() => {
  const toggle = () => setVisible(window.scrollY > 400);
  window.addEventListener('scroll', toggle);
  return () => window.removeEventListener('scroll', toggle);
}, []);

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });`,category:"ui-ux",tags:["ui","ux","navigation"],difficulty:"beginner"},{id:"cookie-consent-banner",title:"Cookie Consent Banner",description:"A banner to inform users about cookie usage and get their consent.",promptText:'Design a cookie consent banner. It should appear at the bottom of the screen, explain that the site uses cookies, and have "Accept" and "Decline" buttons. Store the choice in local storage.',code:`<AnimatePresence>
  {!accepted && (
    <motion.div 
      initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }}
      className="fixed bottom-4 left-4 right-4 p-6 bg-card border border-border rounded-xl shadow-2xl z-50 flex flex-col md:flex-row items-center gap-4"
    >
      <p className="text-sm flex-1">We use cookies to improve your experience. By continuing, you agree to our use of cookies.</p>
      <div className="flex gap-2">
        <button onClick={() => setAccepted(true)} className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-bold">Accept</button>
        <button onClick={() => setAccepted(true)} className="px-4 py-2 rounded-lg text-sm font-bold border border-border">Decline</button>
      </div>
    </motion.div>
  )}
</AnimatePresence>`,category:"ui-ux",tags:["ui","ux","legal"],difficulty:"beginner"},{id:"newsletter-signup-inline",title:"Inline Newsletter Signup",description:"A simple form for subscribing to a newsletter, placed within content.",promptText:'Create an inline newsletter signup form. It should have an email input and a "Subscribe" button. Add a success message that appears after the user submits their email.',code:`<form className="flex gap-2 max-w-md mx-auto p-4 bg-accent/5 rounded-xl border border-accent/20">
  <input type="email" placeholder="Enter your email" className="flex-1 bg-transparent border-none outline-none text-sm" />
  <button className="bg-accent text-white px-6 py-2 rounded-lg text-sm font-bold">Join</button>
</form>`,category:"ui-ux",tags:["ui","ux","form"],difficulty:"beginner"},{id:"search-voice-input",title:"Search with Voice Icon",description:"A search bar that includes a microphone icon for voice search.",promptText:"Design a search bar that has a magnifying glass icon on the left and a microphone icon on the right. The microphone icon should have a hover effect indicating voice input capability.",code:`<div className="relative group">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
  <input className="w-full pl-10 pr-10 py-2 bg-black/20 border border-border rounded-full focus:border-accent outline-none" />
  <Mic className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary cursor-pointer hover:text-accent" />
</div>`,category:"ui-ux",tags:["ui","ux","search"],difficulty:"beginner"},{id:"notification-center-dropdown",title:"Notification Center",description:"A dropdown menu showing a list of recent notifications.",promptText:'Implement a notification center dropdown. It should show a list of notifications with icons, titles, and timestamps. Include a "Mark all as read" button at the top.',code:`<div className="w-80 bg-card border border-border rounded-xl shadow-2xl overflow-hidden">
  <div className="p-4 border-b border-border flex justify-between items-center">
    <h4 className="font-bold">Notifications</h4>
    <button className="text-[10px] text-accent font-bold uppercase">Mark all read</button>
  </div>
  <div className="max-h-96 overflow-y-auto">
    {notifications.map(n => (
      <div key={n.id} className="p-4 hover:bg-white/5 border-b border-border last:border-0 flex gap-3">
        <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent">
          {n.icon}
        </div>
        <div>
          <div className="text-sm font-medium">{n.title}</div>
          <div className="text-[10px] text-text-secondary">{n.time}</div>
        </div>
      </div>
    ))}
  </div>
</div>`,category:"ui-ux",tags:["ui","ux","component"],difficulty:"intermediate"},{id:"user-profile-dropdown",title:"User Profile Dropdown",description:"A menu that appears when clicking on the user's avatar.",promptText:`Design a user profile dropdown. It should show the user's name and email at the top, followed by links to "Profile", "Settings", and a "Logout" button with a red icon.`,code:`<div className="w-56 bg-card border border-border rounded-xl shadow-2xl p-2">
  <div className="p-3 border-b border-border mb-2">
    <div className="font-bold text-sm">John Doe</div>
    <div className="text-xs text-text-secondary">john@example.com</div>
  </div>
  <div className="space-y-1">
    <button className="w-full text-left p-2 hover:bg-white/5 rounded-lg text-sm flex items-center gap-2"><User className="w-4 h-4" /> Profile</button>
    <button className="w-full text-left p-2 hover:bg-white/5 rounded-lg text-sm flex items-center gap-2 text-rose-500"><LogOut className="w-4 h-4" /> Logout</button>
  </div>
</div>`,category:"ui-ux",tags:["ui","ux","navigation"],difficulty:"beginner"},{id:"language-switcher-ui",title:"Language Switcher",description:"A dropdown for selecting the website's language.",promptText:"Create a language switcher component. It should show the current language with its flag and name. Clicking it should open a list of available languages with their flags.",code:`<div className="flex items-center gap-2 p-2 border border-border rounded-lg cursor-pointer hover:bg-white/5">
  <span className="text-lg">🇺🇸</span>
  <span className="text-sm font-bold">English</span>
  <ChevronDown className="w-4 h-4 opacity-50" />
</div>`,category:"ui-ux",tags:["ui","ux","navigation"],difficulty:"beginner"},{id:"theme-switcher-toggle",title:"Theme Switcher Toggle",description:"A toggle switch for switching between Light and Dark modes.",promptText:"Implement a theme switcher toggle. It should have icons for Sun and Moon. Use Framer Motion to animate the switch and the icons when the theme changes.",code:`<button onClick={toggleTheme} className="relative w-14 h-8 bg-black/20 rounded-full p-1 border border-border">
  <motion.div 
    animate={{ x: theme === 'dark' ? 24 : 0 }}
    className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg"
  >
    {theme === 'dark' ? <Moon className="w-3 h-3 text-black" /> : <Sun className="w-3 h-3 text-black" />}
  </motion.div>
</button>`,category:"ui-ux",tags:["ui","ux","interaction"],difficulty:"intermediate"},{id:"social-share-sticky",title:"Sticky Social Share",description:"A vertical bar of social media share buttons that stays fixed on the side.",promptText:"Design a sticky social share bar. It should be fixed to the left or right side of the screen on desktop and contain icons for Twitter, Facebook, LinkedIn, and Copy Link.",code:`<div className="fixed left-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-40">
  {['Twitter', 'Facebook', 'Linkedin', 'Link'].map(p => (
    <button key={p} className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all">
      <Icon name={p} className="w-4 h-4" />
    </button>
  ))}
</div>`,category:"ui-ux",tags:["ui","ux","social"],difficulty:"beginner"},{id:"image-zoom-hover",title:"Image Zoom on Hover",description:"An effect where an image zooms in slightly when hovered over.",promptText:'Create an image zoom effect. The image should be contained within a div with "overflow: hidden". On hover, the image should scale up smoothly by 10-20%.',code:`<div className="overflow-hidden rounded-xl aspect-video">
  <img 
    src="/photo.jpg" 
    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
  />
</div>`,category:"ui-ux",tags:["ui","ux","animation"],difficulty:"beginner"},{id:"image-comparison-slider",title:"Before/After Image Slider",description:"A slider that lets users compare two images side-by-side.",promptText:'Implement a before/after image comparison slider. Users should be able to drag a vertical handle to reveal more of the "after" image over the "before" image.',code:`<div className="relative w-full aspect-video overflow-hidden rounded-xl">
  <img src="/after.jpg" className="absolute inset-0 w-full h-full object-cover" />
  <div 
    className="absolute inset-0 w-full h-full object-cover" 
    style={{ clipPath: \`inset(0 \${100 - position}% 0 0)\` }}
  >
    <img src="/before.jpg" className="w-full h-full object-cover" />
  </div>
  <input type="range" value={position} onChange={e => setPosition(e.target.value)} className="absolute inset-0 opacity-0 cursor-ew-resize" />
</div>`,category:"ui-ux",tags:["ui","ux","interaction"],difficulty:"advanced"},{id:"chat-widget-floating",title:"Floating Chat Widget",description:"A small chat icon that opens a chat window when clicked.",promptText:"Design a floating chat widget. It should be a circular icon in the bottom-right. Clicking it should open a small chat window with a header, message area, and input field.",code:`<div className="fixed bottom-8 right-8 z-50">
  <AnimatePresence>
    {isOpen && (
      <motion.div initial={{ opacity: 0, scale: 0.8, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8, y: 20 }} className="mb-4 w-80 h-96 bg-card border border-border rounded-2xl shadow-2xl flex flex-col">
        <div className="p-4 bg-accent text-white rounded-t-2xl font-bold">Support Chat</div>
        <div className="flex-1 p-4 overflow-y-auto">...</div>
        <div className="p-4 border-t border-border">
          <input className="w-full bg-black/20 p-2 rounded-lg outline-none" placeholder="Type a message..." />
        </div>
      </motion.div>
    )}
  </AnimatePresence>
  <button onClick={() => setIsOpen(!isOpen)} className="w-14 h-14 bg-accent text-white rounded-full shadow-2xl flex items-center justify-center">
    {isOpen ? <X /> : <MessageCircle />}
  </button>
</div>`,category:"ui-ux",tags:["ui","ux","chat"],difficulty:"intermediate"},{id:"feedback-side-tab",title:"Side Feedback Tab",description:"A small tab on the side of the screen for quick feedback.",promptText:'Create a feedback tab that sticks to the right side of the screen. It should be rotated 90 degrees and say "Feedback". Clicking it should open a feedback form.',code:`<button className="fixed right-0 top-1/2 -translate-y-1/2 translate-x-1/2 -rotate-90 bg-accent text-white px-4 py-2 rounded-t-lg font-bold text-xs z-40">
  Feedback
</button>`,category:"ui-ux",tags:["ui","ux","feedback"],difficulty:"beginner"},{id:"pricing-card-highlight",title:"Highlighted Pricing Card",description:'A pricing card that stands out from others (e.g., "Most Popular").',promptText:'Design a pricing grid where the middle card is slightly larger, has a different border color, and features a "Most Popular" badge at the top.',code:`<div className="relative p-8 bg-card border-2 border-accent rounded-2xl shadow-2xl scale-105 z-10">
  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">Most Popular</div>
  <h3 className="text-2xl font-black mb-2">Pro Plan</h3>
  <div className="text-4xl font-black mb-6">$29<span className="text-sm opacity-50">/mo</span></div>
  <ul className="space-y-3 mb-8">...</ul>
  <button className="w-full bg-accent text-white py-3 rounded-xl font-bold">Get Started</button>
</div>`,category:"ui-ux",tags:["ui","layout","marketing"],difficulty:"beginner"},{id:"testimonial-card-rating",title:"Testimonial with Rating",description:"A testimonial card that includes a star rating.",promptText:"Create a testimonial card. It should show the customer's rating (5 stars), their quote, and their name/title. Use a soft background color and a subtle shadow.",code:`<div className="p-6 bg-white/5 rounded-2xl border border-white/10">
  <div className="flex gap-1 mb-4">
    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />)}
  </div>
  <p className="text-lg mb-6">"This tool changed my workflow completely."</p>
  <div className="font-bold">Sarah Jenkins</div>
  <div className="text-xs text-text-secondary">Product Designer</div>
</div>`,category:"ui-ux",tags:["ui","ux","marketing"],difficulty:"beginner"},{id:"faq-item-icon-ui",title:"FAQ Item with Icon",description:"An FAQ item that uses an icon to indicate expansion.",promptText:"Design an FAQ item. It should have the question on the left and a plus/minus icon on the right. When expanded, the icon should rotate, and the answer should slide down.",code:`<div className="border-b border-border py-4">
  <button onClick={toggle} className="w-full flex justify-between items-center text-left font-bold">
    {question}
    <Plus className={\`w-4 h-4 transition-transform \${isOpen ? 'rotate-45' : ''}\`} />
  </button>
  <AnimatePresence>
    {isOpen && (
      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
        <p className="pt-4 text-text-secondary">{answer}</p>
      </motion.div>
    )}
  </AnimatePresence>
</div>`,category:"ui-ux",tags:["ui","ux","layout"],difficulty:"beginner"},{id:"footer-newsletter-ui",title:"Footer with Newsletter",description:"A comprehensive footer that includes a newsletter signup form.",promptText:"Design a multi-column footer. One column should be dedicated to a newsletter signup with a title, description, and input/button.",code:`<div className="grid grid-cols-1 lg:grid-cols-4 gap-12 py-16 border-t border-border">
  <div className="lg:col-span-2">
    <h4 className="font-bold mb-4">Stay Updated</h4>
    <p className="text-sm text-text-secondary mb-6">Get the latest news and updates delivered to your inbox.</p>
    <form className="flex gap-2">
      <input className="bg-black/20 border border-border rounded-lg px-4 py-2 flex-1 outline-none" placeholder="Email address" />
      <button className="bg-accent text-white px-6 py-2 rounded-lg font-bold">Join</button>
    </form>
  </div>
  {/* other columns */}
</div>`,category:"ui-ux",tags:["ui","layout","navigation"],difficulty:"beginner"},{id:"header-mega-menu-ui",title:"Header Mega Menu",description:"A large dropdown menu that contains multiple columns of links.",promptText:'Implement a mega menu in your header. When hovering over a "Products" link, a large panel should appear covering the width of the container, showing categorized links with icons.',code:`<div className="absolute top-full left-0 w-full bg-card border border-border rounded-b-2xl shadow-2xl p-8 grid grid-cols-3 gap-8">
  <div>
    <h5 className="font-bold mb-4 text-accent uppercase text-[10px]">Solutions</h5>
    <ul className="space-y-4">
      <li className="flex items-center gap-3 hover:text-accent cursor-pointer">
        <Cloud className="w-5 h-5" /> Cloud Hosting
      </li>
    </ul>
  </div>
  {/* more columns */}
</div>`,category:"ui-ux",tags:["ui","navigation","ux"],difficulty:"advanced"},{id:"sidebar-submenus-ui",title:"Sidebar with Submenus",description:"A sidebar where items can be expanded to show sub-links.",promptText:"Create a sidebar where some items have nested sub-links. Clicking a parent item should expand/collapse its children with a smooth animation.",code:`const MenuItem = ({ item }) => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)} className="w-full flex justify-between p-2 hover:bg-white/5 rounded">
        {item.label} <ChevronDown className={\`w-4 h-4 \${open ? 'rotate-180' : ''}\`} />
      </button>
      {open && <div className="pl-6 space-y-1">{item.children.map(c => <Link key={c}>{c}</Link>)}</div>}
    </div>
  );
};`,category:"ui-ux",tags:["ui","navigation","ux"],difficulty:"intermediate"},{id:"dashboard-line-chart",title:"Dashboard Line Chart",description:"A chart for displaying trends over time.",promptText:"Implement a line chart using Recharts. It should show a smooth curve (monotone), have a gradient fill under the line, and include a customized tooltip.",code:`import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const MyChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <AreaChart data={data}>
      <defs>
        <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
        </linearGradient>
      </defs>
      <XAxis dataKey="name" hide />
      <YAxis hide />
      <Tooltip />
      <Area type="monotone" dataKey="uv" stroke="#6366f1" fillOpacity={1} fill="url(#colorUv)" />
    </AreaChart>
  </ResponsiveContainer>
);`,category:"ui-ux",tags:["visualization","dashboard","data"],difficulty:"intermediate"},{id:"settings-profile-upload",title:"Profile Picture Upload",description:"A settings UI for uploading and previewing a profile picture.",promptText:'Design a profile picture upload UI. It should show the current avatar, a "Change" button that opens a file picker, and a "Remove" button.',code:`<div className="flex items-center gap-6">
  <img src={preview || current} className="w-20 h-20 rounded-full object-cover" />
  <div className="flex gap-2">
    <button className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-bold">Change</button>
    <button className="text-rose-500 px-4 py-2 rounded-lg text-sm font-bold border border-rose-500/20">Remove</button>
  </div>
</div>`,category:"ui-ux",tags:["ui","ux","settings"],difficulty:"beginner"},{id:"auth-password-toggle",title:"Password Visibility Toggle",description:"An eye icon to show or hide the password in an input field.",promptText:'Implement a password visibility toggle. Add an eye/eye-off icon inside the password input field that switches the input type between "password" and "text".',code:`<div className="relative">
  <input type={show ? 'text' : 'password'} className="w-full pr-10 ..." />
  <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100">
    {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
  </button>
</div>`,category:"ui-ux",tags:["ui","ux","auth"],difficulty:"beginner"},{id:"error-404-search",title:"404 Page with Search",description:"A 404 error page that helps users find what they were looking for.",promptText:'Design a 404 page. It should have a large "404" heading, a helpful message, a search bar, and a "Go Home" button.',code:`<div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
  <h1 className="text-9xl font-black text-accent/20">404</h1>
  <h2 className="text-4xl font-black mb-4">Page Not Found</h2>
  <p className="text-text-secondary mb-8">The page you're looking for doesn't exist. Try searching below.</p>
  <div className="w-full max-w-md mb-8">
    <input className="w-full bg-black/20 border border-border rounded-full px-6 py-3 outline-none" placeholder="Search our site..." />
  </div>
  <button className="bg-accent text-white px-8 py-3 rounded-full font-bold">Back to Home</button>
</div>`,category:"ui-ux",tags:["ui","layout","error"],difficulty:"beginner"},{id:"landing-hero-cta",title:"Hero with Dual CTA",description:"A hero section with a primary and secondary call to action.",promptText:'Design a landing page hero section. It should have a bold headline, a subheadline, and two buttons: "Get Started" (Primary) and "Learn More" (Secondary).',code:`<section className="py-24 text-center">
  <h1 className="text-7xl font-black mb-6 leading-tight">Build the Future <br/> <span className="text-accent">Faster.</span></h1>
  <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-10">The ultimate platform for modern developers to create, deploy, and scale.</p>
  <div className="flex justify-center gap-4">
    <button className="bg-accent text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-accent/20">Get Started</button>
    <button className="bg-white/5 border border-white/10 px-8 py-4 rounded-xl font-bold text-lg">Learn More</button>
  </div>
</section>`,category:"ui-ux",tags:["ui","layout","marketing"],difficulty:"beginner"},{id:"auth-refresh-token-logic",title:"Refresh Token Logic",description:"Implement secure token refreshing to keep users logged in.",promptText:'Write a backend logic for refreshing JWT tokens. When the access token expires, the client sends a refresh token to a "/refresh" endpoint to get a new access token.',code:`app.post('/refresh', (req, res) => {
  const { refreshToken } = req.cookies;
  if (!refreshToken) return res.sendStatus(401);
  
  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    const accessToken = generateAccessToken({ name: user.name });
    res.json({ accessToken });
  });
});`,category:"backend",tags:["auth","security","logic"],difficulty:"advanced"},{id:"csrf-protection-csurf",title:"CSRF Protection",description:"Prevent Cross-Site Request Forgery attacks.",promptText:'Configure "csurf" middleware in Express. Set it up to use cookies and provide a route that returns the CSRF token to the client.',code:`const csrfProtection = csrf({ cookie: true });
app.use(cookieParser());

app.get('/api/csrf-token', csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});`,category:"backend",tags:["security","middleware","node.js"],difficulty:"intermediate"},{id:"redis-caching-middleware",title:"Redis Caching Middleware",description:"Automatically cache API responses in Redis.",promptText:"Create a middleware that caches the response of a route in Redis for a specific duration. Subsequent requests should return the cached data instead of hitting the database.",code:`const cache = (duration) => async (req, res, next) => {
  const key = req.originalUrl;
  const cached = await redis.get(key);
  if (cached) return res.json(JSON.parse(cached));
  
  res.sendResponse = res.json;
  res.json = (body) => {
    redis.setex(key, duration, JSON.stringify(body));
    res.sendResponse(body);
  };
  next();
};`,category:"backend",tags:["performance","redis","middleware"],difficulty:"advanced"},{id:"image-optimization-sharp-1",title:"Image Optimization",description:'Resize and compress images on the fly using "sharp".',promptText:"Implement an image processing route. It should take an image URL or buffer, resize it to a specific width, and convert it to a modern format like WebP.",code:`const sharp = require('sharp');

app.post('/optimize', async (req, res) => {
  const buffer = await sharp(req.file.buffer)
    .resize(800)
    .webp({ quality: 80 })
    .toBuffer();
  res.type('image/webp').send(buffer);
});`,category:"backend",tags:["performance","media","node.js"],difficulty:"intermediate"},{id:"paypal-webhook-verification",title:"PayPal Webhook Verification",description:"Securely handle PayPal payment notifications.",promptText:"Implement a route to handle PayPal webhooks. Verify the signature of the incoming request using the PayPal SDK to ensure it originated from PayPal.",code:`app.post('/paypal-webhook', async (req, res) => {
  const authAlgo = req.headers['paypal-auth-algo'];
  const certUrl = req.headers['paypal-cert-url'];
  // Use PayPal SDK to verify signature...
  if (verified) {
    const event = req.body;
    if (event.event_type === 'PAYMENT.CAPTURE.COMPLETED') { /* ... */ }
  }
});`,category:"backend",tags:["integration","payments","security"],difficulty:"advanced"},{id:"twilio-voice-call",title:"Twilio Voice Call",description:"Trigger an automated phone call with a custom message.",promptText:'Use the Twilio SDK to initiate a phone call. Provide a TwiML URL or XML string that defines what the user hears when they answer (e.g., a "Say" command).',code:`await client.calls.create({
  twiml: '<Response><Say>Hello! This is an automated call.</Say></Response>',
  to: userPhone,
  from: '+1234567890'
});`,category:"backend",tags:["integration","voice","node.js"],difficulty:"intermediate"},{id:"sendgrid-templates-email",title:"SendGrid Dynamic Templates",description:"Send emails using pre-designed templates in SendGrid.",promptText:'Implement a function to send an email using a SendGrid Dynamic Template ID. Pass dynamic data (like "first_name" or "order_id") to the template.',code:`await sgMail.send({
  to: user.email,
  from: 'noreply@myapp.com',
  templateId: 'd-1234567890abcdef',
  dynamicTemplateData: {
    first_name: user.name,
    order_id: order.id
  }
});`,category:"backend",tags:["integration","email","node.js"],difficulty:"intermediate"},{id:"sentry-performance-monitoring",title:"Sentry Performance",description:"Track transaction times and database queries in Sentry.",promptText:"Configure Sentry performance monitoring in Express. Wrap your routes in a transaction and ensure that database queries are automatically traced.",code:`Sentry.init({
  dsn: process.env.SENTRY_DSN,
  integrations: [new Sentry.Integrations.Http({ tracing: true })],
  tracesSampleRate: 1.0,
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.tracingHandler());`,category:"backend",tags:["monitoring","performance","integration"],difficulty:"intermediate"},{id:"log-rotation-winston",title:"Log Rotation with Winston",description:"Automatically rotate log files to prevent them from growing too large.",promptText:'Set up "winston" with "winston-daily-rotate-file". Configure it to keep logs for 14 days and limit each file to 20MB.',code:`const winston = require('winston');
require('winston-daily-rotate-file');

const transport = new winston.transports.DailyRotateFile({
  filename: 'application-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  maxSize: '20m',
  maxFiles: '14d'
});`,category:"backend",tags:["monitoring","node.js","devops"],difficulty:"intermediate"},{id:"debounce-utility-function",title:"Debounce Function",description:"Delay a function execution until a certain amount of time has passed since the last call.",promptText:'Write a "debounce" utility function. This is essential for optimizing search inputs or window resize events to avoid excessive function calls.',code:`const debounce = (fn, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};`,category:"backend",tags:["utility","performance","javascript"],difficulty:"beginner"},{id:"throttle-utility-function",title:"Throttle Function",description:"Ensure a function is called at most once every X milliseconds.",promptText:'Implement a "throttle" utility function. This is useful for scroll events or mouse movements where you want to limit the frequency of updates.',code:`const throttle = (fn, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};`,category:"backend",tags:["utility","performance","javascript"],difficulty:"beginner"},{id:"glassmorphism-card",title:"Glassmorphism Card",description:"A frosted glass effect card using backdrop-filter.",promptText:"Create a card with a semi-transparent background, backdrop-filter blur, and a subtle border to achieve a modern glassmorphism look.",code:`<div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-xl">
  <h3 className="text-white font-bold">Glass Card</h3>
  <p className="text-white/70">Modern UI effect.</p>
</div>`,category:"ui-ux",tags:["css","glassmorphism","modern"],difficulty:"beginner"},{id:"neumorphism-button",title:"Neumorphism Button",description:"A soft UI button with inner and outer shadows.",promptText:"Design a button that appears to be extruded from the background using dual box-shadows (light and dark) for a neumorphic effect.",code:`<button className="bg-[#e0e0e0] shadow-[20px_20px_60px_#bebebe,-20px_-20px_60px_#ffffff] rounded-xl px-8 py-4 active:shadow-inner transition-all">
  Neumorphic
</button>`,category:"ui-ux",tags:["css","neumorphism","shadows"],difficulty:"beginner"},{id:"animated-gradient-text",title:"Animated Gradient Text",description:"Text with a moving gradient background.",promptText:"Apply a linear gradient to text and animate its background-position to create a shimmering, moving color effect.",code:`<h1 className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x font-black text-5xl">
  Shimmering Text
</h1>

/* CSS */
@keyframes gradient-x {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}
.animate-gradient-x {
  background-size: 200% 200%;
  animation: gradient-x 3s linear infinite;
}
`,category:"ui-ux",tags:["css","animation","typography"],difficulty:"beginner"},{id:"custom-scrollbar-styling",title:"Custom Scrollbar Styling",description:"Tailwind utility for styling browser scrollbars.",promptText:"Use Tailwind CSS to customize the width, color, and border-radius of the scrollbar thumb and track.",code:`<div className="overflow-y-auto scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200 h-64">
  {/* Content */}
</div>

/* CSS */
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: #f1f1f1; }
::-webkit-scrollbar-thumb { background: #888; border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: #555; }`,category:"ui-ux",tags:["css","scrollbar","ui"],difficulty:"beginner"},{id:"infinite-marquee-css",title:"Infinite Marquee (CSS)",description:"A smooth, looping marquee without JavaScript.",promptText:"Create a horizontal marquee that loops infinitely using CSS animations. Ensure the content is duplicated to prevent gaps.",code:`<div className="overflow-hidden whitespace-nowrap">
  <div className="inline-block animate-marquee">
    <span className="mx-4">Item 1</span>
    <span className="mx-4">Item 2</span>
    <span className="mx-4">Item 3</span>
  </div>
  <div className="inline-block animate-marquee">
    <span className="mx-4">Item 1</span>
    <span className="mx-4">Item 2</span>
    <span className="mx-4">Item 3</span>
  </div>
</div>

/* CSS */
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-100%); }
}
.animate-marquee {
  animation: marquee 20s linear infinite;
}`,category:"ui-ux",tags:["css","animation","marquee"],difficulty:"beginner"},{id:"typewriter-effect-motion",title:"Typewriter Effect",description:"Animated text reveal like a typewriter.",promptText:"Use Framer Motion to animate each character of a string with a slight delay, creating a typewriter typing effect.",code:`const text = "Hello World";
const characters = text.split("");

return (
  <motion.div>
    {characters.map((char, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: i * 0.1 }}
      >
        {char}
      </motion.span>
    ))}
  </motion.div>
);`,category:"ui-ux",tags:["animation","motion","typography"],difficulty:"intermediate"},{id:"magnetic-button-effect",title:"Magnetic Button",description:"Button that follows the cursor slightly on hover.",promptText:'Implement a "magnetic" effect where a button slightly moves towards the mouse cursor when it gets close, using Framer Motion or vanilla JS.',code:`const [position, setPosition] = useState({ x: 0, y: 0 });

const handleMouseMove = (e) => {
  const { clientX, clientY, currentTarget } = e;
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  const x = (clientX - (left + width / 2)) * 0.3;
  const y = (clientY - (top + height / 2)) * 0.3;
  setPosition({ x, y });
};

return (
  <motion.button
    onMouseMove={handleMouseMove}
    onMouseLeave={() => setPosition({ x: 0, y: 0 })}
    animate={{ x: position.x, y: position.y }}
    className="px-6 py-3 bg-blue-600 text-white rounded-lg"
  >
    Magnetic
  </motion.button>
);`,category:"ui-ux",tags:["animation","interaction","motion"],difficulty:"advanced"},{id:"spotlight-hover-effect",title:"Spotlight Hover Effect",description:"A radial gradient that follows the mouse over a card.",promptText:'Create a card where a radial gradient "spotlight" follows the mouse cursor, revealing details or highlighting the border.',code:`const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
};

return (
  <div
    onMouseMove={handleMouseMove}
    className="relative group p-8 bg-gray-900 rounded-xl overflow-hidden"
  >
    <div
      className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition duration-300"
      style={{
        background: \`radial-gradient(600px circle at \${mousePos.x}px \${mousePos.y}px, rgba(255,255,255,0.1), transparent 40%)\`
      }}
    />
    <h3 className="text-white">Spotlight Card</h3>
  </div>
);`,category:"ui-ux",tags:["css","interaction","gradient"],difficulty:"intermediate"},{id:"animated-underline-link",title:"Animated Underline Link",description:"Link underline that expands from center on hover.",promptText:"Style a link with a pseudo-element underline that has a width of 0 and expands to 100% from the center when hovered.",code:`<a className="relative group text-blue-600">
  Hover Me
  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full group-hover:left-0" />
</a>`,category:"ui-ux",tags:["css","interaction","typography"],difficulty:"beginner"},{id:"image-reveal-on-scroll",title:"Image Reveal on Scroll",description:"Image that slides into view as you scroll down.",promptText:`Use Framer Motion and "useInView" to animate an image's opacity and position when it enters the viewport.`,code:`const ref = useRef(null);
const isInView = useInView(ref, { once: true });

return (
  <motion.div
    ref={ref}
    initial={{ opacity: 0, y: 50 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.8 }}
  >
    <img src="/image.jpg" className="rounded-lg shadow-lg" />
  </motion.div>
);`,category:"ui-ux",tags:["animation","motion","scroll"],difficulty:"intermediate"},{id:"liquid-button-hover",title:"Liquid Button Hover",description:"SVG filter based liquid distortion effect on hover.",promptText:'Apply an SVG "gooey" filter to a button to make it look like liquid when hovered or clicked.',code:`<button className="liquid-btn">Click Me</button>

<svg style={{ display: 'none' }}>
  <filter id="goo">
    <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
    <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
  </filter>
</svg>`,category:"ui-ux",tags:["css","svg","advanced"],difficulty:"advanced"},{id:"floating-label-input",title:"Floating Label Input",description:"Input where the label moves up when focused.",promptText:"Design an input field where the placeholder label transitions to a smaller floating label above the input when focused or filled.",code:`<div className="relative">
  <input
    type="text"
    placeholder=" "
    className="peer w-full border-b-2 border-gray-300 pt-6 pb-1 focus:border-blue-500 outline-none"
  />
  <label className="absolute left-0 top-4 text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500">
    Full Name
  </label>
</div>`,category:"ui-ux",tags:["css","forms","ui"],difficulty:"beginner"},{id:"custom-checkbox-animation",title:"Custom Checkbox Animation",description:"Animated checkmark for a custom checkbox.",promptText:"Hide the default checkbox and create a custom styled box that animates a checkmark SVG when the hidden input is checked.",code:`<label className="flex items-center cursor-pointer">
  <input type="checkbox" className="hidden peer" />
  <div className="w-6 h-6 border-2 border-gray-300 rounded peer-checked:bg-blue-500 peer-checked:border-blue-500 transition-all flex items-center justify-center">
    <svg className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  </div>
  <span className="ml-2">Accept Terms</span>
</label>`,category:"ui-ux",tags:["css","forms","animation"],difficulty:"beginner"},{id:"radio-button-ripple",title:"Radio Button Ripple",description:"Material design style ripple on radio click.",promptText:"Implement a radio button that shows a subtle expanding ripple effect when selected.",code:`<label className="relative flex items-center cursor-pointer group">
  <input type="radio" name="option" className="hidden peer" />
  <div className="w-5 h-5 border-2 border-gray-400 rounded-full peer-checked:border-blue-500 flex items-center justify-center">
    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full scale-0 peer-checked:scale-100 transition-transform" />
  </div>
  <div className="absolute inset-0 w-10 h-10 -left-2.5 -top-2.5 bg-blue-500/10 rounded-full scale-0 group-active:scale-100 transition-transform" />
  <span className="ml-3">Option 1</span>
</label>`,category:"ui-ux",tags:["css","forms","interaction"],difficulty:"beginner"},{id:"switch-with-icons",title:"Switch with Icons",description:"Toggle switch showing sun/moon or on/off icons.",promptText:'Create a toggle switch where the moving "thumb" contains an icon that changes based on the state (e.g., Sun for light, Moon for dark).',code:`<button
  onClick={() => setOn(!on)}
  className={\`relative w-14 h-8 rounded-full transition-colors \${on ? 'bg-blue-600' : 'bg-gray-300'}\`}
>
  <div className={\`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform flex items-center justify-center \${on ? 'translate-x-6' : ''}\`}>
    {on ? <Sun size={14} /> : <Moon size={14} />}
  </div>
</button>`,category:"ui-ux",tags:["ui","interaction","icons"],difficulty:"beginner"},{id:"breadcrumbs-with-icons",title:"Breadcrumbs with Icons",description:"Navigation path with home icon and separators.",promptText:"Design a breadcrumb navigation component with a home icon at the start and chevron icons as separators between links.",code:`<nav className="flex text-gray-500 text-sm">
  <a href="/" className="hover:text-blue-600"><Home size={16} /></a>
  <ChevronRight size={16} className="mx-2" />
  <a href="/products" className="hover:text-blue-600">Products</a>
  <ChevronRight size={16} className="mx-2" />
  <span className="text-gray-900 font-medium">Laptops</span>
</nav>`,category:"ui-ux",tags:["ui","navigation","icons"],difficulty:"beginner"},{id:"pagination-with-ellipsis",title:"Pagination with Ellipsis",description:'Page numbers with "..." for large datasets.',promptText:"Implement a pagination component that shows the first, last, and current pages, with ellipsis (...) for skipped ranges.",code:`<div className="flex gap-2">
  <button className="p-2 border rounded">1</button>
  <span className="p-2">...</span>
  <button className="p-2 border rounded bg-blue-600 text-white">5</button>
  <button className="p-2 border rounded">6</button>
  <span className="p-2">...</span>
  <button className="p-2 border rounded">20</button>
</div>`,category:"ui-ux",tags:["ui","navigation","logic"],difficulty:"intermediate"},{id:"stepped-progress-bar",title:"Stepped Progress Bar",description:"Progress bar with numbered circular steps.",promptText:"Create a multi-step progress indicator where each step is a circle with a number. Connect them with lines that fill as the user progresses.",code:`<div className="flex items-center w-full">
  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">1</div>
  <div className="flex-1 h-1 bg-blue-600 mx-2" />
  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">2</div>
  <div className="flex-1 h-1 bg-gray-200 mx-2" />
  <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center">3</div>
</div>`,category:"ui-ux",tags:["ui","progress","stepper"],difficulty:"beginner"},{id:"circular-progress-percentage",title:"Circular Progress",description:"SVG circular progress with center percentage.",promptText:'Use an SVG circle with "stroke-dasharray" and "stroke-dashoffset" to create a circular progress bar that displays the percentage in the center.',code:`<div className="relative w-20 h-20">
  <svg className="w-full h-full transform -rotate-90">
    <circle cx="40" cy="40" r="36" stroke="lightgray" strokeWidth="8" fill="transparent" />
    <circle cx="40" cy="40" r="36" stroke="blue" strokeWidth="8" fill="transparent"
      strokeDasharray="226.2" strokeDashoffset={226.2 * (1 - 0.75)} />
  </svg>
  <span className="absolute inset-0 flex items-center justify-center font-bold">75%</span>
</div>`,category:"ui-ux",tags:["ui","svg","progress"],difficulty:"intermediate"},{id:"skeleton-text-loading",title:"Skeleton Text",description:"Placeholder lines for loading text content.",promptText:"Create a skeleton loader for a text block with multiple lines of varying widths and a pulsing shimmer animation.",code:`<div className="animate-pulse space-y-3">
  <div className="h-4 bg-gray-200 rounded w-3/4" />
  <div className="h-4 bg-gray-200 rounded" />
  <div className="h-4 bg-gray-200 rounded w-5/6" />
</div>`,category:"ui-ux",tags:["ui","loading","skeleton"],difficulty:"beginner"},{id:"shimmer-effect-image",title:"Shimmer Effect Image",description:"Animated gradient overlay for loading images.",promptText:'Apply a moving linear gradient overlay to a gray box to simulate a "shimmer" effect while an image is loading.',code:`<div className="relative overflow-hidden bg-gray-200 rounded-lg aspect-video">
  <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
</div>

/* Tailwind Config */
theme: { extend: { keyframes: { shimmer: { '100%': { transform: 'translateX(100%)' } } } } }`,category:"ui-ux",tags:["ui","loading","animation"],difficulty:"beginner"},{id:"toast-with-progress",title:"Toast with Progress",description:"Notification toast with a countdown progress bar.",promptText:"Design a toast notification that includes a small progress bar at the bottom, indicating how much time is left before it auto-closes.",code:`<div className="relative bg-white shadow-lg rounded-lg p-4 border-l-4 border-green-500 overflow-hidden">
  <p>Success! Your file was saved.</p>
  <div className="absolute bottom-0 left-0 h-1 bg-green-500 animate-shrink" />
</div>

/* CSS */
@keyframes shrink { from { width: 100%; } to { width: 0%; } }
.animate-shrink { animation: shrink 5s linear forwards; }`,category:"ui-ux",tags:["ui","notification","animation"],difficulty:"intermediate"},{id:"modal-scale-animation",title:"Modal Scale Animation",description:"Modal that pops in with a scale and fade effect.",promptText:'Use Framer Motion to animate a modal entering from "scale: 0.9, opacity: 0" to "scale: 1, opacity: 1" with a spring transition.',code:`<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.95 }}
  transition={{ type: 'spring', damping: 20, stiffness: 300 }}
  className="bg-white p-8 rounded-2xl shadow-2xl z-50"
>
  <h2>Modal Title</h2>
</motion.div>`,category:"ui-ux",tags:["ui","modal","motion"],difficulty:"intermediate"},{id:"drawer-slide-animation",title:"Drawer Slide Animation",description:"Side drawer that slides in from the left or right.",promptText:`Implement a drawer component that slides in from the right side of the screen using Framer Motion's "x" property.`,code:`<motion.div
  initial={{ x: '100%' }}
  animate={{ x: 0 }}
  exit={{ x: '100%' }}
  transition={{ type: 'tween', duration: 0.3 }}
  className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl z-50"
>
  {/* Drawer Content */}
</motion.div>`,category:"ui-ux",tags:["ui","drawer","motion"],difficulty:"intermediate"},{id:"accordion-smooth-height",title:"Smooth Accordion",description:"Accordion that expands with a smooth height transition.",promptText:`Use Framer Motion's "AnimatePresence" and "height" property to create an accordion that expands and collapses smoothly.`,code:`<motion.div
  initial={false}
  animate={{ height: isOpen ? 'auto' : 0 }}
  className="overflow-hidden"
>
  <div className="p-4 bg-gray-50">
    Accordion Content
  </div>
</motion.div>`,category:"ui-ux",tags:["ui","accordion","motion"],difficulty:"intermediate"},{id:"tabs-sliding-indicator",title:"Tabs Sliding Indicator",description:"Tabs with a background pill that slides between items.",promptText:`Create a tab bar where a background pill or underline slides smoothly to the active tab using Framer Motion's "layoutId".`,code:`<div className="relative flex bg-gray-100 p-1 rounded-lg">
  {tabs.map(tab => (
    <button key={tab} className="relative px-4 py-2 z-10" onClick={() => setActive(tab)}>
      {tab}
      {active === tab && (
        <motion.div
          layoutId="active-pill"
          className="absolute inset-0 bg-white rounded-md shadow-sm"
        />
      )}
    </button>
  ))}
</div>`,category:"ui-ux",tags:["ui","tabs","motion"],difficulty:"intermediate"},{id:"dropdown-staggered-items",title:"Staggered Dropdown",description:"Dropdown menu items that appear one by one.",promptText:"Animate dropdown menu items so they fade in and slide up with a staggered delay using Framer Motion variants.",code:`const variants = {
  open: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
  closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }
};

const itemVariants = {
  open: { y: 0, opacity: 1 },
  closed: { y: 20, opacity: 0 }
};`,category:"ui-ux",tags:["ui","dropdown","motion"],difficulty:"intermediate"},{id:"tooltip-with-delay",title:"Tooltip with Delay",description:"Tooltip that only appears after hovering for X ms.",promptText:'Implement a tooltip that uses a "setTimeout" to delay its appearance, preventing it from flickering on quick mouse movements.',code:`const [show, setShow] = useState(false);
let timer;

const handleEnter = () => {
  timer = setTimeout(() => setShow(true), 500);
};

const handleLeave = () => {
  clearTimeout(timer);
  setShow(false);
};`,category:"ui-ux",tags:["ui","tooltip","interaction"],difficulty:"intermediate"},{id:"popover-backdrop-blur",title:"Popover Backdrop Blur",description:"Popover that blurs the background behind it.",promptText:"Design a popover that, when open, applies a backdrop-blur filter to the rest of the page to focus the user's attention.",code:`<div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" />
<div className="absolute z-50 bg-white p-4 rounded-lg shadow-xl">
  Popover Content
</div>`,category:"ui-ux",tags:["ui","popover","glassmorphism"],difficulty:"beginner"},{id:"context-menu-submenus",title:"Context Menu Submenus",description:"Right-click menu with nested sub-items.",promptText:"Create a context menu that supports nested submenus that open on hover, similar to a desktop OS menu.",code:`<div className="group relative">
  <div className="flex justify-between px-4 py-2 hover:bg-blue-600 hover:text-white">
    Share <ChevronRight size={14} />
  </div>
  <div className="hidden group-hover:block absolute left-full top-0 bg-white shadow-lg border rounded">
    <div className="px-4 py-2 hover:bg-blue-600 hover:text-white">Email</div>
    <div className="px-4 py-2 hover:bg-blue-600 hover:text-white">Twitter</div>
  </div>
</div>`,category:"ui-ux",tags:["ui","menu","interaction"],difficulty:"intermediate"},{id:"jwt-refresh-rotation",title:"JWT Refresh Token Rotation",description:"Securely handle token expiration and reuse detection.",promptText:"Implement a refresh token rotation strategy in Express. When a refresh token is used, issue a new one and invalidate the old one. Detect if an old token is reused (indicating a theft).",code:`app.post('/refresh', async (req, res) => {
  const { refreshToken } = req.cookies;
  const user = await User.findOne({ refreshToken });
  
  if (!user) {
    // Potential token reuse/theft! Invalidate all tokens for this user.
    await User.updateMany({ id: userId }, { refreshToken: null });
    return res.sendStatus(403);
  }

  const newAccessToken = generateAccessToken(user);
  const newRefreshToken = generateRefreshToken(user);
  user.refreshToken = newRefreshToken;
  await user.save();

  res.cookie('refreshToken', newRefreshToken, { httpOnly: true, secure: true });
  res.json({ accessToken: newAccessToken });
});`,category:"backend",tags:["auth","security","jwt"],difficulty:"advanced"},{id:"rbac-middleware",title:"RBAC Middleware",description:"Role-based access control for Express routes.",promptText:'Write a middleware function that checks if a logged-in user has the required role (e.g., "admin", "editor") to access a specific route.',code:`const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};

app.get('/admin', authorize(['admin']), (req, res) => {
  res.send('Admin Dashboard');
});`,category:"backend",tags:["auth","security","middleware"],difficulty:"intermediate"},{id:"api-versioning-header",title:"API Versioning (Header)",description:"Version your API using custom request headers.",promptText:'Implement API versioning in Express by checking the "Accept-Version" or "X-API-Version" header and routing the request to the appropriate controller.',code:`app.use((req, res, next) => {
  const version = req.headers['x-api-version'] || 'v1';
  req.url = \`/\${version}\${req.url}\`;
  next();
});

app.use('/v1', v1Router);
app.use('/v2', v2Router);`,category:"backend",tags:["api","architecture","express"],difficulty:"intermediate"},{id:"request-validation-zod",title:"Request Validation (Zod)",description:"Schema-based validation for request bodies.",promptText:'Use the "zod" library to define a schema for a user registration request and create a middleware to validate incoming data against it.',code:`const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  age: z.number().optional()
});

const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (err) {
    res.status(400).json(err.errors);
  }
};`,category:"backend",tags:["validation","security","zod"],difficulty:"intermediate"},{id:"global-error-handler",title:"Global Error Handler",description:"Centralized error handling middleware for Express.",promptText:"Implement a global error handling middleware that catches all unhandled errors, logs them, and returns a consistent JSON response to the client.",code:`app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(status).json({
    success: false,
    status,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});`,category:"backend",tags:["error-handling","express","best-practice"],difficulty:"beginner"},{id:"winston-daily-rotate",title:"Winston Daily Rotate",description:"Log to files that rotate daily to save space.",promptText:'Configure "winston" with "winston-daily-rotate-file" to log application events to separate files for each day, with a maximum retention period.',code:`const winston = require('winston');
require('winston-daily-rotate-file');

const transport = new winston.transports.DailyRotateFile({
  filename: 'logs/application-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  maxSize: '20m',
  maxFiles: '14d'
});

const logger = winston.createLogger({
  transports: [transport]
});`,category:"backend",tags:["logging","monitoring","winston"],difficulty:"intermediate"},{id:"pg-connection-pool",title:"PostgreSQL Pool",description:"Manage database connections efficiently with a pool.",promptText:'Use the "pg" library to create a connection pool for PostgreSQL. Show how to execute a query using a client from the pool.',code:`const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000
});

const query = (text, params) => pool.query(text, params);

// Usage
const result = await query('SELECT * FROM users WHERE id = $1', [userId]);`,category:"backend",tags:["database","postgresql","performance"],difficulty:"intermediate"},{id:"redis-pub-sub",title:"Redis Pub/Sub",description:"Real-time messaging between server instances.",promptText:"Implement Redis Pub/Sub in Node.js to allow different server processes to communicate with each other in real-time.",code:`const subscriber = redis.createClient();
const publisher = redis.createClient();

subscriber.subscribe('chat-room');
subscriber.on('message', (channel, message) => {
  console.log(\`Received from \${channel}: \${message}\`);
});

publisher.publish('chat-room', 'Hello everyone!');`,category:"backend",tags:["redis","real-time","messaging"],difficulty:"intermediate"},{id:"s3-upload-v3",title:"S3 Upload (AWS SDK v3)",description:"Upload files to AWS S3 using the latest SDK.",promptText:'Use "@aws-sdk/client-s3" and "@aws-sdk/lib-storage" to upload a file stream to an S3 bucket with progress tracking.',code:`const { S3Client } = require("@aws-sdk/client-s3");
const { Upload } = require("@aws-sdk/lib-storage");

const client = new S3Client({ region: "us-east-1" });

const upload = new Upload({
  client,
  params: {
    Bucket: "my-bucket",
    Key: "uploads/file.png",
    Body: fileStream,
  },
});

await upload.done();`,category:"backend",tags:["aws","s3","storage"],difficulty:"intermediate"},{id:"nodemailer-smtp",title:"Nodemailer SMTP",description:"Send emails via SMTP server.",promptText:'Configure "nodemailer" to send an HTML email using an SMTP transport (e.g., Gmail, SendGrid, or Mailtrap).',code:`const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  auth: { user: 'user', pass: 'pass' }
});

await transporter.sendMail({
  from: '"Support" <support@example.com>',
  to: 'user@gmail.com',
  subject: 'Welcome!',
  html: '<b>Hello world?</b>'
});`,category:"backend",tags:["email","integration","nodemailer"],difficulty:"beginner"},{id:"node-cron-scheduling",title:"Task Scheduling (Cron)",description:"Run background tasks on a schedule.",promptText:'Use "node-cron" to schedule a task that runs every day at midnight to clean up temporary files or send daily reports.',code:`const cron = require('node-cron');

cron.schedule('0 0 * * *', () => {
  console.log('Running daily cleanup task...');
  // Cleanup logic here
});`,category:"backend",tags:["scheduling","automation","cron"],difficulty:"beginner"},{id:"cheerio-web-scraping",title:"Web Scraping (Cheerio)",description:"Extract data from HTML pages using jQuery-like syntax.",promptText:'Use "axios" to fetch a webpage and "cheerio" to parse the HTML and extract specific information like article titles or product prices.',code:`const axios = require('axios');
const cheerio = require('cheerio');

const { data } = await axios.get('https://example.com/news');
const $ = cheerio.load(data);

const titles = [];
$('.article-title').each((i, el) => {
  titles.push($(el).text());
});`,category:"backend",tags:["scraping","data","cheerio"],difficulty:"intermediate"},{id:"puppeteer-pdf-gen",title:"PDF Generation (Puppeteer)",description:"Convert HTML/React components to PDF files.",promptText:'Use "puppeteer" to launch a headless browser, render a specific HTML string or URL, and save it as a high-quality PDF document.',code:`const puppeteer = require('puppeteer');

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setContent('<h1>My Invoice</h1><p>Amount: $100</p>');
await page.pdf({ path: 'invoice.pdf', format: 'A4' });
await browser.close();`,category:"backend",tags:["pdf","automation","puppeteer"],difficulty:"intermediate"},{id:"exceljs-export",title:"Excel Export (ExcelJS)",description:"Generate .xlsx files from JSON data.",promptText:'Use "exceljs" to create a workbook, add a worksheet with columns, populate it with data, and stream the resulting file to the client.',code:`const ExcelJS = require('exceljs');
const workbook = new ExcelJS.Workbook();
const sheet = workbook.addWorksheet('Users');

sheet.columns = [
  { header: 'ID', key: 'id' },
  { header: 'Name', key: 'name' }
];

sheet.addRow({ id: 1, name: 'John' });
await workbook.xlsx.writeFile('users.xlsx');`,category:"backend",tags:["excel","data","export"],difficulty:"intermediate"},{id:"fast-csv-import",title:"CSV Import (Fast-csv)",description:"Parse large CSV files efficiently.",promptText:'Use "fast-csv" to read a CSV file stream, parse each row into an object, and perform a database upsert for each record.',code:`const csv = require('fast-csv');
const fs = require('fs');

fs.createReadStream('data.csv')
  .pipe(csv.parse({ headers: true }))
  .on('data', row => {
    console.log('Processing row:', row);
  })
  .on('end', () => console.log('Import finished'));`,category:"backend",tags:["csv","data","import"],difficulty:"intermediate"},{id:"aes-256-encryption",title:"AES-256 Encryption",description:"Encrypt and decrypt sensitive strings.",promptText:'Use the built-in "crypto" module in Node.js to encrypt a string using AES-256-GCM and decrypt it back using a secret key and IV.',code:`const crypto = require('crypto');

const encrypt = (text, key) => {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  const tag = cipher.getAuthTag();
  return { iv: iv.toString('hex'), content: encrypted.toString('hex'), tag: tag.toString('hex') };
};`,category:"backend",tags:["security","encryption","crypto"],difficulty:"advanced"},{id:"argon2-hashing",title:"Password Hashing (Argon2)",description:"Securely hash passwords with the Argon2 algorithm.",promptText:`Use the "argon2" library to hash a user's password before saving it to the database, and verify a login password against the stored hash.`,code:`const argon2 = require('argon2');

const hash = await argon2.hash(password);
const isValid = await argon2.verify(hash, inputPassword);`,category:"backend",tags:["security","auth","hashing"],difficulty:"intermediate"},{id:"redis-rate-limiting",title:"Redis Rate Limiting",description:"Distributed rate limiting for multi-instance apps.",promptText:"Implement a sliding window rate limiter using Redis to limit the number of API requests a user can make across multiple server instances.",code:`const limit = async (userId) => {
  const key = \`rate_limit:\${userId}\`;
  const now = Date.now();
  const windowSize = 60000; // 1 minute
  
  const count = await redis.zcount(key, now - windowSize, now);
  if (count >= 100) return false;
  
  await redis.zadd(key, now, now);
  return true;
};`,category:"backend",tags:["redis","security","performance"],difficulty:"advanced"},{id:"circuit-breaker-pattern",title:"Circuit Breaker",description:"Prevent cascading failures when external services are down.",promptText:"Implement a circuit breaker pattern in Node.js. It should stop calling a failing external API after a threshold of errors and periodically retry.",code:`class CircuitBreaker {
  constructor(request, options) {
    this.request = request;
    this.state = 'CLOSED';
    this.failureThreshold = options.failureThreshold || 5;
    this.failures = 0;
  }
  
  async call(...args) {
    if (this.state === 'OPEN') throw new Error('Circuit is open');
    try {
      const res = await this.request(...args);
      this.failures = 0;
      return res;
    } catch (err) {
      this.failures++;
      if (this.failures >= this.failureThreshold) this.state = 'OPEN';
      throw err;
    }
  }
}`,category:"backend",tags:["architecture","reliability","patterns"],difficulty:"advanced"},{id:"health-check-endpoint",title:"Health Check Endpoint",description:"Liveness and readiness probes for K8s/Docker.",promptText:'Create a "/health" endpoint in Express that checks database and Redis connectivity before returning a 200 OK status.',code:`app.get('/health', async (req, res) => {
  const dbOk = await checkDb();
  const redisOk = await checkRedis();
  
  if (dbOk && redisOk) {
    res.status(200).json({ status: 'UP' });
  } else {
    res.status(503).json({ status: 'DOWN', db: dbOk, redis: redisOk });
  }
});`,category:"backend",tags:["devops","monitoring","express"],difficulty:"beginner"},{id:"graceful-shutdown-handler",title:"Graceful Shutdown",description:"Close connections properly when the server stops.",promptText:"Implement a graceful shutdown handler in Node.js that listens for SIGTERM and SIGINT signals, stops accepting new requests, and closes DB connections.",code:`process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('HTTP server closed.');
    db.close(() => {
      console.log('DB connection closed.');
      process.exit(0);
    });
  });
});`,category:"backend",tags:["devops","reliability","node"],difficulty:"intermediate"},{id:"env-var-validation",title:"Env Var Validation",description:"Ensure all required environment variables are present.",promptText:"Write a script that runs on startup to validate that all required environment variables (e.g., DATABASE_URL, API_KEY) are set and have the correct format.",code:`const requiredEnv = ['PORT', 'DATABASE_URL', 'JWT_SECRET'];
requiredEnv.forEach(env => {
  if (!process.env[env]) {
    console.error(\`Error: Missing environment variable \${env}\`);
    process.exit(1);
  }
});`,category:"backend",tags:["devops","best-practice","node"],difficulty:"beginner"},{id:"swagger-openapi-docs",title:"Swagger/OpenAPI Docs",description:"Auto-generate API documentation from code comments.",promptText:'Use "swagger-jsdoc" and "swagger-ui-express" to serve an interactive API documentation page based on JSDoc comments in your Express routes.',code:`const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const specs = swaggerJsdoc({
  definition: { openapi: '3.0.0', info: { title: 'My API', version: '1.0.0' } },
  apis: ['./routes/*.js']
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));`,category:"backend",tags:["api","documentation","swagger"],difficulty:"intermediate"},{id:"msw-api-mocking",title:"API Mocking (MSW)",description:"Mock API requests for testing and development.",promptText:'Use "Mock Service Worker" (MSW) to intercept network requests and return mock data, allowing you to develop the frontend without a real backend.',code:`import { setupServer } from 'msw/node';
import { rest } from 'msw';

const server = setupServer(
  rest.get('/api/user', (req, res, ctx) => {
    return res(ctx.json({ name: 'John Doe' }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());`,category:"backend",tags:["testing","mocking","msw"],difficulty:"intermediate"},{id:"vitest-unit-testing",title:"Unit Testing (Vitest)",description:"Fast unit tests for functions and logic.",promptText:'Write a unit test using "vitest" for a utility function, covering both success cases and edge cases with assertions.',code:`import { expect, test } from 'vitest';
import { sum } from './math';

test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
});

test('handles negative numbers', () => {
  expect(sum(-1, -1)).toBe(-2);
});`,category:"backend",tags:["testing","vitest","javascript"],difficulty:"beginner"},{id:"supertest-integration",title:"Integration Testing",description:"Test API endpoints with real HTTP requests.",promptText:'Use "supertest" and "jest" (or vitest) to test an Express API endpoint, verifying the status code, headers, and response body.',code:`const request = require('supertest');
const app = require('./app');

test('GET /api/health returns 200', async () => {
  const response = await request(app).get('/api/health');
  expect(response.statusCode).toBe(200);
  expect(response.body.status).toBe('UP');
});`,category:"backend",tags:["testing","integration","supertest"],difficulty:"intermediate"},{id:"playwright-e2e",title:"E2E Testing (Playwright)",description:"Automated browser testing for full user flows.",promptText:"Write a Playwright test that navigates to the login page, enters credentials, clicks submit, and verifies that the user is redirected to the dashboard.",code:`import { test, expect } from '@playwright/test';

test('login flow', async ({ page }) => {
  await page.goto('/login');
  await page.fill('input[name="email"]', 'user@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/dashboard');
});`,category:"backend",tags:["testing","e2e","playwright"],difficulty:"intermediate"},{id:"github-actions-ci",title:"GitHub Actions CI",description:"Automate tests and linting on every push.",promptText:"Create a GitHub Actions workflow YAML file that installs dependencies, runs linting, and executes tests whenever code is pushed to the main branch.",code:`name: CI
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install
        run: npm install
      - name: Test
        run: npm test`,category:"backend",tags:["devops","ci-cd","automation"],difficulty:"beginner"},{id:"docker-multi-stage",title:"Docker Multi-stage",description:"Build small, production-ready Docker images.",promptText:"Write a Dockerfile using multi-stage builds to compile a React/Node app and then copy only the production artifacts into a slim final image.",code:`FROM node:18-alpine AS build
WORKDIR /app
COPY . .
RUN npm install && npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=build /app/dist ./dist
CMD ["node", "server.js"]`,category:"backend",tags:["docker","devops","deployment"],difficulty:"intermediate"},{id:"k8s-ingress-resource",title:"Kubernetes Ingress",description:"Expose your services to the internet with Ingress.",promptText:"Create a Kubernetes Ingress resource YAML to route external traffic from a domain (e.g., api.example.com) to your backend service.",code:`apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: api-ingress
spec:
  rules:
  - host: api.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: api-service
            port:
              number: 80`,category:"backend",tags:["kubernetes","devops","networking"],difficulty:"advanced"},{id:"bento-grid-layout",title:"Bento Grid Layout",description:"A modern, asymmetrical grid for dashboards or portfolios.",promptText:"Create a responsive bento grid layout using CSS Grid. Some items should span multiple columns or rows to create a dynamic, modern look.",code:`<div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
  <div className="md:col-span-2 md:row-span-2 bg-blue-100 p-6 rounded-3xl">Large Feature</div>
  <div className="bg-purple-100 p-6 rounded-3xl">Small Item</div>
  <div className="bg-pink-100 p-6 rounded-3xl">Small Item</div>
  <div className="md:col-span-2 bg-orange-100 p-6 rounded-3xl">Wide Item</div>
</div>`,category:"ui-ux",tags:["layout","css-grid","modern"],difficulty:"intermediate"},{id:"horizontal-scroll-section",title:"Horizontal Scroll Section",description:"Apple-style horizontal scrolling for product showcases.",promptText:'Implement a section that scrolls horizontally on desktop but stacks on mobile. Use "overflow-x-auto" and "snap-type" for a smooth snapping effect.',code:`<div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-6 p-10">
  {items.map(item => (
    <div key={item.id} className="flex-shrink-0 w-80 h-96 bg-gray-100 snap-center rounded-3xl">
      {/* Content */}
    </div>
  ))}
</div>`,category:"ui-ux",tags:["layout","interaction","scroll"],difficulty:"intermediate"},{id:"parallax-hero-section",title:"Parallax Hero",description:"A hero section where the background moves slower than the foreground.",promptText:`Create a hero section with a parallax effect using Framer Motion's "useScroll" and "useTransform" hooks to animate the background image position.`,code:`const { scrollY } = useScroll();
const y = useTransform(scrollY, [0, 500], [0, 200]);

return (
  <section className="relative h-screen overflow-hidden">
    <motion.div style={{ y }} className="absolute inset-0 bg-[url('/bg.jpg')] bg-cover" />
    <div className="relative z-10 flex items-center justify-center h-full">
      <h1 className="text-6xl font-bold text-white">Parallax Effect</h1>
    </div>
  </section>
);`,category:"ui-ux",tags:["animation","motion","hero"],difficulty:"intermediate"},{id:"floating-navbar-hide",title:"Floating Navbar (Hide on Scroll)",description:"Navbar that disappears when scrolling down and reappears when scrolling up.",promptText:"Implement a sticky navbar that uses the scroll direction to toggle its visibility. Use Framer Motion for smooth entry/exit animations.",code:`const { scrollY } = useScroll();
const [hidden, setHidden] = useState(false);

useMotionValueEvent(scrollY, "change", (latest) => {
  const previous = scrollY.getPrevious();
  if (latest > previous && latest > 150) setHidden(true);
  else setHidden(false);
});

return (
  <motion.nav
    variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
    animate={hidden ? "hidden" : "visible"}
    className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50"
  >
    {/* Nav items */}
  </motion.nav>
);`,category:"ui-ux",tags:["ui","navigation","motion"],difficulty:"intermediate"},{id:"custom-cursor-blend",title:"Custom Cursor (Blend Mode)",description:"A circular cursor that inverts colors of underlying text.",promptText:'Create a custom mouse cursor that follows the pointer and uses "mix-blend-mode: difference" to invert colors when hovering over text.',code:`<motion.div
  animate={{ x: mouse.x - 16, y: mouse.y - 16 }}
  className="fixed w-8 h-8 bg-white rounded-full pointer-events-none mix-blend-difference z-50"
/>

/* CSS */
body { cursor: none; }`,category:"ui-ux",tags:["interaction","motion","cursor"],difficulty:"intermediate"},{id:"svg-image-mask",title:"SVG Image Mask",description:"Masking an image into a custom SVG shape.",promptText:'Use an SVG "clipPath" to mask a rectangular image into a unique organic or geometric shape.',code:`<svg width="0" height="0">
  <defs>
    <clipPath id="myMask" clipPathUnits="objectBoundingBox">
      <path d="M0.5,0 C0.8,0 1,0.2 1,0.5 C1,0.8 0.8,1 0.5,1 C0.2,1 0,0.8 0,0.5 C0,0.2 0.2,0 0.5,0" />
    </clipPath>
  </defs>
</svg>
<img src="/photo.jpg" style={{ clipPath: 'url(#myMask)' }} />`,category:"ui-ux",tags:["css","svg","masking"],difficulty:"intermediate"},{id:"multi-step-form-validation",title:"Multi-step Form",description:"A wizard-style form with validation at each step.",promptText:"Build a multi-step form where each step is validated before the user can proceed. Use a state variable to track the current step index.",code:`const [step, setStep] = useState(0);
const next = () => {
  if (validateStep(step)) setStep(s => s + 1);
};

return (
  <div>
    {step === 0 && <PersonalInfo />}
    {step === 1 && <AccountDetails />}
    <button onClick={next}>Next</button>
  </div>
);`,category:"ui-ux",tags:["ui","forms","logic"],difficulty:"intermediate"},{id:"kanban-board-ui",title:"Kanban Board UI",description:"Trello-like board with columns and cards.",promptText:"Design a Kanban board layout with scrollable columns. Each column should contain a list of cards with titles, labels, and avatars.",code:`<div className="flex gap-6 p-6 h-screen bg-gray-50 overflow-x-auto">
  <div className="w-80 flex-shrink-0 bg-gray-200 p-4 rounded-xl">
    <h3 className="font-bold mb-4">To Do</h3>
    <div className="space-y-3">
      <div className="bg-white p-4 rounded-lg shadow-sm">Task 1</div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["layout","ui","dashboard"],difficulty:"intermediate"},{id:"custom-calendar-widget",title:"Custom Calendar Widget",description:"A grid-based calendar for date selection.",promptText:"Implement a simple calendar grid that displays the days of the current month. Highlight the current day and allow users to select a date.",code:`const days = getDaysInMonth(month, year);
return (
  <div className="grid grid-cols-7 gap-1">
    {['S','M','T','W','T','F','S'].map(d => <div key={d} className="text-center text-xs">{d}</div>)}
    {days.map(day => (
      <button key={day} className="p-2 hover:bg-blue-100 rounded">
        {day.getDate()}
      </button>
    ))}
  </div>
);`,category:"ui-ux",tags:["ui","date","grid"],difficulty:"intermediate"},{id:"file-explorer-ui",title:"File Explorer UI",description:"Sidebar tree and main grid for file management.",promptText:"Create a file explorer interface with a collapsible folder tree on the left and a grid of file icons on the right.",code:`<div className="flex h-full border rounded-xl overflow-hidden">
  <aside className="w-64 border-r bg-gray-50 p-4">
    <div className="flex items-center gap-2"><Folder size={16}/> Documents</div>
  </aside>
  <main className="flex-1 p-6 grid grid-cols-4 gap-4">
    <div className="flex flex-col items-center p-4 hover:bg-gray-100 rounded-lg">
      <FileText size={40} className="text-blue-500" />
      <span className="text-sm mt-2">report.pdf</span>
    </div>
  </main>
</div>`,category:"ui-ux",tags:["ui","layout","dashboard"],difficulty:"intermediate"},{id:"terminal-console-ui",title:"Terminal UI",description:"A dark command-line interface with syntax highlighting.",promptText:"Design a terminal-style UI with a dark background, monospaced font, and a blinking cursor. Include a fake command history.",code:`<div className="bg-black text-green-500 font-mono p-6 rounded-lg shadow-2xl min-h-[300px]">
  <div className="flex gap-2">
    <span>$</span>
    <span className="animate-pulse">_</span>
  </div>
  <div className="mt-4 text-white/80">
    > npm install dependencies...
    > build successful.
  </div>
</div>`,category:"ui-ux",tags:["ui","modern","typography"],difficulty:"beginner"},{id:"code-snippet-copy",title:"Code Snippet with Copy",description:"Styled code block with a one-click copy button.",promptText:'Create a code snippet component that uses a monospaced font and includes a "Copy" button that changes to a checkmark when clicked.',code:`<div className="relative group bg-gray-900 rounded-lg p-4">
  <button onClick={copy} className="absolute right-2 top-2 p-2 bg-white/10 rounded opacity-0 group-hover:opacity-100 transition">
    {copied ? <Check size={16} /> : <Copy size={16} />}
  </button>
  <pre className="text-blue-300 font-mono text-sm">
    <code>npm install @google/genai</code>
  </pre>
</div>`,category:"ui-ux",tags:["ui","utility","interaction"],difficulty:"beginner"},{id:"responsive-sidebar-collapsible",title:"Collapsible Sidebar",description:"Sidebar that shrinks to icons on small screens or toggle.",promptText:"Implement a sidebar that can be toggled between a full width (with labels) and a collapsed width (icons only).",code:`<aside className={\`transition-all duration-300 \${collapsed ? 'w-20' : 'w-64'} bg-white border-r\`}>
  <button onClick={() => setCollapsed(!collapsed)} className="p-4">
    <Menu />
  </button>
  <nav className="p-2">
    <div className="flex items-center gap-4 p-3 hover:bg-gray-100 rounded-lg">
      <Home /> {!collapsed && <span>Home</span>}
    </div>
  </nav>
</aside>`,category:"ui-ux",tags:["layout","navigation","ui"],difficulty:"intermediate"},{id:"bottom-navigation-mobile",title:"Bottom Navigation (Mobile)",description:"Sticky bottom bar for mobile app navigation.",promptText:'Design a mobile-first bottom navigation bar with icons and labels. Use "fixed bottom-0" and "justify-around" for spacing.',code:`<nav className="fixed bottom-0 left-0 w-full bg-white border-t flex justify-around items-center h-16 md:hidden">
  <button className="flex flex-col items-center text-blue-600">
    <Home size={20} />
    <span className="text-[10px]">Home</span>
  </button>
  <button className="flex flex-col items-center text-gray-500">
    <Search size={20} />
    <span className="text-[10px]">Search</span>
  </button>
</nav>`,category:"ui-ux",tags:["ui","navigation","mobile"],difficulty:"beginner"},{id:"expandable-fab",title:"Expandable FAB",description:"Floating Action Button that reveals more actions on click.",promptText:"Create a Floating Action Button (FAB) that, when clicked, expands to show a vertical list of smaller action buttons with labels.",code:`<div className="fixed bottom-8 right-8 flex flex-col items-end gap-4">
  {isOpen && (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-2">
      <button className="p-3 bg-white shadow-lg rounded-full"><Plus /></button>
      <button className="p-3 bg-white shadow-lg rounded-full"><Share /></button>
    </motion.div>
  )}
  <button onClick={() => setIsOpen(!isOpen)} className="p-4 bg-blue-600 text-white rounded-full shadow-xl">
    <Settings className={\`transition-transform \${isOpen ? 'rotate-90' : ''}\`} />
  </button>
</div>`,category:"ui-ux",tags:["ui","interaction","motion"],difficulty:"intermediate"},{id:"user-onboarding-tour",title:"User Onboarding Tour",description:"Guided tour with tooltips highlighting UI elements.",promptText:'Implement a basic onboarding tour where a tooltip points to specific elements in sequence. Use a "step" state to control the current target.',code:`<div className="relative">
  <div id="step-1" className="p-4 border">Feature 1</div>
  {currentStep === 1 && (
    <div className="absolute top-full left-0 mt-2 p-4 bg-blue-600 text-white rounded shadow-xl z-50 w-48">
      <p>This is where you start!</p>
      <button onClick={next} className="mt-2 text-xs underline">Next</button>
    </div>
  )}
</div>`,category:"ui-ux",tags:["ui","interaction","onboarding"],difficulty:"intermediate"},{id:"interactive-svg-map",title:"Interactive SVG Map",description:"Map where regions are clickable and highlight on hover.",promptText:"Create an interactive map using an SVG. Each region (path) should have a hover state and a click handler to show specific data.",code:`<svg viewBox="0 0 1000 600">
  <path
    d="..."
    className="fill-gray-200 hover:fill-blue-500 transition-colors cursor-pointer"
    onClick={() => selectRegion('North')}
  />
</svg>`,category:"ui-ux",tags:["ui","svg","data-viz"],difficulty:"intermediate"},{id:"graphql-dataloader-resolver",title:"GraphQL Dataloader",description:"Batch and cache database requests in GraphQL resolvers.",promptText:'Use the "dataloader" library to solve the N+1 problem in a GraphQL resolver by batching requests for related entities (e.g., authors for posts).',code:`const authorLoader = new DataLoader(async (ids) => {
  const authors = await Author.find({ _id: { $in: ids } });
  return ids.map(id => authors.find(a => a.id === id));
});

const resolvers = {
  Post: {
    author: (post) => authorLoader.load(post.authorId)
  }
};`,category:"backend",tags:["graphql","performance","database"],difficulty:"advanced"},{id:"bullmq-job-queue",title:"BullMQ Job Queue",description:"Reliable background job processing with Redis.",promptText:'Configure "bullmq" to handle background tasks like image processing or email sending. Show how to add a job and process it in a worker.',code:`const { Queue, Worker } = require('bullmq');
const myQueue = new Queue('emails');

await myQueue.add('welcome-email', { userId: 123 });

const worker = new Worker('emails', async job => {
  await sendEmail(job.data.userId);
});`,category:"backend",tags:["redis","background-jobs","bullmq"],difficulty:"intermediate"},{id:"socket-io-rooms",title:"Socket.io Rooms",description:"Group WebSocket connections into private rooms.",promptText:"Implement room-based messaging in Socket.io. Allow users to join a specific room ID and broadcast messages only to that room.",code:`io.on('connection', (socket) => {
  socket.on('join-room', (roomId) => {
    socket.join(roomId);
  });

  socket.on('send-message', ({ roomId, message }) => {
    io.to(roomId).emit('new-message', message);
  });
});`,category:"backend",tags:["real-time","websockets","socket-io"],difficulty:"intermediate"},{id:"s3-presigned-urls",title:"S3 Presigned URLs",description:"Allow clients to upload/download directly to S3 securely.",promptText:"Generate a presigned URL using the AWS SDK v3 to allow a frontend client to upload a file directly to an S3 bucket without exposing credentials.",code:`const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const { PutObjectCommand, S3Client } = require("@aws-sdk/client-s3");

const client = new S3Client({ region: "us-east-1" });
const command = new PutObjectCommand({ Bucket: "my-bucket", Key: "file.png" });
const url = await getSignedUrl(client, command, { expiresIn: 3600 });`,category:"backend",tags:["aws","s3","security"],difficulty:"advanced"},{id:"stripe-webhook-handler",title:"Stripe Webhook Handler",description:"Process payment events from Stripe securely.",promptText:'Implement an Express route to handle Stripe webhooks. Verify the signature to ensure the request came from Stripe and handle "checkout.session.completed".',code:`app.post('/webhook', express.raw({type: 'application/json'}), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    return res.status(400).send(\`Webhook Error: \${err.message}\`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    // Fulfill the purchase...
  }
  res.json({received: true});
});`,category:"backend",tags:["payments","stripe","webhooks"],difficulty:"advanced"},{id:"passport-github-oauth",title:"Passport.js GitHub OAuth",description:"Authenticate users with their GitHub accounts.",promptText:'Configure "passport" with "passport-github2" to allow users to log in using GitHub. Handle the callback and user profile creation.',code:`const GitHubStrategy = require('passport-github2').Strategy;

passport.use(new GitHubStrategy({
    clientID: GITHUB_CLIENT_ID,
    clientSecret: GITHUB_CLIENT_SECRET,
    callbackURL: "http://localhost:3000/auth/github/callback"
  },
  function(accessToken, refreshToken, profile, done) {
    User.findOrCreate({ githubId: profile.id }, function (err, user) {
      return done(err, user);
    });
  }
));`,category:"backend",tags:["auth","passport","integration"],difficulty:"intermediate"},{id:"elasticsearch-search-query",title:"ElasticSearch Search",description:"Perform full-text search queries on an index.",promptText:'Use the "@elastic/elasticsearch" client to perform a multi-match search query across multiple fields with fuzziness enabled.',code:`const { Client } = require('@elastic/elasticsearch');
const client = new Client({ node: 'http://localhost:9200' });

const result = await client.search({
  index: 'products',
  query: {
    multi_match: {
      query: 'laptop',
      fields: ['name', 'description'],
      fuzziness: 'AUTO'
    }
  }
});`,category:"backend",tags:["search","elasticsearch","database"],difficulty:"advanced"},{id:"mongodb-aggregation-pipeline",title:"MongoDB Aggregation",description:"Complex data processing with aggregation stages.",promptText:"Write a Mongoose aggregation pipeline to group orders by customer, calculate the total spent, and sort by the highest spenders.",code:`const stats = await Order.aggregate([
  { $match: { status: 'completed' } },
  { $group: { _id: '$customerId', totalSpent: { $sum: '$amount' } } },
  { $sort: { totalSpent: -1 } },
  { $limit: 10 }
]);`,category:"backend",tags:["database","mongodb","aggregation"],difficulty:"intermediate"},{id:"redis-cache-aside",title:"Redis Cache-Aside",description:"Pattern for reading and updating data with a cache.",promptText:"Implement the cache-aside pattern: check Redis for data, if missing fetch from DB and save to Redis with an expiration time.",code:`const getData = async (id) => {
  const cached = await redis.get(\`user:\${id}\`);
  if (cached) return JSON.parse(cached);

  const user = await User.findById(id);
  await redis.setex(\`user:\${id}\`, 3600, JSON.stringify(user));
  return user;
};`,category:"backend",tags:["redis","caching","performance"],difficulty:"intermediate"},{id:"pm2-graceful-reload",title:"PM2 Graceful Reload",description:"Zero-downtime deployments with PM2.",promptText:"Configure a PM2 ecosystem file to enable cluster mode and ensure graceful reloads by waiting for the app to be ready.",code:`module.exports = {
  apps: [{
    name: "my-app",
    script: "./app.js",
    instances: "max",
    exec_mode: "cluster",
    wait_ready: true,
    listen_timeout: 3000,
    kill_timeout: 5000
  }]
};`,category:"backend",tags:["devops","deployment","pm2"],difficulty:"intermediate"},{id:"k8s-hpa-config",title:"Kubernetes HPA",description:"Automatically scale pods based on CPU/Memory usage.",promptText:"Create a Kubernetes HorizontalPodAutoscaler YAML to scale a deployment between 2 and 10 replicas when average CPU utilization hits 70%.",code:`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-deployment
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70`,category:"backend",tags:["kubernetes","devops","scaling"],difficulty:"advanced"},{id:"terraform-s3-bucket",title:"Terraform S3 Bucket",description:"Provision an AWS S3 bucket with versioning enabled.",promptText:"Write a Terraform configuration file to create an S3 bucket, enable versioning, and set a private ACL.",code:`resource "aws_s3_bucket" "my_bucket" {
  bucket = "my-unique-bucket-name"
}

resource "aws_s3_bucket_versioning" "versioning" {
  bucket = aws_s3_bucket.my_bucket.id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_acl" "example" {
  bucket = aws_s3_bucket.my_bucket.id
  acl    = "private"
}`,category:"backend",tags:["terraform","devops","aws"],difficulty:"intermediate"},{id:"ansible-nginx-playbook",title:"Ansible Nginx Playbook",description:"Automate Nginx installation and configuration.",promptText:"Create an Ansible playbook to install Nginx on a remote Ubuntu server, copy a custom config file, and restart the service.",code:`- hosts: webservers
  become: yes
  tasks:
    - name: Install Nginx
      apt: name=nginx state=latest
    - name: Copy Config
      template: src=nginx.conf.j2 dest=/etc/nginx/nginx.conf
    - name: Restart Nginx
      service: name=nginx state=restarted`,category:"backend",tags:["ansible","devops","automation"],difficulty:"intermediate"},{id:"prometheus-custom-counter",title:"Prometheus Custom Counter",description:"Track specific application events with labels.",promptText:'Use "prom-client" to create a custom counter that tracks "user_signups" and includes a label for the "signup_method" (e.g., email, google).',code:`const signupCounter = new client.Counter({
  name: 'user_signups_total',
  help: 'Total number of user signups',
  labelNames: ['method']
});

// Usage
signupCounter.inc({ method: 'google' });`,category:"backend",tags:["monitoring","prometheus","performance"],difficulty:"intermediate"},{id:"winston-metadata-logging",title:"Winston Metadata",description:"Attach contextual data to log entries.",promptText:'Configure "winston" to automatically include metadata like "service_name" and "environment" in every log message.',code:`const logger = winston.createLogger({
  defaultMeta: { service: 'user-service', env: 'production' },
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [new winston.transports.Console()]
});`,category:"backend",tags:["logging","winston","best-practice"],difficulty:"beginner"},{id:"express-request-id-middleware",title:"Request ID Middleware",description:"Assign a unique ID to every incoming request for tracing.",promptText:'Write an Express middleware that generates a UUID for each request and attaches it to "req.id" and the "X-Request-ID" response header.',code:`const { v4: uuidv4 } = require('uuid');

app.use((req, res, next) => {
  req.id = uuidv4();
  res.setHeader('X-Request-ID', req.id);
  next();
});`,category:"backend",tags:["api","tracing","middleware"],difficulty:"beginner"},{id:"jwt-rs256-asymmetric",title:"JWT RS256 (Asymmetric)",description:"Sign tokens with a private key and verify with a public key.",promptText:"Implement JWT authentication using the RS256 algorithm. Show how to sign a token with a private key and verify it with a public key.",code:`const jwt = require('jsonwebtoken');
const privateKey = fs.readFileSync('private.key');
const publicKey = fs.readFileSync('public.key');

const token = jwt.sign({ id: 123 }, privateKey, { algorithm: 'RS256' });
const decoded = jwt.verify(token, publicKey, { algorithms: ['RS256'] });`,category:"backend",tags:["auth","security","jwt"],difficulty:"advanced"},{id:"speakeasy-2fa-totp",title:"2FA with Speakeasy",description:"Generate and verify TOTP codes for two-factor auth.",promptText:'Use the "speakeasy" library to generate a 2FA secret for a user and verify a 6-digit code provided by an app like Google Authenticator.',code:`const speakeasy = require('speakeasy');

const secret = speakeasy.generateSecret({ name: 'MyApp' });
const verified = speakeasy.totp.verify({
  secret: secret.base32,
  encoding: 'base32',
  token: userToken
});`,category:"backend",tags:["auth","security","2fa"],difficulty:"intermediate"},{id:"server-sent-events-sse",title:"Server-Sent Events (SSE)",description:"Unidirectional real-time updates from server to client.",promptText:"Implement a Server-Sent Events (SSE) endpoint in Express that streams real-time notifications to the client over a single HTTP connection.",code:`app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: new Date() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(interval));
});`,category:"backend",tags:["real-time","api","sse"],difficulty:"intermediate"},{id:"framer-motion-stagger",title:"Staggered List Animation",description:"Animate list items one by one with a delay.",promptText:"Create a staggered list animation using Framer Motion. Each item should fade in and slide up with a 0.1s delay between them.",code:`const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

return (
  <motion.ul variants={container} initial="hidden" animate="show">
    {items.map(i => <motion.li key={i} variants={item} />)}
  </motion.ul>
)`,category:"ui-ux",tags:["animation","framer-motion","list"],difficulty:"beginner"},{id:"react-query-basic",title:"Basic React Query Fetch",description:"Fetch data with caching and loading states.",promptText:"Implement a simple data fetching hook using TanStack Query (React Query). Include loading, error, and success states.",code:`const { data, isLoading, error } = useQuery({
  queryKey: ['todos'],
  queryFn: fetchTodos,
})

if (isLoading) return <Loading />
if (error) return <Error />
return <List data={data} />`,category:"backend",tags:["react-query","data-fetching","hooks"],difficulty:"beginner"},{id:"tailwind-gradient-text",title:"Animated Gradient Text",description:"Text that cycles through a gradient of colors.",promptText:"Create an animated gradient text effect using Tailwind CSS. The text should have a linear gradient that moves horizontally.",code:`<h1 className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
  Animated Gradient Text
</h1>

/* CSS */
@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.animate-gradient {
  background-size: 200% auto;
  animation: gradient 5s linear infinite;
}`,category:"ui-ux",tags:["tailwind","typography","animation"],difficulty:"beginner"},{id:"express-validation-joi",title:"Request Validation with Joi",description:"Validate incoming request bodies using Joi schema.",promptText:"Create an Express middleware that validates a user registration body (username, email, password) using Joi.",code:`const Joi = require('joi');

const schema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}')),
});

const validate = (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  next();
};`,category:"backend",tags:["validation","security","joi"],difficulty:"intermediate"},{id:"responsive-navbar-tailwind",title:"Responsive Navbar",description:"A navbar that collapses into a mobile menu.",promptText:"Build a responsive navigation bar using Tailwind CSS. Include a logo, desktop links, and a mobile hamburger menu that toggles a slide-out drawer.",code:`<nav className="flex items-center justify-between p-4">
  <Logo />
  <div className="hidden md:flex gap-4">
    <Links />
  </div>
  <button className="md:hidden" onClick={toggleMenu}>
    <MenuIcon />
  </button>
  {isOpen && <MobileMenu />}
</nav>`,category:"ui-ux",tags:["layout","navigation","responsive"],difficulty:"beginner"},{id:"node-env-config",title:"Environment Config Loader",description:"Load environment variables based on NODE_ENV.",promptText:"Write a utility to load different .env files (e.g., .env.development, .env.production) based on the current NODE_ENV.",code:`const dotenv = require('dotenv');
const path = require('path');

const env = process.env.NODE_ENV || 'development';
dotenv.config({
  path: path.resolve(process.cwd(), \`.env.\${env}\`)
});`,category:"backend",tags:["node.js","config","utility"],difficulty:"beginner"},{id:"framer-motion-hover-card",title:"3D Hover Card Effect",description:"A card that tilts in 3D space based on mouse position.",promptText:"Implement a 3D tilt effect for a card using Framer Motion. The card should rotate on its X and Y axes as the mouse moves over it.",code:`const x = useMotionValue(0);
const y = useMotionValue(0);
const rotateX = useTransform(y, [-100, 100], [30, -30]);
const rotateY = useTransform(x, [-100, 100], [-30, 30]);

return (
  <motion.div
    style={{ rotateX, rotateY, perspective: 1000 }}
    onMouseMove={(e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - rect.left - rect.width/2);
      y.set(e.clientY - rect.top - rect.height/2);
    }}
  />
)`,category:"ui-ux",tags:["animation","3d","interaction"],difficulty:"advanced"},{id:"mongoose-soft-delete",title:"Mongoose Soft Delete",description:"Add deletedAt field instead of removing documents.",promptText:'Create a Mongoose plugin that implements soft deletion. It should add a "deletedAt" field and filter out deleted documents from "find" queries.',code:`const softDelete = (schema) => {
  schema.add({ deletedAt: Date });
  schema.pre('find', function() {
    this.where({ deletedAt: null });
  });
  schema.methods.softDelete = function() {
    this.deletedAt = new Date();
    return this.save();
  };
};`,category:"backend",tags:["database","mongoose","mongodb"],difficulty:"intermediate"},{id:"css-grid-holy-grail",title:"Holy Grail Layout",description:"Classic 3-column layout with header and footer.",promptText:"Implement the Holy Grail layout using CSS Grid. It should have a header, footer, and three columns (nav, main, aside) where the main column is flexible.",code:`.layout {
  display: grid;
  grid-template-areas: 
    "header header header"
    "nav main aside"
    "footer footer footer";
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}
header { grid-area: header; }
nav { grid-area: nav; }
main { grid-area: main; }
aside { grid-area: aside; }
footer { grid-area: footer; }`,category:"ui-ux",tags:["layout","grid","css"],difficulty:"beginner"},{id:"react-portal-modal",title:"Modal with React Portals",description:"Render a modal outside the main DOM hierarchy.",promptText:'Create a Modal component using React Portals. It should render into a "modal-root" div and handle closing on backdrop click or Escape key.',code:`const Modal = ({ children, onClose }) => {
  return createPortal(
    <div className="fixed inset-0 bg-black/50" onClick={onClose}>
      <div className="bg-white p-6" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.getElementById('modal-root')
  );
};`,category:"ui-ux",tags:["react","portals","ui"],difficulty:"intermediate"},{id:"express-async-handler",title:"Async Route Handler",description:"Wrap async routes to catch errors automatically.",promptText:'Write a higher-order function for Express that wraps async route handlers to catch rejected promises and pass them to "next()".',code:`const asyncHandler = fn => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Usage
app.get('/data', asyncHandler(async (req, res) => {
  const data = await fetchData();
  res.json(data);
}));`,category:"backend",tags:["node.js","best-practices","async"],difficulty:"beginner"},{id:"tailwind-aspect-ratio",title:"Custom Aspect Ratio",description:"Maintain element proportions across screen sizes.",promptText:"Implement a custom aspect ratio (e.g., 21:9) using Tailwind CSS utility classes or the aspect-ratio plugin.",code:`<div className="aspect-[21/9] w-full bg-gray-200">
  <img src="..." className="object-cover w-full h-full" />
</div>`,category:"ui-ux",tags:["tailwind","layout","responsive"],difficulty:"beginner"},{id:"node-cron-job",title:"Scheduled Tasks with Node-Cron",description:"Run code at specific intervals or times.",promptText:'Set up a cron job using "node-cron" that runs every day at midnight to clean up temporary files from a directory.',code:`const cron = require('node-cron');

cron.schedule('0 0 * * *', () => {
  console.log('Running cleanup...');
  // Cleanup logic here
});`,category:"backend",tags:["node.js","automation","cron"],difficulty:"beginner"},{id:"framer-motion-drag",title:"Draggable Element",description:"An element that can be moved around the screen.",promptText:'Create a draggable card using Framer Motion. Constrain the movement within a parent container and add a "snap back" effect when released.',code:`<motion.div
  drag
  dragConstraints={parentRef}
  dragElastic={0.2}
  whileDrag={{ scale: 1.1 }}
  className="w-20 h-20 bg-accent"
/>`,category:"ui-ux",tags:["animation","framer-motion","interaction"],difficulty:"intermediate"},{id:"socket-io-basic",title:"Socket.io Basic Setup",description:"Real-time bi-directional communication.",promptText:'Set up a basic Socket.io server and client. The server should broadcast a "message" event to all connected clients when it receives one.',code:`// Server
io.on('connection', (socket) => {
  socket.on('message', (msg) => {
    io.emit('message', msg);
  });
});

// Client
socket.emit('message', 'Hello!');
socket.on('message', (msg) => console.log(msg));`,category:"backend",tags:["real-time","websockets","socket.io"],difficulty:"intermediate"},{id:"react-context-theme",title:"Theme Context Provider",description:"Manage light/dark mode state globally.",promptText:"Implement a ThemeProvider using React Context. Include a toggle function and persist the choice in localStorage.",code:`const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const toggle = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
};`,category:"ui-ux",tags:["react","context","theme"],difficulty:"intermediate"},{id:"express-helmet-security",title:"Security Headers with Helmet",description:"Protect Express apps by setting various HTTP headers.",promptText:'Configure the "helmet" middleware in an Express app to improve security. Enable Content Security Policy (CSP) with custom settings.',code:`const helmet = require('helmet');

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "trusted-scripts.com"],
    },
  },
}));`,category:"backend",tags:["security","middleware","node.js"],difficulty:"beginner"},{id:"tailwind-custom-font",title:"Custom Font in Tailwind",description:"Add and use a local or Google font.",promptText:"Configure a custom font family in tailwind.config.js and use it in your components.",code:`// tailwind.config.js
theme: {
  extend: {
    fontFamily: {
      'display': ['Oswald', 'sans-serif'],
    }
  }
}

// Usage
<h1 className="font-display">Custom Font</h1>`,category:"ui-ux",tags:["tailwind","typography","config"],difficulty:"beginner"},{id:"node-stream-pipe",title:"File Streaming with Pipe",description:"Efficiently read and write large files.",promptText:"Write a Node.js script that reads a large CSV file and pipes it into a compressed GZIP file using streams.",code:`const fs = require('fs');
const zlib = require('zlib');

fs.createReadStream('large.csv')
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream('large.csv.gz'));`,category:"backend",tags:["node.js","streams","performance"],difficulty:"intermediate"},{id:"framer-motion-page-transition",title:"Page Transition Animation",description:"Smooth fade and slide between routes.",promptText:"Implement a page transition effect using Framer Motion and React Router. The page should fade out and slide left when exiting, and fade in and slide from right when entering.",code:`<motion.div
  initial={{ opacity: 0, x: 100 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: -100 }}
  transition={{ duration: 0.5 }}
>
  {children}
</motion.div>`,category:"ui-ux",tags:["animation","framer-motion","navigation"],difficulty:"intermediate"},{id:"prisma-many-to-many",title:"Prisma Many-to-Many",description:"Define and query many-to-many relationships.",promptText:'Define a many-to-many relationship between "Post" and "Tag" in a Prisma schema. Show how to create a post with multiple tags in a single query.',code:`// schema.prisma
model Post {
  id    Int    @id @default(autoincrement())
  tags  Tag[]
}
model Tag {
  id    Int    @id @default(autoincrement())
  posts Post[]
}

// Query
await prisma.post.create({
  data: {
    tags: {
      connect: [{ id: 1 }, { id: 2 }]
    }
  }
})`,category:"backend",tags:["database","prisma","orm"],difficulty:"intermediate"},{id:"css-custom-checkbox",title:"Custom Checkbox Styling",description:"Replace default browser checkbox with a custom design.",promptText:"Create a custom checkbox using only CSS. Hide the default input and style a label with a custom checkmark animation on click.",code:`.checkbox input { display: none; }
.checkbox .box {
  width: 20px;
  height: 20px;
  border: 2px solid #ccc;
}
.checkbox input:checked + .box {
  background: #6366f1;
  border-color: #6366f1;
}`,category:"ui-ux",tags:["css","ui","forms"],difficulty:"beginner"},{id:"express-morgan-logging",title:"HTTP Request Logging",description:"Log every incoming request to the console.",promptText:'Set up "morgan" logging middleware in Express. Use the "combined" format for production and "dev" format for development.',code:`const morgan = require('morgan');

if (process.env.NODE_ENV === 'production') {
  app.use(morgan('combined'));
} else {
  app.use(morgan('dev'));
}`,category:"backend",tags:["middleware","logging","node.js"],difficulty:"beginner"},{id:"react-hook-form-basic",title:"Form with React Hook Form",description:"Manage form state and validation efficiently.",promptText:"Implement a simple login form using React Hook Form. Include validation for email and password fields and handle form submission.",code:`const { register, handleSubmit, formState: { errors } } = useForm();

return (
  <form onSubmit={handleSubmit(onSubmit)}>
    <input {...register("email", { required: true })} />
    {errors.email && <span>Required</span>}
    <button type="submit">Login</button>
  </form>
);`,category:"ui-ux",tags:["react","forms","validation"],difficulty:"beginner"},{id:"node-child-process-spawn",title:"Spawn Child Process",description:"Run external commands from Node.js.",promptText:'Use "child_process.spawn" to run a shell command (e.g., "ls -lh") and stream the output to the main process console.',code:`const { spawn } = require('child_process');
const ls = spawn('ls', ['-lh', '/usr']);

ls.stdout.on('data', (data) => {
  console.log(\`stdout: \${data}\`);
});`,category:"backend",tags:["node.js","system","process"],difficulty:"intermediate"},{id:"tailwind-dark-mode-class",title:"Dark Mode with Class",description:"Toggle dark mode manually using a CSS class.",promptText:'Configure Tailwind CSS to use the "class" strategy for dark mode. Show how to toggle the "dark" class on the html element.',code:`// tailwind.config.js
module.exports = {
  darkMode: 'class',
}

// Toggle
document.documentElement.classList.toggle('dark');`,category:"ui-ux",tags:["tailwind","dark-mode","config"],difficulty:"beginner"},{id:"express-session-redis",title:"Session Store with Redis",description:"Persist user sessions in Redis for scalability.",promptText:'Configure "express-session" to use "connect-redis" as the session store. Include basic session settings like secret and cookie security.',code:`const session = require('express-session');
const RedisStore = require('connect-redis')(session);

app.use(session({
  store: new RedisStore({ client: redisClient }),
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: true }
}));`,category:"backend",tags:["auth","redis","session"],difficulty:"advanced"},{id:"framer-motion-exit-animation",title:"Exit Animation with AnimatePresence",description:"Animate elements as they are removed from the DOM.",promptText:'Use "AnimatePresence" to animate a notification toast. It should slide in from the top and slide back out when closed.',code:`<AnimatePresence>
  {show && (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
    >
      Toast Message
    </motion.div>
  )}
</AnimatePresence>`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"node-crypto-hash",title:"SHA-256 Hashing",description:"Generate a secure hash of a string.",promptText:'Use the built-in "crypto" module in Node.js to generate a SHA-256 hash of a given string and output it in hex format.',code:`const crypto = require('crypto');

const hash = crypto.createHash('sha256')
                   .update('some data')
                   .digest('hex');`,category:"backend",tags:["security","cryptography","node.js"],difficulty:"beginner"},{id:"tailwind-grid-auto-fit",title:"Responsive Grid Auto-Fit",description:"A grid that automatically adjusts column count based on width.",promptText:'Create a responsive grid using Tailwind CSS "grid-cols-[repeat(auto-fit,minmax(250px,1fr))]" to make cards wrap without media queries.',code:`<div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
  <Card />
  <Card />
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"intermediate"},{id:"express-static-files",title:"Serve Static Files",description:"Make a directory accessible via URL.",promptText:'Configure Express to serve static files from a directory named "public". Show how to access an image stored in that folder.',code:`app.use(express.static('public'));

// Access via: http://localhost:3000/images/logo.png`,category:"backend",tags:["node.js","web","middleware"],difficulty:"beginner"},{id:"react-lazy-loading",title:"Component Lazy Loading",description:"Split code and load components only when needed.",promptText:'Use "React.lazy" and "Suspense" to load a heavy component only when it is rendered. Include a fallback loading state.',code:`const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <HeavyComponent />
    </Suspense>
  );
}`,category:"ui-ux",tags:["react","performance","optimization"],difficulty:"intermediate"},{id:"node-path-join",title:"Cross-Platform Path Joining",description:"Construct file paths safely across OS.",promptText:'Use the "path" module to join multiple directory segments into a single path string that works on both Windows and Linux.',code:`const path = require('path');
const fullPath = path.join(__dirname, 'data', 'users.json');`,category:"backend",tags:["node.js","utility","system"],difficulty:"beginner"},{id:"framer-motion-layout-prop",title:"Smooth Layout Changes",description:"Animate elements as they change size or position.",promptText:'Use the "layout" prop in Framer Motion to automatically animate a list of items when they are reordered or when an item is removed.',code:`<motion.div layout>
  {items.map(item => (
    <motion.div key={item.id} layout>
      {item.text}
    </motion.div>
  ))}
</motion.div>`,category:"ui-ux",tags:["animation","framer-motion","layout"],difficulty:"intermediate"},{id:"express-proxy-middleware",title:"API Proxy Middleware",description:"Forward requests to another server.",promptText:'Use "http-proxy-middleware" in Express to proxy all requests starting with "/api" to a backend server running on port 5000.',code:`const { createProxyMiddleware } = require('http-proxy-middleware');

app.use('/api', createProxyMiddleware({ 
  target: 'http://localhost:5000', 
  changeOrigin: true 
}));`,category:"backend",tags:["api","middleware","node.js"],difficulty:"intermediate"},{id:"tailwind-group-hover",title:"Group Hover Effect",description:"Style child elements when parent is hovered.",promptText:'Use Tailwind "group" and "group-hover" classes to change the color of an icon and text inside a card when the card itself is hovered.',code:`<div className="group p-4 hover:bg-blue-500">
  <Icon className="text-gray-400 group-hover:text-white" />
  <p className="text-gray-600 group-hover:text-white">Hover me</p>
</div>`,category:"ui-ux",tags:["tailwind","interaction","ui"],difficulty:"beginner"},{id:"node-fs-promises",title:"Async File Operations",description:"Read and write files using Promises.",promptText:'Use "fs.promises" to read a JSON file, modify a value, and write it back to the disk using async/await.',code:`const fs = require('fs').promises;

const updateData = async () => {
  const data = JSON.parse(await fs.readFile('data.json', 'utf8'));
  data.updated = true;
  await fs.writeFile('data.json', JSON.stringify(data));
};`,category:"backend",tags:["node.js","system","async"],difficulty:"beginner"},{id:"react-use-callback-optimization",title:"Memoizing Callbacks",description:"Prevent unnecessary re-renders of child components.",promptText:'Use "useCallback" to memoize an event handler function that is passed as a prop to a memoized child component.',code:`const handleClick = useCallback(() => {
  console.log('Clicked!');
}, [dependency]);

return <MemoizedChild onClick={handleClick} />;`,category:"ui-ux",tags:["react","performance","optimization"],difficulty:"intermediate"},{id:"express-body-parser",title:"JSON Body Parsing",description:"Access request body data in Express.",promptText:'Configure Express to automatically parse incoming JSON request bodies so they are available on "req.body".',code:`app.use(express.json());

app.post('/user', (req, res) => {
  console.log(req.body.name);
});`,category:"backend",tags:["middleware","node.js","web"],difficulty:"beginner"},{id:"tailwind-peer-focus",title:"Peer Focus Styling",description:"Style an element based on the focus state of a sibling.",promptText:'Use Tailwind "peer" and "peer-focus" to animate a label when the input field next to it is focused.',code:`<input className="peer ..." />
<label className="peer-focus:text-blue-500 ...">
  Email Address
</label>`,category:"ui-ux",tags:["tailwind","ui","forms"],difficulty:"intermediate"},{id:"node-url-parsing",title:"URL Parsing with WHATWG",description:"Extract components from a URL string.",promptText:'Use the built-in "URL" class in Node.js to parse a URL and extract the hostname, pathname, and search parameters.',code:`const myUrl = new URL('https://example.com/p/a/t/h?query=string');
console.log(myUrl.hostname);
console.log(myUrl.searchParams.get('query'));`,category:"backend",tags:["node.js","utility","web"],difficulty:"beginner"},{id:"framer-motion-variants",title:"Animation Variants",description:"Define reusable animation states.",promptText:"Create a set of variants for a modal animation (hidden, visible) and use them to animate the modal container and its children.",code:`const variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
}

<motion.div variants={variants} initial="hidden" animate="visible" />`,category:"ui-ux",tags:["animation","framer-motion","best-practices"],difficulty:"intermediate"},{id:"prisma-raw-query",title:"Prisma Raw SQL Query",description:"Execute custom SQL when ORM is not enough.",promptText:'Use "prisma.$queryRaw" to execute a complex SQL query that involves multiple joins and custom aggregations.',code:`const result = await prisma.$queryRaw\`
  SELECT u.name, COUNT(p.id) as postCount
  FROM User u
  JOIN Post p ON u.id = p.authorId
  GROUP BY u.id
\`;`,category:"backend",tags:["database","prisma","sql"],difficulty:"advanced"},{id:"css-scroll-snap",title:"CSS Scroll Snap",description:"Create a smooth snapping effect for image carousels.",promptText:"Implement horizontal scroll snapping using CSS. The container should snap to each child element as the user scrolls through a list of images.",code:`.container {
  display: flex;
  overflow-x: scroll;
  scroll-snap-type: x mandatory;
}
.item {
  scroll-snap-align: center;
}`,category:"ui-ux",tags:["css","layout","ux"],difficulty:"beginner"},{id:"express-compression",title:"Gzip Compression",description:"Reduce response size for faster loading.",promptText:'Set up the "compression" middleware in Express to automatically compress all outgoing responses using Gzip.',code:`const compression = require('compression');
app.use(compression());`,category:"backend",tags:["performance","middleware","node.js"],difficulty:"beginner"},{id:"react-use-reducer-complex",title:"Complex State with useReducer",description:"Manage multi-part state with a reducer function.",promptText:'Implement a shopping cart state using "useReducer". Include actions for adding, removing, and updating item quantities.',code:`const [state, dispatch] = useReducer(reducer, initialState);

dispatch({ type: 'ADD_ITEM', payload: item });`,category:"ui-ux",tags:["react","state-management","logic"],difficulty:"intermediate"},{id:"node-os-info",title:"System Information Utility",description:"Get CPU, memory, and network details.",promptText:'Use the "os" module to write a script that logs the total system memory, free memory, and the number of CPU cores.',code:`const os = require('os');
console.log(os.totalmem());
console.log(os.freemem());
console.log(os.cpus().length);`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-container-center",title:"Centered Container",description:"A responsive container that stays centered.",promptText:'Configure Tailwind to automatically center the "container" class and add default horizontal padding.',code:`// tailwind.config.js
theme: {
  container: {
    center: true,
    padding: '2rem',
  },
}`,category:"ui-ux",tags:["tailwind","layout","config"],difficulty:"beginner"},{id:"express-cookie-parser",title:"Cookie Parsing Middleware",description:"Read and write cookies in Express.",promptText:'Set up "cookie-parser" and show how to read a cookie named "user_id" and set a new cookie with an expiration date.',code:`const cookieParser = require('cookie-parser');
app.use(cookieParser());

app.get('/', (req, res) => {
  console.log(req.cookies.user_id);
  res.cookie('visited', 'true', { maxAge: 900000 });
});`,category:"backend",tags:["middleware","node.js","web"],difficulty:"beginner"},{id:"server-sent-events-sse-1",title:"Server-Sent Events (SSE)",description:"Unidirectional real-time updates from server to client.",promptText:"Implement a Server-Sent Events (SSE) endpoint in Express that streams real-time notifications to the client over a single HTTP connection.",code:`app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: new Date() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(interval));
});`,category:"backend",tags:["real-time","api","sse"],difficulty:"intermediate"},{id:"react-use-memo-expensive",title:"Memoizing Expensive Calculations",description:"Optimize performance by caching computed values.",promptText:'Use "useMemo" to cache the result of an expensive filtering and sorting operation on a large list of items.',code:`const sortedItems = useMemo(() => {
  return items
    .filter(i => i.active)
    .sort((a, b) => a.value - b.value);
}, [items]);`,category:"ui-ux",tags:["react","performance","optimization"],difficulty:"beginner"},{id:"node-fs-watch",title:"Watch File Changes",description:"Monitor a file or directory for updates.",promptText:'Use "fs.watch" to monitor a configuration file and reload it whenever it is modified by an external process.',code:`const fs = require('fs');

fs.watch('config.json', (eventType, filename) => {
  if (eventType === 'change') {
    console.log('Config updated, reloading...');
    loadConfig();
  }
});`,category:"backend",tags:["node.js","system","automation"],difficulty:"intermediate"},{id:"tailwind-backdrop-blur",title:"Backdrop Blur Effect",description:"Create a frosted glass effect on an overlay.",promptText:'Use Tailwind "backdrop-blur-md" to create a frosted glass effect for a fixed header that overlays a scrolling background.',code:`<header className="sticky top-0 bg-white/30 backdrop-blur-md">
  Navigation
</header>`,category:"ui-ux",tags:["tailwind","ui","glassmorphism"],difficulty:"beginner"},{id:"express-rate-limit-redis",title:"Distributed Rate Limiting",description:"Rate limit requests across multiple server instances.",promptText:'Configure "express-rate-limit" to use "rate-limit-redis" for storing request counts in a shared Redis instance.',code:`const rateLimit = require('express-rate-limit');
const RedisStore = require('rate-limit-redis');

const limiter = rateLimit({
  store: new RedisStore({ client: redisClient }),
  windowMs: 15 * 60 * 1000,
  max: 100,
});`,category:"backend",tags:["security","redis","performance"],difficulty:"advanced"},{id:"framer-motion-scroll-reveal",title:"Scroll-Triggered Reveal",description:"Animate elements as they enter the viewport.",promptText:'Use "whileInView" in Framer Motion to animate a section from 0 to 1 opacity and slide it up when it becomes visible during scrolling.',code:`<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
  Content
</motion.section>`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"beginner"},{id:"node-dns-lookup",title:"DNS Lookup Utility",description:"Resolve hostnames to IP addresses.",promptText:'Use the "dns" module in Node.js to resolve a domain name (e.g., "google.com") to its IPv4 address.',code:`const dns = require('dns');

dns.lookup('google.com', (err, address, family) => {
  console.log('address: %j family: IPv%s', address, family);
});`,category:"backend",tags:["node.js","network","utility"],difficulty:"beginner"},{id:"react-error-boundary-custom",title:"Custom Error Boundary",description:"Catch and handle errors in the component tree.",promptText:"Implement a React Error Boundary component that displays a custom fallback UI and logs the error to an external service.",code:`class ErrorBoundary extends React.Component {
  componentDidCatch(error, info) {
    logError(error, info);
  }
  render() {
    if (this.state.hasError) return <Fallback />;
    return this.props.children;
  }
}`,category:"ui-ux",tags:["react","best-practices","error-handling"],difficulty:"intermediate"},{id:"express-basic-auth",title:"Basic HTTP Authentication",description:"Simple username/password protection for routes.",promptText:'Implement a basic authentication middleware in Express that checks for a "Basic" authorization header with a hardcoded username and password.',code:`const basicAuth = (req, res, next) => {
  const auth = { login: 'admin', password: 'password' };
  const b64auth = (req.headers.authorization || '').split(' ')[1] || '';
  const [login, password] = Buffer.from(b64auth, 'base64').toString().split(':');

  if (login === auth.login && password === auth.password) return next();
  res.set('WWW-Authenticate', 'Basic realm="401"');
  res.status(401).send('Authentication required.');
};`,category:"backend",tags:["security","auth","middleware"],difficulty:"beginner"},{id:"tailwind-gradient-border-hover",title:"Gradient Border on Hover",description:"A button with a border that lights up with a gradient.",promptText:"Create a button that shows a gradient border only when hovered, using Tailwind CSS and a pseudo-element.",code:`<button className="relative p-[2px] rounded-lg overflow-hidden group">
  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
  <div className="relative bg-black px-6 py-2 rounded-[6px]">
    Hover Me
  </div>
</button>`,category:"ui-ux",tags:["tailwind","ui","interaction"],difficulty:"intermediate"},{id:"node-buffer-base64",title:"Base64 Encoding/Decoding",description:"Convert strings to base64 and back.",promptText:'Use Node.js "Buffer" to encode a plain text string into base64 and then decode it back to the original string.',code:`const b64 = Buffer.from('Hello').toString('base64');
const str = Buffer.from(b64, 'base64').toString('utf8');`,category:"backend",tags:["node.js","utility","cryptography"],difficulty:"beginner"},{id:"framer-motion-path-animation",title:"SVG Path Animation",description:"Animate the drawing of an SVG path.",promptText:"Use Framer Motion to animate an SVG checkmark path. The path should look like it is being drawn from start to finish.",code:`<motion.path
  d="M10 10L20 20L40 5"
  initial={{ pathLength: 0 }}
  animate={{ pathLength: 1 }}
  transition={{ duration: 1 }}
/>`,category:"ui-ux",tags:["animation","svg","framer-motion"],difficulty:"intermediate"},{id:"prisma-transaction-isolation",title:"Prisma Isolation Levels",description:"Set custom isolation levels for transactions.",promptText:'Perform a Prisma transaction with a specific isolation level (e.g., "Serializable") to prevent race conditions during a critical update.',code:`await prisma.$transaction(async (tx) => {
  // logic here
}, {
  isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
});`,category:"backend",tags:["database","prisma","integrity"],difficulty:"advanced"},{id:"css-mask-image",title:"Image Masking",description:"Apply a shape mask to an image using CSS.",promptText:'Use the "mask-image" property in CSS to apply a circular gradient mask to an image, making it fade out towards the edges.',code:`.masked-img {
  mask-image: radial-gradient(circle, black 50%, transparent 100%);
  -webkit-mask-image: radial-gradient(circle, black 50%, transparent 100%);
}`,category:"ui-ux",tags:["css","ui","graphics"],difficulty:"intermediate"},{id:"express-validator-basic",title:"Input Validation with Express-Validator",description:"Validate and sanitize request data.",promptText:'Use "express-validator" to validate that an "email" field is a valid email and a "password" field is at least 5 characters long.',code:`const { body, validationResult } = require('express-validator');

app.post('/user', body('email').isEmail(), (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  // logic here
});`,category:"backend",tags:["validation","security","middleware"],difficulty:"beginner"},{id:"react-use-ref-dom",title:"Accessing DOM with useRef",description:"Get a direct reference to a DOM element.",promptText:'Use "useRef" to focus an input field automatically when a component mounts.',code:`const inputRef = useRef(null);
useEffect(() => {
  inputRef.current.focus();
}, []);

return <input ref={inputRef} />;`,category:"ui-ux",tags:["react","hooks","ui"],difficulty:"beginner"},{id:"node-http-server-raw",title:"Raw HTTP Server",description:"Create a server without any frameworks.",promptText:'Use the built-in "http" module in Node.js to create a simple server that responds with "Hello World" to every request.',code:`const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Hello World');
});
server.listen(3000);`,category:"backend",tags:["node.js","web","system"],difficulty:"beginner"},{id:"tailwind-typography-plugin",title:"Tailwind Typography (prose)",description:"Style raw HTML content (like Markdown) beautifully.",promptText:'Use the "@tailwindcss/typography" plugin to style a block of content with the "prose" class, including dark mode support.',code:`<article className="prose dark:prose-invert">
  <h1>Title</h1>
  <p>Content...</p>
</article>`,category:"ui-ux",tags:["tailwind","typography","plugin"],difficulty:"beginner"},{id:"express-timeout-middleware",title:"Request Timeout",description:"Terminate long-running requests.",promptText:"Implement a timeout middleware in Express that returns a 503 status code if a request takes longer than 5 seconds to complete.",code:`const timeout = require('connect-timeout');
app.use(timeout('5s'));
app.use((req, res, next) => {
  if (!req.timedout) next();
});`,category:"backend",tags:["performance","middleware","node.js"],difficulty:"intermediate"},{id:"framer-motion-keyframe-animation",title:"Keyframe Animations",description:"Animate through a sequence of values.",promptText:"Use Framer Motion to animate an element through a sequence of scales and rotations (e.g., scale from 1 to 1.5 to 1, rotate 0 to 180 to 360).",code:`<motion.div
  animate={{
    scale: [1, 1.5, 1.5, 1, 1],
    rotate: [0, 0, 270, 270, 0],
    borderRadius: ["20%", "20%", "50%", "50%", "20%"],
  }}
/>`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"node-events-emitter",title:"Custom Event Emitter",description:"Implement pub/sub pattern in Node.js.",promptText:'Create a custom class that extends "EventEmitter" and emits a "data-ready" event when a specific method is called.',code:`const EventEmitter = require('events');
class MyEmitter extends EventEmitter {}
const myEmitter = new MyEmitter();

myEmitter.on('event', () => console.log('Event occurred!'));
myEmitter.emit('event');`,category:"backend",tags:["node.js","logic","system"],difficulty:"beginner"},{id:"tailwind-custom-spacing",title:"Custom Spacing Scale",description:"Add specific padding/margin values to Tailwind.",promptText:'Extend the Tailwind spacing scale in tailwind.config.js to include a "128" value (32rem).',code:`// tailwind.config.js
theme: {
  extend: {
    spacing: {
      '128': '32rem',
    }
  }
}`,category:"ui-ux",tags:["tailwind","layout","config"],difficulty:"beginner"},{id:"express-method-override",title:"HTTP Method Override",description:"Support PUT/DELETE from HTML forms.",promptText:'Use "method-override" in Express to allow clients to use HTTP verbs like PUT or DELETE in places where they are not natively supported (e.g., HTML forms).',code:`const methodOverride = require('method-override');
app.use(methodOverride('_method'));

// Form: <form action="/?_method=DELETE" method="POST">`,category:"backend",tags:["web","middleware","node.js"],difficulty:"beginner"},{id:"react-use-layout-effect-dom",title:"useLayoutEffect for DOM",description:"Read DOM measurements before paint.",promptText:`Use "useLayoutEffect" to measure the height of a DOM element and update another element's position based on that measurement.`,code:`useLayoutEffect(() => {
  const { height } = ref.current.getBoundingClientRect();
  setHeight(height);
}, []);`,category:"ui-ux",tags:["react","hooks","performance"],difficulty:"intermediate"},{id:"node-cluster-module",title:"Multi-Core Clustering",description:"Run multiple instances of your app to utilize all CPU cores.",promptText:'Use the "cluster" module to fork multiple worker processes for an Express app, ensuring it restarts workers if they crash.',code:`const cluster = require('cluster');
if (cluster.isMaster) {
  for (let i = 0; i < numCPUs; i++) cluster.fork();
} else {
  app.listen(3000);
}`,category:"backend",tags:["node.js","performance","scaling"],difficulty:"advanced"},{id:"tailwind-ring-offset",title:"Focus Ring with Offset",description:"A focus ring that has a gap between it and the element.",promptText:'Style a button with a focus ring that has a 2px offset and a custom color using Tailwind "ring-2 ring-offset-2 ring-blue-500".',code:`<button className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
  Click Me
</button>`,category:"ui-ux",tags:["tailwind","ui","accessibility"],difficulty:"beginner"},{id:"express-subdomain-routing",title:"Subdomain Routing",description:"Handle requests to different subdomains.",promptText:'Implement subdomain routing in Express using the "express-subdomain" package or by checking "req.headers.host".',code:`app.use((req, res, next) => {
  const host = req.headers.host;
  if (host.startsWith('admin.')) {
    // admin logic
  }
  next();
});`,category:"backend",tags:["web","node.js","routing"],difficulty:"intermediate"},{id:"react-memo-component",title:"Memoizing Components",description:"Prevent re-renders if props haven't changed.",promptText:'Use "React.memo" to wrap a functional component that renders a large list item to prevent it from re-rendering unless its specific data changes.',code:`const ListItem = React.memo(({ data }) => {
  return <div>{data.name}</div>;
});`,category:"ui-ux",tags:["react","performance","optimization"],difficulty:"beginner"},{id:"node-readline-interface",title:"CLI Input with Readline",description:"Create interactive command-line tools.",promptText:'Use the "readline" module to create a simple CLI that asks the user for their name and then greets them.',code:`const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Name? ', name => {
  console.log(\`Hi \${name}!\`);
  readline.close();
});`,category:"backend",tags:["node.js","cli","utility"],difficulty:"beginner"},{id:"tailwind-gradient-conic",title:"Conic Gradient Background",description:"A circular gradient effect.",promptText:'Implement a conic gradient background using Tailwind CSS "bg-[conic-gradient(...)]" to create a colorful spinner or background.',code:'<div className="bg-[conic-gradient(from_0deg,#ff0000,#00ff00,#0000ff,#ff0000)] w-20 h-20 rounded-full" />',category:"ui-ux",tags:["tailwind","ui","graphics"],difficulty:"intermediate"},{id:"express-response-time",title:"Response Time Header",description:"Measure how long requests take to process.",promptText:'Use "response-time" middleware in Express to add an "X-Response-Time" header to every response.',code:`const responseTime = require('response-time');
app.use(responseTime());`,category:"backend",tags:["performance","middleware","node.js"],difficulty:"beginner"},{id:"react-use-imperative-handle",title:"Custom Ref Handle",description:"Expose specific methods from a child to a parent.",promptText:'Use "useImperativeHandle" to expose a "focus" and "clear" method from a custom input component to its parent.',code:`useImperativeHandle(ref, () => ({
  focus: () => inputRef.current.focus(),
  clear: () => setValue(''),
}));`,category:"ui-ux",tags:["react","hooks","advanced"],difficulty:"advanced"},{id:"node-worker-threads-basic",title:"Worker Threads Basic",description:"Run CPU-intensive tasks in separate threads.",promptText:"Set up a simple worker thread in Node.js that performs a heavy calculation and sends the result back to the main thread.",code:`const { Worker, isMainThread, parentPort } = require('worker_threads');

if (isMainThread) {
  const worker = new Worker(__filename);
  worker.on('message', msg => console.log(msg));
} else {
  parentPort.postMessage('Done!');
}`,category:"backend",tags:["node.js","performance","concurrency"],difficulty:"advanced"},{id:"tailwind-grid-rows-subgrid",title:"CSS Subgrid with Tailwind",description:"Inherit grid tracks from a parent grid.",promptText:'Use Tailwind "grid-rows-subgrid" to align nested elements across different grid items.',code:`<div className="grid grid-rows-4">
  <div className="grid grid-rows-subgrid row-span-4">
    ...
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-vhost-middleware",title:"Virtual Host Middleware",description:"Serve different apps based on the domain name.",promptText:'Use "vhost" middleware in Express to serve a "mainApp" on "example.com" and an "adminApp" on "admin.example.com".',code:`const vhost = require('vhost');
app.use(vhost('example.com', mainApp));
app.use(vhost('admin.example.com', adminApp));`,category:"backend",tags:["web","node.js","routing"],difficulty:"intermediate"},{id:"react-use-debug-value",title:"Debug Value in DevTools",description:"Label custom hooks in React DevTools.",promptText:'Use "useDebugValue" in a custom hook to display its current state or a formatted label in the React DevTools.',code:`function useMyHook() {
  const [val, setVal] = useState(0);
  useDebugValue(val > 0 ? 'Active' : 'Inactive');
  return [val, setVal];
}`,category:"ui-ux",tags:["react","hooks","debugging"],difficulty:"beginner"},{id:"node-util-promisify",title:"Promisify Callback Functions",description:"Convert callback-style functions to Promises.",promptText:'Use "util.promisify" to convert a legacy callback-based function (like "fs.readFile") into a function that returns a Promise.',code:`const util = require('util');
const fs = require('fs');
const readFile = util.promisify(fs.readFile);

const data = await readFile('file.txt');`,category:"backend",tags:["node.js","utility","async"],difficulty:"beginner"},{id:"tailwind-mask-gradient",title:"Gradient Mask with Tailwind",description:"Fade out elements using masks.",promptText:'Apply a linear gradient mask to a div using Tailwind arbitrary values for "mask-image".',code:`<div className="mask-[linear-gradient(to_bottom,black,transparent)]">
  Content
</div>`,category:"ui-ux",tags:["tailwind","ui","graphics"],difficulty:"intermediate"},{id:"express-serve-index",title:"Directory Index Listing",description:"Show a list of files in a directory in the browser.",promptText:'Use "serve-index" middleware in Express to allow users to browse and download files from a specific server directory.',code:`const serveIndex = require('serve-index');
app.use('/files', express.static('public/files'), serveIndex('public/files', { icons: true }));`,category:"backend",tags:["web","node.js","utility"],difficulty:"beginner"},{id:"react-strict-mode-check",title:"React Strict Mode",description:"Enable extra checks and warnings for your app.",promptText:'Wrap your main "App" component in "React.StrictMode" and explain what it does for development.',code:`<React.StrictMode>
  <App />
</React.StrictMode>`,category:"ui-ux",tags:["react","best-practices","debugging"],difficulty:"beginner"},{id:"node-zlib-compression",title:"Zlib Compression Utility",description:"Compress and decompress data buffers.",promptText:'Use the "zlib" module to compress a string into a GZIP buffer and then decompress it back.',code:`const zlib = require('zlib');
const input = 'Hello World';
zlib.gzip(input, (err, buffer) => {
  zlib.gunzip(buffer, (err, result) => {
    console.log(result.toString());
  });
});`,category:"backend",tags:["node.js","performance","utility"],difficulty:"intermediate"},{id:"tailwind-animate-pulse-custom",title:"Custom Pulse Animation",description:"Modify the built-in pulse animation.",promptText:'Customize the "pulse" animation in tailwind.config.js to change its duration and opacity levels.',code:`// tailwind.config.js
theme: {
  extend: {
    animation: {
      'slow-pulse': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    }
  }
}`,category:"ui-ux",tags:["tailwind","animation","config"],difficulty:"beginner"},{id:"express-error-handler-custom",title:"Custom Error Class",description:"Create structured error objects for better handling.",promptText:'Define a custom "AppError" class that extends "Error" and includes a "statusCode" and "isOperational" flag.',code:`class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}`,category:"backend",tags:["node.js","best-practices","error-handling"],difficulty:"intermediate"},{id:"react-use-id-hook",title:"Unique ID Generation",description:"Generate stable IDs for accessibility.",promptText:'Use the "useId" hook to generate unique IDs for a label and input pair to ensure they are correctly linked for screen readers.',code:`const id = useId();
return (
  <>
    <label htmlFor={id}>Name</label>
    <input id={id} />
  </>
);`,category:"ui-ux",tags:["react","accessibility","hooks"],difficulty:"beginner"},{id:"node-crypto-random-bytes",title:"Secure Random Bytes",description:"Generate cryptographically strong random data.",promptText:'Use "crypto.randomBytes" to generate a secure 32-byte random string in hex format for use as a secret or token.',code:`const crypto = require('crypto');
const token = crypto.randomBytes(32).toString('hex');`,category:"backend",tags:["security","cryptography","node.js"],difficulty:"beginner"},{id:"tailwind-grid-auto-rows-min",title:"Grid Auto-Rows Min-Max",description:"Control the height of automatically generated rows.",promptText:'Set a minimum and maximum height for automatically generated grid rows using Tailwind "grid-auto-rows-[minmax(100px,auto)]".',code:`<div className="grid grid-auto-rows-[minmax(100px,auto)]">
  <Item />
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"intermediate"},{id:"express-response-locals",title:"Response Locals",description:"Pass data between middlewares and views.",promptText:'Use "res.locals" to store user information in an authentication middleware so it can be accessed by subsequent route handlers or template engines.',code:`app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});`,category:"backend",tags:["middleware","node.js","web"],difficulty:"beginner"},{id:"react-use-transition-hook",title:"Non-Blocking State Updates",description:"Mark state updates as transitions to keep UI responsive.",promptText:'Use "useTransition" to wrap a heavy search filtering operation so that the input field remains responsive while the list is being filtered.',code:`const [isPending, startTransition] = useTransition();
const handleChange = (e) => {
  startTransition(() => {
    setFilter(e.target.value);
  });
};`,category:"ui-ux",tags:["react","performance","hooks"],difficulty:"intermediate"},{id:"node-os-homedir",title:"Get User Home Directory",description:"Locate the current user's home folder.",promptText:`Use the "os" module to find the absolute path to the current user's home directory in a cross-platform way.`,code:`const os = require('os');
console.log(os.homedir());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-gradient-radial",title:"Radial Gradient Background",description:"A circular gradient effect.",promptText:"Create a radial gradient background that fades from a center color to transparent using Tailwind arbitrary values.",code:'<div className="bg-[radial-gradient(circle,var(--tw-gradient-stops))] from-blue-500 to-transparent" />',category:"ui-ux",tags:["tailwind","ui","graphics"],difficulty:"intermediate"},{id:"server-sent-events-sse-2",title:"Server-Sent Events (SSE)",description:"Unidirectional real-time updates from server to client.",promptText:"Implement a Server-Sent Events (SSE) endpoint in Express that streams real-time notifications to the client over a single HTTP connection.",code:`app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: new Date() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(interval));
});`,category:"backend",tags:["real-time","api","sse"],difficulty:"intermediate"},{id:"react-use-callback-optimization-1",title:"useCallback for Event Handlers",description:"Memoize functions to prevent unnecessary child re-renders.",promptText:'Use "useCallback" to memoize an "onDelete" handler passed to a memoized list item component.',code:`const handleDelete = useCallback((id) => {
  setItems(prev => prev.filter(item => item.id !== id));
}, []);`,category:"ui-ux",tags:["react","performance","hooks"],difficulty:"beginner"},{id:"node-path-join-utility",title:"Cross-Platform Path Joining",description:'Safely join path segments using the "path" module.',promptText:'Use "path.join" to construct a file path that works on both Windows and Unix-like systems.',code:`const path = require('path');
const fullPath = path.join(__dirname, 'data', 'users.json');`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-aspect-video",title:"Responsive Video Aspect Ratio",description:"Maintain a 16:9 ratio for video containers.",promptText:'Use Tailwind "aspect-video" to ensure a video iframe maintains a 16:9 aspect ratio across different screen sizes.',code:`<div className="aspect-video w-full">
  <iframe src="..." className="w-full h-full" />
</div>`,category:"ui-ux",tags:["tailwind","layout","ui"],difficulty:"beginner"},{id:"express-cors-options",title:"Advanced CORS Configuration",description:"Restrict access to specific origins and methods.",promptText:'Configure the "cors" middleware in Express to only allow requests from "https://trusted-site.com" and permit only GET and POST methods.',code:`const cors = require('cors');
app.use(cors({
  origin: 'https://trusted-site.com',
  methods: ['GET', 'POST'],
}));`,category:"backend",tags:["security","middleware","web"],difficulty:"intermediate"},{id:"framer-motion-drag-constraints",title:"Drag with Constraints",description:"Restrict dragging to a specific area.",promptText:"Use Framer Motion to make an element draggable but restricted within a parent container's bounds.",code:`<motion.div
  drag
  dragConstraints={parentRef}
  className="w-20 h-20 bg-blue-500"
/>`,category:"ui-ux",tags:["animation","framer-motion","interaction"],difficulty:"intermediate"},{id:"node-stream-transform",title:"Transform Stream Utility",description:"Modify data as it flows through a stream.",promptText:'Create a custom "Transform" stream in Node.js that converts all incoming text to uppercase.',code:`const { Transform } = require('stream');
const upperCaseTr = new Transform({
  transform(chunk, encoding, callback) {
    this.push(chunk.toString().toUpperCase());
    callback();
  }
});`,category:"backend",tags:["node.js","streams","performance"],difficulty:"advanced"},{id:"react-portal-modal-1",title:"Modals with React Portals",description:"Render components outside the main DOM hierarchy.",promptText:'Use "createPortal" to render a modal component at the end of the "body" tag to avoid z-index and overflow issues.',code:`return createPortal(
  <div className="modal">...</div>,
  document.body
);`,category:"ui-ux",tags:["react","ui","best-practices"],difficulty:"intermediate"},{id:"express-morgan-logging-1",title:"HTTP Request Logging",description:"Log incoming requests for debugging and monitoring.",promptText:'Use "morgan" middleware in Express to log requests in the "combined" Apache format to the console.',code:`const morgan = require('morgan');
app.use(morgan('combined'));`,category:"backend",tags:["monitoring","middleware","node.js"],difficulty:"beginner"},{id:"tailwind-line-clamp",title:"Truncate Multi-line Text",description:"Limit text to a specific number of lines.",promptText:'Use Tailwind "line-clamp-3" to truncate a long paragraph after 3 lines with an ellipsis.',code:`<p className="line-clamp-3">
  Long text content...
</p>`,category:"ui-ux",tags:["tailwind","typography","ui"],difficulty:"beginner"},{id:"node-crypto-hash-1",title:"Generate SHA-256 Hash",description:"Create a unique fingerprint for data.",promptText:'Use the "crypto" module to generate a SHA-256 hash of a string and output it in hex format.',code:`const crypto = require('crypto');
const hash = crypto.createHash('sha256')
  .update('data')
  .digest('hex');`,category:"backend",tags:["security","cryptography","node.js"],difficulty:"beginner"},{id:"framer-motion-variants-stagger",title:"Staggered Children Animation",description:"Animate a list of items one after another.",promptText:"Use Framer Motion variants to stagger the entrance animation of child elements within a parent container.",code:`const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"prisma-raw-query-unsafe",title:"Unsafe Raw Prisma Query",description:"Execute raw SQL with dynamic parameters.",promptText:'Use "prisma.$queryRawUnsafe" to execute a raw SQL query string that includes dynamic user input (use with caution).',code:"const users = await prisma.$queryRawUnsafe(\n  `SELECT * FROM User WHERE name = '${name}'`\n);",category:"backend",tags:["database","prisma","security"],difficulty:"advanced"},{id:"css-scroll-behavior-smooth",title:"Smooth Scrolling",description:"Enable smooth transitions for anchor links.",promptText:'Use the "scroll-behavior: smooth" CSS property on the "html" element to make page jumps feel fluid.',code:`html {
  scroll-behavior: smooth;
}`,category:"ui-ux",tags:["css","ux","ui"],difficulty:"beginner"},{id:"express-session-basic",title:"Basic Session Management",description:"Store user data across multiple requests.",promptText:'Configure "express-session" with a secret key and "resave: false" to manage user sessions in an Express application.',code:`const session = require('express-session');
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
}));`,category:"backend",tags:["auth","middleware","node.js"],difficulty:"intermediate"},{id:"react-use-reducer-complex-1",title:"Complex State with useReducer",description:"Manage state transitions with a reducer function.",promptText:'Implement a "useReducer" hook to manage a shopping cart state with "ADD_ITEM", "REMOVE_ITEM", and "CLEAR_CART" actions.',code:`const [state, dispatch] = useReducer(reducer, initialState);
dispatch({ type: 'ADD_ITEM', payload: item });`,category:"ui-ux",tags:["react","hooks","logic"],difficulty:"intermediate"},{id:"node-fs-promises-api",title:"FS Promises API",description:"Use modern async/await with the file system.",promptText:'Use "fs.promises.writeFile" to save a JSON object to a file asynchronously.',code:`const fs = require('fs').promises;
await fs.writeFile('data.json', JSON.stringify(data));`,category:"backend",tags:["node.js","system","async"],difficulty:"beginner"},{id:"tailwind-gradient-text-1",title:"Gradient Text Effect",description:"Apply a gradient color to text.",promptText:'Use Tailwind "bg-clip-text text-transparent bg-gradient-to-r" to create a beautiful gradient effect on a heading.',code:`<h1 className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">
  Gradient Text
</h1>`,category:"ui-ux",tags:["tailwind","typography","ui"],difficulty:"beginner"},{id:"express-static-options",title:"Static File Options",description:"Configure caching and headers for static assets.",promptText:'Use "express.static" with options to set a "max-age" for static files to improve browser caching.',code:`app.use(express.static('public', {
  maxAge: '1d',
  etag: false
}));`,category:"backend",tags:["performance","middleware","node.js"],difficulty:"intermediate"},{id:"framer-motion-exit-animation-1",title:"Exit Animations",description:"Animate elements as they are removed from the DOM.",promptText:'Use "AnimatePresence" and the "exit" prop in Framer Motion to fade out an element when it is removed from a list.',code:`<AnimatePresence>
  {show && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    />
  )}
</AnimatePresence>`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"node-http-proxy-basic",title:"Simple HTTP Proxy",description:"Forward requests to another server.",promptText:'Use "http-proxy" to create a simple proxy server that forwards all incoming requests to "http://localhost:9000".',code:`const httpProxy = require('http-proxy');
const proxy = httpProxy.createProxyServer({});
http.createServer((req, res) => {
  proxy.web(req, res, { target: 'http://localhost:9000' });
}).listen(8000);`,category:"backend",tags:["network","node.js","utility"],difficulty:"advanced"},{id:"tailwind-custom-font-family",title:"Custom Font Family",description:"Add a new font to your Tailwind theme.",promptText:'Extend the Tailwind theme in tailwind.config.js to include a custom "display" font family.',code:`// tailwind.config.js
theme: {
  extend: {
    fontFamily: {
      display: ['Oswald', 'sans-serif'],
    }
  }
}`,category:"ui-ux",tags:["tailwind","typography","config"],difficulty:"beginner"},{id:"express-cookie-parser-basic",title:"Parsing Cookies",description:"Read cookie data from incoming requests.",promptText:'Use "cookie-parser" middleware in Express to access cookies via "req.cookies".',code:`const cookieParser = require('cookie-parser');
app.use(cookieParser());
app.get('/', (req, res) => {
  console.log(req.cookies);
});`,category:"backend",tags:["web","middleware","node.js"],difficulty:"beginner"},{id:"react-use-deferred-value",title:"Deferring Value Updates",description:"Delay updating a value to prioritize more urgent updates.",promptText:'Use "useDeferredValue" to defer the update of a search result list while the user is typing in an input field.',code:`const deferredValue = useDeferredValue(value);
return <Results list={deferredValue} />;`,category:"ui-ux",tags:["react","performance","hooks"],difficulty:"advanced"},{id:"node-child-process-exec",title:"Execute Shell Commands",description:"Run external programs from Node.js.",promptText:'Use "child_process.exec" to run a simple shell command (like "ls" or "dir") and log the output to the console.',code:`const { exec } = require('child_process');
exec('ls', (err, stdout, stderr) => {
  if (err) return;
  console.log(stdout);
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"tailwind-grid-cols-fill",title:"Responsive Grid Auto-Fill",description:"Create a grid that automatically adds columns as space allows.",promptText:'Use Tailwind "grid-cols-[repeat(auto-fill,minmax(200px,1fr))]" to create a responsive card grid without media queries.',code:`<div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
  <Card />
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"intermediate"},{id:"express-router-merge-params",title:"Merge Router Params",description:"Access parent route parameters in a child router.",promptText:'Configure an Express Router with "mergeParams: true" so that it can access parameters defined in the parent route (e.g., "/user/:userId/posts").',code:`const router = express.Router({ mergeParams: true });
router.get('/', (req, res) => {
  const { userId } = req.params;
});`,category:"backend",tags:["web","node.js","routing"],difficulty:"intermediate"},{id:"react-lazy-loading-component",title:"Lazy Loading Components",description:"Load components only when they are needed.",promptText:'Use "React.lazy" and "Suspense" to lazy load a heavy "Chart" component to reduce the initial bundle size.',code:`const Chart = React.lazy(() => import('./Chart'));
return (
  <Suspense fallback={<Loading />}>
    <Chart />
  </Suspense>
);`,category:"ui-ux",tags:["react","performance","optimization"],difficulty:"beginner"},{id:"node-url-module-parsing",title:"URL Parsing Utility",description:"Extract components from a URL string.",promptText:'Use the "url" module (or the global "URL" object) to parse a URL string and extract the hostname and query parameters.',code:`const myUrl = new URL('https://example.com/p?id=123');
console.log(myUrl.hostname, myUrl.searchParams.get('id'));`,category:"backend",tags:["node.js","utility","web"],difficulty:"beginner"},{id:"tailwind-scroll-snap-align",title:"Scroll Snap Alignment",description:"Create a smooth snapping effect for horizontal scrolls.",promptText:'Use Tailwind "snap-x snap-mandatory" on a container and "snap-center" on items to create a horizontal carousel effect.',code:`<div className="flex overflow-x-auto snap-x snap-mandatory">
  <div className="snap-center shrink-0 w-full">...</div>
</div>`,category:"ui-ux",tags:["tailwind","ux","ui"],difficulty:"intermediate"},{id:"express-compression-middleware",title:"Gzip Compression",description:"Compress response bodies to reduce payload size.",promptText:'Use the "compression" middleware in Express to automatically Gzip all responses sent to the client.',code:`const compression = require('compression');
app.use(compression());`,category:"backend",tags:["performance","middleware","node.js"],difficulty:"beginner"},{id:"react-use-sync-external-store",title:"Sync with External Store",description:"Subscribe to an external data source in a concurrent-safe way.",promptText:'Use "useSyncExternalStore" to subscribe to a browser API like "window.navigator.onLine" to track connectivity status.',code:`const isOnline = useSyncExternalStore(
  subscribe,
  () => navigator.onLine
);`,category:"ui-ux",tags:["react","hooks","advanced"],difficulty:"advanced"},{id:"node-fs-append-file",title:"Append Data to File",description:"Add content to the end of an existing file.",promptText:'Use "fs.appendFile" to add a new log entry to a "logs.txt" file without overwriting its existing content.',code:`const fs = require('fs');
fs.appendFile('logs.txt', 'New log entry\\n', err => {
  if (err) throw err;
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-group-hover-variants",title:"Group Hover Styling",description:"Style child elements based on parent hover state.",promptText:'Use Tailwind "group" and "group-hover:translate-x-2" to animate an arrow icon when its parent card is hovered.',code:`<div className="group">
  <span className="group-hover:translate-x-2 transition-transform">→</span>
</div>`,category:"ui-ux",tags:["tailwind","ui","interaction"],difficulty:"beginner"},{id:"express-helmet-security-1",title:"Security Headers with Helmet",description:"Protect your app from common web vulnerabilities.",promptText:'Use "helmet" middleware in Express to set various security-related HTTP headers (like CSP, XSS protection).',code:`const helmet = require('helmet');
app.use(helmet());`,category:"backend",tags:["security","middleware","node.js"],difficulty:"beginner"},{id:"react-use-insertion-effect",title:"useInsertionEffect for CSS-in-JS",description:"Inject styles into the DOM before other effects run.",promptText:'Explain the use case for "useInsertionEffect" and provide a simple example of injecting a style tag.',code:`useInsertionEffect(() => {
  const style = document.createElement('style');
  style.textContent = '.my-class { color: red; }';
  document.head.appendChild(style);
}, []);`,category:"ui-ux",tags:["react","hooks","advanced"],difficulty:"advanced"},{id:"node-path-extname",title:"Get File Extension",description:"Extract the extension from a file path.",promptText:'Use "path.extname" to determine if a given file path points to a ".json" file.',code:`const path = require('path');
const isJson = path.extname('data.json') === '.json';`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-peer-focus-styling",title:"Peer Focus Styling",description:"Style an element based on the focus state of a sibling.",promptText:`Use Tailwind "peer" and "peer-focus:text-blue-500" to change a label's color when its associated input field is focused.`,code:`<input className="peer" />
<label className="peer-focus:text-blue-500">Label</label>`,category:"ui-ux",tags:["tailwind","ui","interaction"],difficulty:"beginner"},{id:"express-body-parser-json",title:"Parsing JSON Payloads",description:"Handle JSON data in POST requests.",promptText:'Configure Express to automatically parse incoming JSON request bodies using "express.json()".',code:`app.use(express.json());
app.post('/data', (req, res) => {
  console.log(req.body);
});`,category:"backend",tags:["web","middleware","node.js"],difficulty:"beginner"},{id:"react-memo-callback-hook",title:"Memoizing Callbacks",description:"Prevent function recreation on every render.",promptText:'Use "useCallback" to memoize a function that fetches data, ensuring it only changes if the "userId" dependency changes.',code:"const fetchData = useCallback(async () => {\n  const res = await fetch(`/api/user/${userId}`);\n}, [userId]);",category:"ui-ux",tags:["react","performance","hooks"],difficulty:"beginner"},{id:"node-fs-readdir-sync",title:"List Directory Files Sync",description:"Get an array of filenames in a folder synchronously.",promptText:'Use "fs.readdirSync" to get a list of all files in the current directory and log them to the console.',code:`const fs = require('fs');
const files = fs.readdirSync('.');
console.log(files);`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-advanced",title:"Advanced Subgrid Layout",description:"Complex alignment using CSS subgrid.",promptText:'Implement a multi-column layout where nested items align perfectly with the parent grid using Tailwind "grid-cols-subgrid".',code:`<div className="grid grid-cols-12">
  <div className="col-span-6 grid grid-cols-subgrid">
    <div className="col-span-2">...</div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-router-prefixing",title:"Route Prefixing",description:"Organize routes under a common path.",promptText:`Use "app.use('/api/v1', router)" to prefix all routes defined in a separate router file with "/api/v1".`,code:`const apiRouter = require('./routes/api');
app.use('/api/v1', apiRouter);`,category:"backend",tags:["web","node.js","routing"],difficulty:"beginner"},{id:"react-use-effect-cleanup",title:"Effect Cleanup Function",description:"Clean up resources like timers or subscriptions.",promptText:'Implement a "useEffect" hook that sets up a "setInterval" and returns a cleanup function to clear the interval when the component unmounts.',code:`useEffect(() => {
  const id = setInterval(() => {}, 1000);
  return () => clearInterval(id);
}, []);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"beginner"},{id:"node-os-cpus-info",title:"Get CPU Information",description:"Retrieve details about the system's processor.",promptText:'Use the "os" module to get an array containing information about each logical CPU core on the machine.',code:`const os = require('os');
console.log(os.cpus());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-aspect-square",title:"Square Aspect Ratio",description:"Force an element to be a perfect square.",promptText:'Use Tailwind "aspect-square" to ensure a profile picture container remains square regardless of its width.',code:'<div className="aspect-square w-32 bg-gray-200 rounded-full" />',category:"ui-ux",tags:["tailwind","layout","ui"],difficulty:"beginner"},{id:"express-error-middleware-basic",title:"Basic Error Middleware",description:"Catch all errors in your Express app.",promptText:"Implement a global error-handling middleware in Express that catches all errors and returns a 500 status code with a JSON error message.",code:`app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});`,category:"backend",tags:["node.js","best-practices","error-handling"],difficulty:"beginner"},{id:"react-use-context-basic",title:"Basic Context Usage",description:"Access global data without prop drilling.",promptText:'Use the "useContext" hook to access a "ThemeContext" and apply its current value to a button component.',code:`const theme = useContext(ThemeContext);
return <button style={{ color: theme.color }}>Button</button>;`,category:"ui-ux",tags:["react","hooks","state-management"],difficulty:"beginner"},{id:"node-path-resolve-absolute",title:"Resolve Absolute Path",description:"Convert a relative path to an absolute one.",promptText:'Use "path.resolve" to get the absolute path of a file relative to the current working directory.',code:`const path = require('path');
const absPath = path.resolve('data.json');`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-scroll-padding",title:"Scroll Padding Top",description:"Add space at the top of a scroll container.",promptText:'Use Tailwind "scroll-pt-20" on the "html" element to prevent fixed headers from overlapping anchor link targets.',code:`<html className="scroll-pt-20">
  ...
</html>`,category:"ui-ux",tags:["tailwind","ux","ui"],difficulty:"beginner"},{id:"server-sent-events-sse-3",title:"Server-Sent Events (SSE)",description:"Unidirectional real-time updates from server to client.",promptText:"Implement a Server-Sent Events (SSE) endpoint in Express that streams real-time notifications to the client over a single HTTP connection.",code:`app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: new Date() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(interval));
});`,category:"backend",tags:["real-time","api","sse"],difficulty:"intermediate"},{id:"react-use-memo-list",title:"Memoizing List Items",description:"Optimize rendering of large lists.",promptText:'Use "useMemo" to pre-calculate a list of formatted items to avoid expensive re-formatting on every render.',code:`const formattedItems = useMemo(() => {
  return rawItems.map(item => ({ ...item, date: formatDate(item.timestamp) }));
}, [rawItems]);`,category:"ui-ux",tags:["react","performance","hooks"],difficulty:"beginner"},{id:"node-fs-watch-file",title:"Watch Specific File",description:"Monitor a single file for changes.",promptText:'Use "fs.watchFile" to monitor a specific log file and trigger a callback whenever its size or modification time changes.',code:`const fs = require('fs');
fs.watchFile('app.log', (curr, prev) => {
  console.log('File changed!');
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"tailwind-grid-cols-subgrid-basic",title:"Basic Subgrid",description:"Align nested grid items with parent columns.",promptText:'Use Tailwind "grid-cols-subgrid" to make a nested div inherit the column structure of its parent grid.',code:`<div className="grid grid-cols-4">
  <div className="grid grid-cols-subgrid col-span-4">
    ...
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-basic-auth-middleware",title:"Basic Auth Middleware",description:"Protect routes with simple credentials.",promptText:'Implement a basic authentication middleware in Express that checks for a specific "Authorization" header.',code:`const auth = (req, res, next) => {
  if (req.headers.authorization === 'SecretToken') return next();
  res.status(401).send('Unauthorized');
};`,category:"backend",tags:["security","middleware","node.js"],difficulty:"beginner"},{id:"framer-motion-layout-animation",title:"Layout Transitions",description:"Animate elements as their layout changes.",promptText:'Use the "layout" prop in Framer Motion to automatically animate the size and position of elements when their container changes.',code:`<motion.div layout className="card">
  {expanded && <Content />}
</motion.div>`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"node-dns-resolve-mx",title:"Resolve MX Records",description:"Find mail servers for a domain.",promptText:'Use the "dns" module in Node.js to resolve the Mail Exchange (MX) records for a given domain name.',code:`const dns = require('dns');
dns.resolveMx('google.com', (err, addresses) => {
  console.log(addresses);
});`,category:"backend",tags:["node.js","network","utility"],difficulty:"intermediate"},{id:"react-error-boundary-basic",title:"Basic Error Boundary",description:"Catch JavaScript errors in child components.",promptText:"Implement a basic class-based Error Boundary in React that catches errors and displays a static fallback message.",code:`class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <h1>Something went wrong.</h1>;
    return this.props.children;
  }
}`,category:"ui-ux",tags:["react","best-practices","error-handling"],difficulty:"intermediate"},{id:"express-response-json",title:"Sending JSON Responses",description:"Return structured data from your API.",promptText:'Use "res.json()" in Express to send a JSON object as the response to a client request.',code:`app.get('/api', (req, res) => {
  res.json({ message: 'Hello World' });
});`,category:"backend",tags:["web","node.js","api"],difficulty:"beginner"},{id:"tailwind-backdrop-blur-sm",title:"Subtle Backdrop Blur",description:"Apply a light frosted effect.",promptText:'Use Tailwind "backdrop-blur-sm" on a semi-transparent overlay to create a subtle glass effect.',code:`<div className="bg-white/50 backdrop-blur-sm">
  Content
</div>`,category:"ui-ux",tags:["tailwind","ui","glassmorphism"],difficulty:"beginner"},{id:"node-buffer-alloc",title:"Allocate Buffer",description:"Create a new buffer of a specific size.",promptText:'Use "Buffer.alloc" to create a zero-filled buffer of 1024 bytes.',code:"const buf = Buffer.alloc(1024);",category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"framer-motion-while-hover",title:"Hover Scale Animation",description:"Scale an element when the mouse is over it.",promptText:'Use "whileHover" in Framer Motion to scale a button to 1.1x its size when hovered.',code:`<motion.button whileHover={{ scale: 1.1 }}>
  Click Me
</motion.button>`,category:"ui-ux",tags:["animation","framer-motion","interaction"],difficulty:"beginner"},{id:"prisma-upsert-basic",title:"Prisma Upsert",description:"Create or update a record in one operation.",promptText:`Use "prisma.user.upsert" to update a user's email if they exist, or create a new user if they don't.`,code:`await prisma.user.upsert({
  where: { id: 1 },
  update: { email: 'new@mail.com' },
  create: { email: 'new@mail.com', name: 'John' },
});`,category:"backend",tags:["database","prisma","logic"],difficulty:"intermediate"},{id:"css-aspect-ratio-property",title:"CSS aspect-ratio",description:"Set a preferred aspect ratio for an element.",promptText:'Use the "aspect-ratio" CSS property to ensure a div always maintains a 4/3 ratio.',code:`.box {
  aspect-ratio: 4 / 3;
}`,category:"ui-ux",tags:["css","layout","ui"],difficulty:"beginner"},{id:"express-query-params",title:"Accessing Query Params",description:"Read data from the URL query string.",promptText:'Use "req.query" in Express to access a "search" parameter from a URL like "/search?q=term".',code:"app.get('/search', (req, res) => {\n  const query = req.query.q;\n  res.send(`Searching for: ${query}`);\n});",category:"backend",tags:["web","node.js","routing"],difficulty:"beginner"},{id:"react-use-ref-previous",title:"Store Previous Value",description:"Keep track of a value from the previous render.",promptText:'Use "useRef" and "useEffect" to create a custom hook that returns the previous value of a state variable.',code:`const prevRef = useRef();
useEffect(() => {
  prevRef.current = value;
}, [value]);
const prevValue = prevRef.current;`,category:"ui-ux",tags:["react","hooks","logic"],difficulty:"intermediate"},{id:"node-http-get-request",title:"HTTP GET Request",description:"Fetch data from an external API.",promptText:'Use the built-in "http" module in Node.js to make a GET request to an external URL and log the response body.',code:`const http = require('http');
http.get('http://api.example.com', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => console.log(data));
});`,category:"backend",tags:["node.js","network","utility"],difficulty:"intermediate"},{id:"tailwind-gradient-from-to",title:"Simple Linear Gradient",description:"Fade between two colors.",promptText:'Use Tailwind "bg-gradient-to-b from-blue-500 to-purple-500" to create a vertical gradient background.',code:'<div className="bg-gradient-to-b from-blue-500 to-purple-500 w-full h-64" />',category:"ui-ux",tags:["tailwind","ui","graphics"],difficulty:"beginner"},{id:"express-redirect-basic",title:"HTTP Redirect",description:"Send the client to a different URL.",promptText:'Use "res.redirect()" in Express to redirect a user from an old path to a new one.',code:`app.get('/old', (req, res) => {
  res.redirect('/new');
});`,category:"backend",tags:["web","node.js","routing"],difficulty:"beginner"},{id:"framer-motion-spring-transition",title:"Spring Transitions",description:"Create bouncy, natural-feeling animations.",promptText:`Use a "spring" transition in Framer Motion to animate an element's movement with specific stiffness and damping.`,code:`<motion.div
  animate={{ x: 100 }}
  transition={{ type: "spring", stiffness: 100, damping: 10 }}
/>`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"beginner"},{id:"node-events-once",title:"Listen for Event Once",description:"Handle an event only the first time it occurs.",promptText:'Use "emitter.once" to listen for a "connection" event and trigger a callback only once, even if the event is emitted multiple times.',code:`const EventEmitter = require('events');
const myEmitter = new EventEmitter();
myEmitter.once('event', () => console.log('Once!'));
myEmitter.emit('event');
myEmitter.emit('event');`,category:"backend",tags:["node.js","logic","system"],difficulty:"beginner"},{id:"tailwind-grid-cols-12",title:"12-Column Grid",description:"Standard layout grid for complex designs.",promptText:'Use Tailwind "grid-cols-12" to create a standard 12-column grid container.',code:`<div className="grid grid-cols-12 gap-4">
  <div className="col-span-8">Main</div>
  <div className="col-span-4">Sidebar</div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"beginner"},{id:"express-cookie-parser-signed",title:"Signed Cookies",description:"Verify cookie integrity with a secret.",promptText:'Use "cookie-parser" with a secret to sign cookies and access them via "req.signedCookies".',code:`const cookieParser = require('cookie-parser');
app.use(cookieParser('secret'));
app.get('/', (req, res) => {
  console.log(req.signedCookies);
});`,category:"backend",tags:["security","middleware","node.js"],difficulty:"intermediate"},{id:"react-use-memo-callback-comparison",title:"useMemo vs useCallback",description:"Understand when to use each hook.",promptText:'Provide a simple example comparing "useMemo" for values and "useCallback" for functions.',code:`const val = useMemo(() => compute(x), [x]);
const fn = useCallback(() => doWork(y), [y]);`,category:"ui-ux",tags:["react","hooks","performance"],difficulty:"beginner"},{id:"node-child-process-spawn-1",title:"Spawn Child Process",description:"Stream data from an external program.",promptText:'Use "child_process.spawn" to run a command and listen to its "stdout" stream for real-time output.',code:"const { spawn } = require('child_process');\nconst ls = spawn('ls', ['-lh', '/usr']);\nls.stdout.on('data', data => console.log(`stdout: ${data}`));",category:"backend",tags:["node.js","system","utility"],difficulty:"advanced"},{id:"tailwind-animate-bounce-custom",title:"Custom Bounce Animation",description:"Modify the bounce effect.",promptText:'Customize the "bounce" animation in Tailwind to make it faster or slower.',code:`// tailwind.config.js
theme: {
  extend: {
    animation: {
      'fast-bounce': 'bounce 0.5s infinite',
    }
  }
}`,category:"ui-ux",tags:["tailwind","animation","config"],difficulty:"beginner"},{id:"express-router-use",title:"Router-Level Middleware",description:"Apply middleware only to specific route groups.",promptText:'Use "router.use()" to apply an authentication middleware only to routes defined within a specific router instance.',code:`const router = express.Router();
router.use(authMiddleware);
router.get('/profile', (req, res) => { ... });`,category:"backend",tags:["web","node.js","routing"],difficulty:"beginner"},{id:"react-use-effect-dependency-primitive",title:"Primitive Dependencies",description:"Ensure stable effect triggers.",promptText:'Explain why using primitive values (like strings or numbers) in "useEffect" dependencies is safer than using objects or arrays.',code:`useEffect(() => {
  // logic
}, [id]); // id is a string, stable`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"beginner"},{id:"node-os-platform-check",title:"Check OS Platform",description:"Detect the operating system at runtime.",promptText:'Use the "os" module to check if the current platform is "win32", "darwin", or "linux".',code:`const os = require('os');
if (os.platform() === 'win32') {
  // Windows logic
}`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-auto-flow-dense",title:"Dense Grid Flow",description:"Fill in gaps in a grid layout.",promptText:'Use Tailwind "grid-flow-dense" to make a grid automatically fill in empty spaces with smaller items.',code:`<div className="grid grid-cols-3 grid-flow-dense">
  <div className="col-span-2">Large</div>
  <div>Small</div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"intermediate"},{id:"express-response-send-status",title:"Send Status Code Only",description:"Return a status without a body.",promptText:'Use "res.sendStatus()" in Express to return a 204 (No Content) or 404 (Not Found) status code immediately.',code:`app.delete('/item/:id', (req, res) => {
  res.sendStatus(204);
});`,category:"backend",tags:["web","node.js","api"],difficulty:"beginner"},{id:"react-use-callback-ref",title:"Callback Refs",description:"Handle DOM nodes when they are mounted or unmounted.",promptText:"Use a callback ref to measure a DOM node's dimensions as soon as it is rendered.",code:`const ref = useCallback(node => {
  if (node !== null) {
    console.log(node.getBoundingClientRect());
  }
}, []);
return <div ref={ref}>Measure me</div>;`,category:"ui-ux",tags:["react","hooks","advanced"],difficulty:"advanced"},{id:"node-util-inspect-options",title:"Inspect Object with Options",description:"Format objects for logging with depth and colors.",promptText:'Use "util.inspect" to log a deeply nested object with a depth of 5 and colorized output.',code:`const util = require('util');
console.log(util.inspect(obj, { depth: 5, colors: true }));`,category:"backend",tags:["node.js","utility","debugging"],difficulty:"beginner"},{id:"tailwind-scroll-snap-type",title:"Scroll Snap Type",description:"Define the snapping behavior for a container.",promptText:'Use Tailwind "snap-y snap-proximity" to create a vertical scroll container where items snap to the top when close.',code:`<div className="h-64 overflow-y-auto snap-y snap-proximity">
  <div className="snap-start h-64">Item 1</div>
</div>`,category:"ui-ux",tags:["tailwind","ux","ui"],difficulty:"intermediate"},{id:"express-app-set-title",title:"App Settings with app.set",description:"Store global configuration in the Express app.",promptText:'Use "app.set()" to store a global "title" variable and retrieve it in a route using "app.get()".',code:`app.set('title', 'My App');
app.get('/', (req, res) => {
  res.send(app.get('title'));
});`,category:"backend",tags:["web","node.js","config"],difficulty:"beginner"},{id:"react-use-memo-expensive-calculation",title:"Expensive Calculation Memo",description:"Cache the result of a heavy function.",promptText:'Use "useMemo" to cache the result of a prime number calculation that depends on a "limit" state.',code:"const primes = useMemo(() => calculatePrimes(limit), [limit]);",category:"ui-ux",tags:["react","performance","hooks"],difficulty:"beginner"},{id:"node-fs-stat-utility",title:"Get File Stats",description:"Check file size, creation date, and type.",promptText:'Use "fs.stat" to check if a path is a directory or a file and log its size in bytes.',code:`const fs = require('fs');
fs.stat('file.txt', (err, stats) => {
  console.log(stats.isFile(), stats.size);
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-auto",title:"Grid Auto-Rows",description:"Control the height of implicit grid rows.",promptText:'Use Tailwind "grid-auto-rows-min" to make automatically created rows as small as possible.',code:`<div className="grid grid-auto-rows-min">
  <div>Row 1</div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"beginner"},{id:"express-response-attachment",title:"Force File Download",description:"Prompt the user to save a file.",promptText:'Use "res.attachment()" in Express to set the "Content-Disposition" header and force a file download.',code:`app.get('/download', (req, res) => {
  res.attachment('report.pdf');
  res.send(buffer);
});`,category:"backend",tags:["web","node.js","utility"],difficulty:"beginner"},{id:"react-use-layout-effect-tooltip",title:"Tooltip Positioning",description:"Calculate tooltip position before rendering.",promptText:'Use "useLayoutEffect" to calculate the position of a tooltip relative to its target element before the browser paints.',code:`useLayoutEffect(() => {
  const rect = targetRef.current.getBoundingClientRect();
  setPos({ top: rect.bottom, left: rect.left });
}, [show]);`,category:"ui-ux",tags:["react","hooks","ui"],difficulty:"intermediate"},{id:"node-path-dirname-utility",title:"Get Directory Name",description:"Extract the folder path from a full file path.",promptText:'Use "path.dirname" to get the directory name of the current file using "__filename".',code:`const path = require('path');
const dir = path.dirname(__filename);`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-none",title:"Remove Grid Columns",description:"Reset a grid layout to a single column.",promptText:'Use Tailwind "grid-cols-none" to remove a previously defined grid column structure.',code:`<div className="grid grid-cols-4 md:grid-cols-none">
  ...
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"beginner"},{id:"express-response-set-header",title:"Set Custom Header",description:"Add specific HTTP headers to the response.",promptText:'Use "res.set()" in Express to set a custom "X-Powered-By" header for all responses.',code:`app.use((req, res, next) => {
  res.set('X-Custom-Header', 'Value');
  next();
});`,category:"backend",tags:["web","node.js","api"],difficulty:"beginner"},{id:"react-use-reducer-init",title:"Lazy Reducer Initialization",description:"Initialize reducer state only once.",promptText:'Use the third argument of "useReducer" to lazily initialize the state based on a prop.',code:"const [state, dispatch] = useReducer(reducer, initialArg, init);",category:"ui-ux",tags:["react","hooks","performance"],difficulty:"intermediate"},{id:"node-fs-rename-utility",title:"Rename or Move File",description:"Change a file's name or location.",promptText:'Use "fs.rename" to move a file from "old.txt" to "new.txt" asynchronously.',code:`const fs = require('fs');
fs.rename('old.txt', 'new.txt', err => {
  if (err) throw err;
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-6",title:"6-Row Grid",description:"Create a grid with 6 explicit rows.",promptText:'Use Tailwind "grid-rows-6" to create a vertical grid container with 6 rows.',code:`<div className="grid grid-rows-6 grid-flow-col gap-4">
  <div className="row-span-3">...</div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"beginner"},{id:"express-response-type-html",title:"Set Content-Type",description:"Specify the MIME type of the response.",promptText:'Use "res.type()" in Express to set the "Content-Type" to "text/html" before sending a string.',code:`app.get('/', (req, res) => {
  res.type('html').send('<h1>Hello</h1>');
});`,category:"backend",tags:["web","node.js","api"],difficulty:"beginner"},{id:"react-use-effect-dependency-object",title:"Object Dependencies in Effects",description:"Handle object stability in dependency arrays.",promptText:'Explain why passing an object literal directly into "useEffect" dependencies can cause infinite loops and how to fix it.',code:`useEffect(() => {
  // logic
}, [options.id]); // Use primitive property instead of object`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"intermediate"},{id:"node-os-totalmem-utility",title:"Get Total System Memory",description:"Check how much RAM the machine has.",promptText:'Use the "os" module to get the total amount of system memory in bytes.',code:`const os = require('os');
console.log(os.totalmem());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-nested",title:"Nested Subgrid",description:"Deeply nested grid alignment.",promptText:'Implement a deeply nested grid structure where even the third-level children align with the top-level grid using Tailwind "subgrid".',code:`<div className="grid grid-cols-4">
  <div className="grid grid-cols-subgrid col-span-4">
    <div className="grid grid-cols-subgrid col-span-2">...</div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"server-sent-events-sse-4",title:"Server-Sent Events (SSE)",description:"Unidirectional real-time updates from server to client.",promptText:"Implement a Server-Sent Events (SSE) endpoint in Express that streams real-time notifications to the client over a single HTTP connection.",code:`app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: new Date() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(interval));
});`,category:"backend",tags:["real-time","api","sse"],difficulty:"intermediate"},{id:"react-use-callback-memo-child",title:"useCallback with Memoized Child",description:"Optimize child re-renders by stabilizing functions.",promptText:'Use "useCallback" to wrap a click handler that is passed to a child component wrapped in "React.memo".',code:`const handleClick = useCallback(() => {
  console.log('Clicked!');
}, []);`,category:"ui-ux",tags:["react","performance","hooks"],difficulty:"beginner"},{id:"node-path-basename-utility",title:"Get Filename from Path",description:"Extract the filename from a full path string.",promptText:'Use "path.basename" to get the filename (with or without extension) from a given file path.',code:`const path = require('path');
const name = path.basename('/users/data.json', '.json');`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-nested-deep",title:"Deeply Nested Subgrid",description:"Align items across multiple levels of nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a third-level nested element to align it with the root grid columns.',code:`<div className="grid grid-cols-6">
  <div className="grid grid-cols-subgrid col-span-6">
    <div className="grid grid-cols-subgrid col-span-3">...</div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-basic-auth-secure",title:"Secure Basic Auth",description:"Implement basic auth with environment variables.",promptText:"Implement a basic authentication middleware in Express that compares credentials against values stored in environment variables.",code:`const auth = (req, res, next) => {
  const user = process.env.AUTH_USER;
  const pass = process.env.AUTH_PASS;
  // logic here
};`,category:"backend",tags:["security","middleware","node.js"],difficulty:"intermediate"},{id:"framer-motion-layout-id-shared",title:"Shared Layout Transitions",description:"Animate elements between different components.",promptText:'Use "layoutId" in Framer Motion to create a smooth transition for an element (like a selection indicator) as it moves between different parent components.',code:'<motion.div layoutId="underline" className="bg-blue-500 h-1" />',category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"advanced"},{id:"node-dns-resolve-txt",title:"Resolve TXT Records",description:"Fetch text records for a domain (e.g., for SPF or verification).",promptText:'Use the "dns" module in Node.js to resolve all TXT records for a given domain name.',code:`const dns = require('dns');
dns.resolveTxt('google.com', (err, records) => {
  console.log(records);
});`,category:"backend",tags:["node.js","network","utility"],difficulty:"intermediate"},{id:"react-error-boundary-reset",title:"Resetting Error Boundary",description:"Allow users to recover from a component crash.",promptText:'Implement an Error Boundary that provides a "Try Again" button which resets the error state and attempts to re-render the children.',code:`<button onClick={() => this.setState({ hasError: false })}>
  Try Again
</button>`,category:"ui-ux",tags:["react","best-practices","error-handling"],difficulty:"intermediate"},{id:"express-response-download",title:"Send File for Download",description:"Transfer a file to the client as an attachment.",promptText:'Use "res.download()" in Express to send a file located at a specific path to the client with a custom filename.',code:`app.get('/report', (req, res) => {
  res.download('./files/report-2023.pdf', 'AnnualReport.pdf');
});`,category:"backend",tags:["web","node.js","utility"],difficulty:"beginner"},{id:"tailwind-backdrop-blur-lg",title:"Heavy Backdrop Blur",description:"Create a strong frosted glass effect.",promptText:'Use Tailwind "backdrop-blur-lg" on a dark semi-transparent overlay for a modal background.',code:'<div className="bg-black/40 backdrop-blur-lg fixed inset-0" />',category:"ui-ux",tags:["tailwind","ui","glassmorphism"],difficulty:"beginner"},{id:"node-buffer-from-array",title:"Buffer from Array",description:"Create a buffer from an array of bytes.",promptText:'Use "Buffer.from" to create a new buffer from an array of integers representing byte values.',code:"const buf = Buffer.from([0x62, 0x75, 0x66, 0x66, 0x65, 0x72]);",category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"framer-motion-while-tap",title:"Tap Scale Animation",description:"Provide visual feedback when an element is clicked.",promptText:'Use "whileTap" in Framer Motion to scale a button down to 0.95x when it is being pressed.',code:`<motion.button whileTap={{ scale: 0.95 }}>
  Submit
</motion.button>`,category:"ui-ux",tags:["animation","framer-motion","interaction"],difficulty:"beginner"},{id:"prisma-delete-many-basic",title:"Prisma Delete Many",description:"Remove multiple records based on a filter.",promptText:`Use "prisma.user.deleteMany" to remove all users who haven't logged in for over a year.`,code:`await prisma.user.deleteMany({
  where: { lastLogin: { lt: oneYearAgo } },
});`,category:"backend",tags:["database","prisma","logic"],difficulty:"intermediate"},{id:"css-object-fit-cover",title:"Image Object Fit",description:"Control how an image fills its container.",promptText:'Use the "object-fit: cover" CSS property to ensure an image fills its container without being distorted.',code:`.img-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}`,category:"ui-ux",tags:["css","ui","layout"],difficulty:"beginner"},{id:"express-route-params-validation",title:"Route Param Validation",description:"Ensure URL parameters match a specific format.",promptText:'Use a regex in an Express route definition to ensure a ":userId" parameter only contains digits.',code:`app.get('/user/:userId(\\\\d+)', (req, res) => {
  const { userId } = req.params;
});`,category:"backend",tags:["web","node.js","routing"],difficulty:"intermediate"},{id:"react-use-ref-timer",title:"Timer with useRef",description:"Store a timer ID without triggering re-renders.",promptText:'Use "useRef" to store the ID of a "setInterval" so it can be cleared in the cleanup function of a "useEffect".',code:`const timerRef = useRef();
useEffect(() => {
  timerRef.current = setInterval(() => {}, 1000);
  return () => clearInterval(timerRef.current);
}, []);`,category:"ui-ux",tags:["react","hooks","logic"],difficulty:"beginner"},{id:"node-http-post-request-raw",title:"Raw HTTP POST Request",description:"Send data to an external API without libraries.",promptText:'Use the built-in "http" module to make a POST request with a JSON body to an external endpoint.',code:`const http = require('http');
const req = http.request(options, res => { ... });
req.write(JSON.stringify(data));
req.end();`,category:"backend",tags:["node.js","network","utility"],difficulty:"advanced"},{id:"tailwind-gradient-via",title:"Three-Color Gradient",description:"Fade through an intermediate color.",promptText:'Use Tailwind "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" to create a vibrant horizontal gradient.',code:'<div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 w-full h-32" />',category:"ui-ux",tags:["tailwind","ui","graphics"],difficulty:"beginner"},{id:"express-redirect-status",title:"Redirect with Status Code",description:"Specify a 301 or 302 status for redirects.",promptText:`Use "res.redirect(301, '/new-path')" in Express to perform a permanent redirect.`,code:`app.get('/old-page', (req, res) => {
  res.redirect(301, '/new-page');
});`,category:"backend",tags:["web","node.js","routing"],difficulty:"beginner"},{id:"framer-motion-drag-elastic",title:"Elastic Dragging",description:"Add a rubber-band effect to drag constraints.",promptText:'Use "dragElastic" in Framer Motion to allow an element to be dragged slightly beyond its constraints with a springy return.',code:`<motion.div
  drag
  dragConstraints={{ left: 0, right: 0 }}
  dragElastic={0.2}
/>`,category:"ui-ux",tags:["animation","framer-motion","interaction"],difficulty:"intermediate"},{id:"node-events-remove-listener",title:"Remove Event Listener",description:"Stop responding to specific events.",promptText:'Use "emitter.removeListener" (or "off") to stop a specific callback from being triggered when an event is emitted.',code:`const callback = () => console.log('Hi');
myEmitter.on('event', callback);
myEmitter.removeListener('event', callback);`,category:"backend",tags:["node.js","logic","system"],difficulty:"beginner"},{id:"tailwind-grid-rows-none-reset",title:"Reset Grid Rows",description:"Remove explicit row structure.",promptText:'Use Tailwind "grid-rows-none" to reset a grid container to have no explicit rows.',code:`<div className="grid grid-rows-4 lg:grid-rows-none">
  ...
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"beginner"},{id:"express-cookie-parser-options",title:"Cookie Parser Options",description:"Configure how cookies are parsed.",promptText:'Use "cookie-parser" with custom options to handle complex cookie scenarios.',code:`const cookieParser = require('cookie-parser');
app.use(cookieParser('secret', { decode: decodeURIComponent }));`,category:"backend",tags:["web","middleware","node.js"],difficulty:"intermediate"},{id:"react-use-memo-callback-hook-advanced",title:"Advanced Memoization",description:"Combine hooks for complex optimizations.",promptText:'Explain a scenario where you would use both "useMemo" and "useCallback" together to optimize a component tree.',code:`const data = useMemo(() => process(x), [x]);
const handler = useCallback(() => process(data), [data]);`,category:"ui-ux",tags:["react","hooks","performance"],difficulty:"advanced"},{id:"node-child-process-fork",title:"Fork Node.js Process",description:"Run a separate Node.js script with an IPC channel.",promptText:'Use "child_process.fork" to start a new Node.js process and send messages between the parent and child using "process.send".',code:`const { fork } = require('child_process');
const child = fork('child.js');
child.on('message', msg => console.log(msg));
child.send({ hello: 'world' });`,category:"backend",tags:["node.js","system","concurrency"],difficulty:"advanced"},{id:"tailwind-animate-spin-custom",title:"Custom Spin Animation",description:"Change the speed or direction of the spinner.",promptText:'Customize the "spin" animation in Tailwind to create a slow, counter-clockwise rotation.',code:`// tailwind.config.js
theme: {
  extend: {
    keyframes: {
      'spin-reverse': {
        from: { transform: 'rotate(360deg)' },
        to: { transform: 'rotate(0deg)' },
      }
    }
  }
}`,category:"ui-ux",tags:["tailwind","animation","config"],difficulty:"intermediate"},{id:"express-router-param-middleware",title:"Router Param Middleware",description:"Run logic whenever a specific parameter is present in the URL.",promptText:`Use "router.param('id', ...)" to automatically fetch a user from the database whenever an ":id" parameter is used in a route.`,code:`router.param('id', (req, res, next, id) => {
  req.user = fetchUser(id);
  next();
});`,category:"backend",tags:["web","node.js","routing"],difficulty:"intermediate"},{id:"react-use-effect-dependency-function",title:"Function Dependencies",description:"Handle function stability in effects.",promptText:'Explain why passing a function defined inside a component into "useEffect" dependencies requires "useCallback".',code:`const fn = useCallback(() => {}, []);
useEffect(() => {
  fn();
}, [fn]);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"intermediate"},{id:"node-os-uptime-utility",title:"Get System Uptime",description:"Check how long the machine has been running.",promptText:'Use the "os" module to get the system uptime in seconds.',code:`const os = require('os');
console.log(os.uptime());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-auto-flow-row-dense",title:"Row Dense Grid Flow",description:"Prioritize filling rows in a dense grid.",promptText:'Use Tailwind "grid-flow-row-dense" to ensure a grid fills in gaps while maintaining a row-major order.',code:`<div className="grid grid-cols-4 grid-flow-row-dense">
  ...
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"intermediate"},{id:"express-response-jsonp",title:"JSONP Support",description:"Send JSONP responses for cross-domain requests.",promptText:'Use "res.jsonp()" in Express to send a response that supports JSON with padding.',code:`app.get('/api', (req, res) => {
  res.jsonp({ data: 'value' });
});`,category:"backend",tags:["web","node.js","api"],difficulty:"intermediate"},{id:"react-use-callback-ref-cleanup",title:"Callback Ref Cleanup",description:"Handle unmounting in callback refs.",promptText:"Implement a callback ref that performs cleanup (like removing an event listener) when the element is unmounted.",code:`const ref = useCallback(node => {
  if (node) {
    node.addEventListener('click', handler);
  } else {
    // cleanup logic
  }
}, []);`,category:"ui-ux",tags:["react","hooks","advanced"],difficulty:"advanced"},{id:"node-util-format-utility",title:"String Formatting Utility",description:"Create formatted strings using placeholders.",promptText:'Use "util.format" to create a string that includes a formatted number and a string (e.g., "Item %d: %s").',code:`const util = require('util');
const str = util.format('Item %d: %s', 1, 'Apple');`,category:"backend",tags:["node.js","utility","debugging"],difficulty:"beginner"},{id:"tailwind-scroll-snap-stop",title:"Scroll Snap Stop",description:"Force the scroll to stop on every snap point.",promptText:'Use Tailwind "snap-always" on a grid item to ensure the user cannot skip over it while scrolling quickly.',code:`<div className="snap-center snap-always">
  Item
</div>`,category:"ui-ux",tags:["tailwind","ux","ui"],difficulty:"intermediate"},{id:"express-app-enable-trust-proxy",title:"Trust Proxy Setting",description:"Handle headers correctly when behind a proxy.",promptText:`Use "app.enable('trust proxy')" in Express to ensure that "req.ip" and "req.protocol" are correctly populated when running behind a reverse proxy like Nginx.`,code:"app.enable('trust proxy');",category:"backend",tags:["web","node.js","config"],difficulty:"intermediate"},{id:"react-use-memo-expensive-filter",title:"Expensive Filter Memo",description:"Cache the result of a complex filter operation.",promptText:'Use "useMemo" to filter a list of 10,000 items based on multiple search criteria to avoid laggy typing.',code:`const filtered = useMemo(() => {
  return items.filter(item => item.tags.includes(query));
}, [items, query]);`,category:"ui-ux",tags:["react","performance","hooks"],difficulty:"beginner"},{id:"node-fs-access-utility",title:"Check File Permissions",description:"Verify if a file exists and is readable/writable.",promptText:'Use "fs.access" to check if the current process has permission to read a specific file.',code:`const fs = require('fs');
fs.access('config.json', fs.constants.R_OK, err => {
  console.log(err ? 'No access' : 'Can read');
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"tailwind-grid-rows-subgrid-nested-deeply",title:"Deeply Nested Subgrid Rows",description:"Align rows across multiple levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a deeply nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-8">
  <div className="grid grid-rows-subgrid row-span-8">
    <div className="grid grid-rows-subgrid row-span-4">...</div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-vary-header",title:"Set Vary Header",description:"Control how caches respond to different request headers.",promptText:'Use "res.vary()" in Express to add a "Vary: Accept-Encoding" header to the response.',code:`app.get('/', (req, res) => {
  res.vary('Accept-Encoding').send('Hello');
});`,category:"backend",tags:["web","node.js","performance"],difficulty:"intermediate"},{id:"react-use-layout-effect-scroll-lock",title:"Scroll Lock with LayoutEffect",description:"Prevent body scroll when a modal is open.",promptText:'Use "useLayoutEffect" to set "overflow: hidden" on the "body" element when a modal is mounted and restore it when unmounted.',code:`useLayoutEffect(() => {
  document.body.style.overflow = 'hidden';
  return () => document.body.style.overflow = 'unset';
}, []);`,category:"ui-ux",tags:["react","hooks","ui"],difficulty:"intermediate"},{id:"node-path-is-absolute-utility",title:"Check Absolute Path",description:"Determine if a path string is absolute.",promptText:'Use "path.isAbsolute" to check if a user-provided path is an absolute path.',code:`const path = require('path');
console.log(path.isAbsolute('/etc/passwd'));`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-reset",title:"Reset Subgrid Columns",description:"Stop inheriting grid columns from parent.",promptText:'Use Tailwind "grid-cols-none" to stop a nested element from using "subgrid" and define its own columns instead.',code:`<div className="grid grid-cols-subgrid lg:grid-cols-4">
  ...
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"beginner"},{id:"express-response-links",title:"Set Link Header",description:"Provide pagination or related links in headers.",promptText:'Use "res.links()" in Express to set the "Link" header with "next" and "last" page URLs.',code:`res.links({
  next: 'http://api.example.com/users?page=2',
  last: 'http://api.example.com/users?page=5'
});`,category:"backend",tags:["web","node.js","api"],difficulty:"intermediate"},{id:"react-use-reducer-dispatch-stable",title:"Stable Dispatch Function",description:"Understand that dispatch never changes.",promptText:`Explain why "dispatch" from "useReducer" is stable and doesn't need to be included in "useEffect" dependency arrays.`,code:`const [state, dispatch] = useReducer(reducer, initial);
useEffect(() => {
  dispatch({ type: 'INIT' });
}, []); // dispatch is stable`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"beginner"},{id:"node-fs-truncate-utility",title:"Truncate File Size",description:"Change the size of a file to a specific length.",promptText:'Use "fs.truncate" to empty a file by setting its length to 0 bytes.',code:`const fs = require('fs');
fs.truncate('data.log', 0, err => {
  if (err) throw err;
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"tailwind-grid-rows-subgrid-basic-layout",title:"Basic Subgrid Rows",description:"Align nested rows with parent row tracks.",promptText:'Use Tailwind "grid-rows-subgrid" to make a nested element inherit the row structure of its parent grid.',code:`<div className="grid grid-rows-4">
  <div className="grid grid-rows-subgrid row-span-4">
    ...
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-clear-cookie",title:"Clear Cookie",description:"Remove a cookie from the client browser.",promptText:'Use "res.clearCookie()" in Express to delete a specific session cookie.',code:`app.get('/logout', (req, res) => {
  res.clearCookie('session_id').send('Logged out');
});`,category:"backend",tags:["web","node.js","auth"],difficulty:"beginner"},{id:"react-use-effect-dependency-array-empty",title:"Mount-Only Effects",description:"Run logic only once when the component mounts.",promptText:'Explain the behavior of "useEffect" when an empty dependency array "[]" is provided.',code:`useEffect(() => {
  console.log('Mounted');
}, []);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"beginner"},{id:"node-os-loadavg-utility",title:"Get System Load Average",description:"Check CPU load over 1, 5, and 15 minutes.",promptText:'Use the "os" module to get an array containing the 1, 5, and 15 minute load averages.',code:`const os = require('os');
console.log(os.loadavg());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-deeply-nested",title:"Deeply Nested Subgrid Columns",description:"Align columns across multiple levels of nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a deeply nested element to align its columns with the top-level grid.',code:`<div className="grid grid-cols-12">
  <div className="grid grid-cols-subgrid col-span-12">
    <div className="grid grid-cols-subgrid col-span-6">...</div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"server-sent-events-sse-5",title:"Server-Sent Events (SSE)",description:"Unidirectional real-time updates from server to client.",promptText:"Implement a Server-Sent Events (SSE) endpoint in Express that streams real-time notifications to the client over a single HTTP connection.",code:`app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: new Date() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(interval));
});`,category:"backend",tags:["real-time","api","sse"],difficulty:"intermediate"},{id:"react-use-context-theme-toggle",title:"Theme Toggle with Context",description:"Manage dark/light mode globally.",promptText:'Create a "ThemeContext" and a "ThemeProvider" that allows any child component to toggle between "light" and "dark" themes.',code:`const ThemeContext = createContext();
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};`,category:"ui-ux",tags:["react","context","ui"],difficulty:"beginner"},{id:"node-fs-watch-file-utility",title:"Watch File for Changes",description:"Execute logic when a specific file is modified.",promptText:'Use "fs.watchFile" to monitor a configuration file and reload it whenever the "mtime" (modification time) changes.',code:`const fs = require('fs');
fs.watchFile('config.json', (curr, prev) => {
  console.log('File changed!');
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"tailwind-grid-cols-subgrid-nested-triple",title:"Triple Nested Subgrid",description:"Align items across three levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a fourth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-12">
  <div className="grid grid-cols-subgrid col-span-12">
    <div className="grid grid-cols-subgrid col-span-12">
      <div className="grid grid-cols-subgrid col-span-6">...</div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-helmet-security-headers",title:"Helmet Security Headers",description:"Secure Express apps by setting various HTTP headers.",promptText:'Use the "helmet" middleware in Express to automatically set security-related HTTP headers like "X-Content-Type-Options" and "X-Frame-Options".',code:`const helmet = require('helmet');
app.use(helmet());`,category:"backend",tags:["security","middleware","node.js"],difficulty:"beginner"},{id:"framer-motion-stagger-children-dynamic",title:"Dynamic Stagger Children",description:"Animate a list with a delay between each item.",promptText:'Use "staggerChildren" in a Framer Motion variant to animate a list of items where each item fades in 0.1 seconds after the previous one.',code:`const list = {
  visible: {
    transition: { staggerChildren: 0.1 }
  }
};`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"node-crypto-pbkdf2-hashing",title:"PBKDF2 Password Hashing",description:"Securely hash passwords with a salt and iterations.",promptText:'Use "crypto.pbkdf2" to hash a password using HMAC-SHA512 with 100,000 iterations and a 64-byte salt.',code:`const crypto = require('crypto');
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', (err, key) => {
  console.log(key.toString('hex'));
});`,category:"backend",tags:["security","node.js","crypto"],difficulty:"advanced"},{id:"react-use-deferred-value-search",title:"Search with useDeferredValue",description:"Improve UI responsiveness during heavy updates.",promptText:'Use "useDeferredValue" to defer the update of a large search results list while the user is typing in the search input.',code:`const deferredQuery = useDeferredValue(query);
const results = useMemo(() => filter(deferredQuery), [deferredQuery]);`,category:"ui-ux",tags:["react","performance","hooks"],difficulty:"intermediate"},{id:"express-morgan-logging-custom",title:"Custom Morgan Logging",description:"Log HTTP requests in a specific format.",promptText:'Use "morgan" in Express with a custom format string to log the request method, URL, status, and response time.',code:`const morgan = require('morgan');
app.use(morgan(':method :url :status :response-time ms'));`,category:"backend",tags:["web","middleware","node.js"],difficulty:"beginner"},{id:"tailwind-aspect-video-ratio",title:"Aspect Video Ratio",description:"Maintain a 16:9 aspect ratio for videos.",promptText:'Use Tailwind "aspect-video" on a container to ensure it always maintains a 16:9 aspect ratio regardless of its width.',code:`<div className="aspect-video w-full bg-gray-200">
  <iframe src="..." />
</div>`,category:"ui-ux",tags:["tailwind","ui","layout"],difficulty:"beginner"},{id:"node-zlib-gzip-compression",title:"Gzip Compression",description:"Compress a string using the Gzip algorithm.",promptText:'Use the "zlib" module in Node.js to compress a large string into a Gzip buffer.',code:`const zlib = require('zlib');
zlib.gzip('large string data', (err, buffer) => {
  console.log(buffer);
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"framer-motion-drag-snap-to-origin",title:"Drag Snap to Origin",description:"Make an element spring back after being dragged.",promptText:'Use "dragSnapToOrigin" in Framer Motion to make a draggable element automatically return to its starting position when released.',code:"<motion.div drag dragSnapToOrigin />",category:"ui-ux",tags:["animation","framer-motion","interaction"],difficulty:"beginner"},{id:"prisma-upsert-user-profile",title:"Prisma Upsert Profile",description:"Create a record if it doesn't exist, or update it if it does.",promptText:`Use "prisma.profile.upsert" to update a user's bio or create a new profile if one hasn't been set up yet.`,code:`await prisma.profile.upsert({
  where: { userId: 1 },
  update: { bio: 'New bio' },
  create: { userId: 1, bio: 'First bio' },
});`,category:"backend",tags:["database","prisma","logic"],difficulty:"intermediate"},{id:"css-scroll-behavior-smooth-1",title:"Smooth Scrolling",description:"Enable smooth transitions for anchor links.",promptText:'Use the "scroll-behavior: smooth" CSS property on the "html" element to enable smooth scrolling for all internal page links.',code:`html {
  scroll-behavior: smooth;
}`,category:"ui-ux",tags:["css","ux","ui"],difficulty:"beginner"},{id:"express-compression-middleware-1",title:"Gzip Compression Middleware",description:"Compress all HTTP responses automatically.",promptText:'Use the "compression" middleware in Express to Gzip compress all outgoing response bodies.',code:`const compression = require('compression');
app.use(compression());`,category:"backend",tags:["web","middleware","performance"],difficulty:"beginner"},{id:"react-use-transition-loading",title:"Loading State with useTransition",description:"Mark state updates as non-urgent.",promptText:'Use "useTransition" to show a pending state while a heavy data update is being processed in the background.',code:`const [isPending, startTransition] = useTransition();
const handleClick = () => {
  startTransition(() => {
    setData(heavyUpdate());
  });
};`,category:"ui-ux",tags:["react","performance","hooks"],difficulty:"intermediate"},{id:"node-https-get-request-basic",title:"Basic HTTPS GET Request",description:"Fetch data from a secure URL without libraries.",promptText:'Use the built-in "https" module to make a simple GET request to a secure API and log the response body.',code:`const https = require('https');
https.get('https://api.example.com', res => {
  res.on('data', d => process.stdout.write(d));
});`,category:"backend",tags:["node.js","network","utility"],difficulty:"beginner"},{id:"tailwind-columns-multi-column",title:"Multi-Column Layout",description:"Create newspaper-style text columns.",promptText:'Use Tailwind "columns-3" to split a long block of text into three equal-width columns.',code:`<div className="columns-3 gap-8">
  <p>Long text content...</p>
</div>`,category:"ui-ux",tags:["tailwind","layout","ui"],difficulty:"beginner"},{id:"express-static-options-cache",title:"Static Cache Control",description:"Set cache headers for static assets.",promptText:'Use "express.static" with options to set a "max-age" of one day for all files in the "public" folder.',code:`app.use(express.static('public', {
  maxAge: '1d'
}));`,category:"backend",tags:["web","node.js","performance"],difficulty:"intermediate"},{id:"framer-motion-animate-presence-exit",title:"Exit Animations",description:"Animate elements when they are removed from the DOM.",promptText:'Use "AnimatePresence" and the "exit" prop in Framer Motion to fade out an alert box when it is closed.',code:`<AnimatePresence>
  {show && (
    <motion.div exit={{ opacity: 0 }}>
      Alert
    </motion.div>
  )}
</AnimatePresence>`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"node-process-on-exit-cleanup",title:"Process Exit Cleanup",description:"Run code right before the process terminates.",promptText:`Use "process.on('exit', ...)" to log a final message or perform synchronous cleanup when the Node.js process is about to exit.`,code:`process.on('exit', code => {
  console.log('Exiting with code:', code);
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-nested-quad",title:"Quad Nested Subgrid",description:"Align items across four levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a fifth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-16">
  <div className="grid grid-cols-subgrid col-span-16">
    <div className="grid grid-cols-subgrid col-span-16">
      <div className="grid grid-cols-subgrid col-span-16">
        <div className="grid grid-cols-subgrid col-span-8">...</div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-body-parser-limit",title:"Body Parser Size Limit",description:"Prevent large payloads from crashing the server.",promptText:`Use "express.json({ limit: '1mb' })" to restrict the size of incoming JSON request bodies to 1 megabyte.`,code:"app.use(express.json({ limit: '1mb' }));",category:"backend",tags:["security","middleware","node.js"],difficulty:"beginner"},{id:"react-use-id-accessibility",title:"Unique IDs with useId",description:"Generate stable IDs for accessibility attributes.",promptText:'Use "useId" to generate a unique ID for an input field and its associated label to ensure accessibility compliance.',code:`const id = useId();
return (
  <>
    <label htmlFor={id}>Name</label>
    <input id={id} />
  </>
);`,category:"ui-ux",tags:["react","accessibility","hooks"],difficulty:"beginner"},{id:"node-crypto-random-uuid",title:"Generate Random UUID",description:"Create a unique identifier using the crypto module.",promptText:'Use "crypto.randomUUID()" to generate a cryptographically strong random identifier (v4 UUID).',code:`const crypto = require('crypto');
const uuid = crypto.randomUUID();`,category:"backend",tags:["node.js","crypto","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-triple",title:"Triple Nested Subgrid Rows",description:"Align rows across three levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a fourth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-12">
  <div className="grid grid-rows-subgrid row-span-12">
    <div className="grid grid-rows-subgrid row-span-12">
      <div className="grid grid-rows-subgrid row-span-6">...</div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-attachment-1",title:"Set Attachment Header",description:"Force the browser to download a response as a file.",promptText:`Use "res.attachment('report.csv')" in Express to set the "Content-Disposition" header to "attachment".`,code:`app.get('/download', (req, res) => {
  res.attachment('data.csv').send('id,name\\n1,John');
});`,category:"backend",tags:["web","node.js","utility"],difficulty:"beginner"},{id:"react-use-sync-external-store-window-size",title:"Window Size with useSyncExternalStore",description:"Subscribe to external state changes efficiently.",promptText:'Use "useSyncExternalStore" to subscribe to the "window.innerWidth" and update the component only when the window is resized.',code:`const width = useSyncExternalStore(
  subscribe,
  () => window.innerWidth
);`,category:"ui-ux",tags:["react","hooks","performance"],difficulty:"advanced"},{id:"node-fs-read-dir-recursive",title:"Recursive Directory Read",description:"List all files in a directory and its subdirectories.",promptText:'Use "fs.readdir" with the "recursive: true" option to get an array of all file paths within a directory tree.',code:`const fs = require('fs');
fs.readdir('./src', { recursive: true }, (err, files) => {
  console.log(files);
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"tailwind-grid-auto-flow-column-dense",title:"Column Dense Grid Flow",description:"Prioritize filling columns in a dense grid.",promptText:'Use Tailwind "grid-flow-col-dense" to ensure a grid fills in gaps while maintaining a column-major order.',code:`<div className="grid grid-rows-4 grid-flow-col-dense">
  ...
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"intermediate"},{id:"express-response-append-header",title:"Append HTTP Header",description:"Add a value to an existing response header.",promptText:`Use "res.append('Set-Cookie', ...)" in Express to add an additional cookie without overwriting previous ones.`,code:"res.append('Set-Cookie', 'foo=bar; Path=/; HttpOnly');",category:"backend",tags:["web","node.js","api"],difficulty:"intermediate"},{id:"react-use-insertion-effect-css-in-js",title:"CSS-in-JS with useInsertionEffect",description:"Inject styles before layout effects.",promptText:'Explain why "useInsertionEffect" is preferred over "useEffect" for injecting dynamic styles in CSS-in-JS libraries.',code:`useInsertionEffect(() => {
  const style = document.createElement('style');
  style.textContent = '.dynamic { color: red; }';
  document.head.appendChild(style);
}, []);`,category:"ui-ux",tags:["react","hooks","advanced"],difficulty:"advanced"},{id:"node-path-parse-utility",title:"Parse File Path",description:"Break a path string into its constituent parts.",promptText:'Use "path.parse" to get an object containing the root, dir, base, ext, and name of a file path.',code:`const path = require('path');
const parts = path.parse('/home/user/notes.txt');`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-quad",title:"Quad Nested Subgrid Rows",description:"Align rows across four levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a fifth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-16">
  <div className="grid grid-rows-subgrid row-span-16">
    <div className="grid grid-rows-subgrid row-span-16">
      <div className="grid grid-rows-subgrid row-span-16">
        <div className="grid grid-rows-subgrid row-span-8">...</div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-get-header",title:"Get Response Header",description:"Retrieve the value of a header that has already been set.",promptText:`Use "res.get('Content-Type')" in Express to check the value of the "Content-Type" header before sending the response.`,code:"const type = res.get('Content-Type');",category:"backend",tags:["web","node.js","api"],difficulty:"beginner"},{id:"react-use-effect-cleanup-event-listener",title:"Event Listener Cleanup",description:"Prevent memory leaks by removing listeners.",promptText:'Implement a "useEffect" that adds a "keydown" listener to the "window" and removes it in the cleanup function.',code:`useEffect(() => {
  window.addEventListener('keydown', handleKey);
  return () => window.removeEventListener('keydown', handleKey);
}, []);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"beginner"},{id:"node-os-totalmem-utility-1",title:"Get Total System Memory",description:"Check the total amount of RAM on the machine.",promptText:'Use the "os" module to get the total system memory in bytes.',code:`const os = require('os');
console.log(os.totalmem());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-nested-penta",title:"Penta Nested Subgrid Columns",description:"Align columns across five levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a sixth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-20">
  <div className="grid grid-cols-subgrid col-span-20">
    <div className="grid grid-cols-subgrid col-span-20">
      <div className="grid grid-cols-subgrid col-span-20">
        <div className="grid grid-cols-subgrid col-span-20">
          <div className="grid grid-cols-subgrid col-span-10">...</div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-set-header-object",title:"Set Multiple Headers",description:"Set several HTTP headers at once using an object.",promptText:'Use "res.set({ ... })" in Express to set the "Content-Type", "Content-Length", and "ETag" headers in a single call.',code:`res.set({
  'Content-Type': 'text/plain',
  'Content-Length': '123',
  'ETag': '12345'
});`,category:"backend",tags:["web","node.js","api"],difficulty:"intermediate"},{id:"react-use-effect-dependency-array-primitive",title:"Primitive Dependencies",description:"Use strings or numbers in dependency arrays.",promptText:'Explain why it is safer to use a primitive value like "userId" in a "useEffect" dependency array instead of the entire "user" object.',code:`useEffect(() => {
  fetchData(userId);
}, [userId]); // Stable reference`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"beginner"},{id:"node-os-freemem-utility",title:"Get Free System Memory",description:"Check the amount of available RAM.",promptText:'Use the "os" module to get the amount of free system memory in bytes.',code:`const os = require('os');
console.log(os.freemem());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-penta",title:"Penta Nested Subgrid Rows",description:"Align rows across five levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a sixth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-20">
  <div className="grid grid-rows-subgrid row-span-20">
    <div className="grid grid-rows-subgrid row-span-20">
      <div className="grid grid-rows-subgrid row-span-20">
        <div className="grid grid-rows-subgrid row-span-20">
          <div className="grid grid-rows-subgrid row-span-10">...</div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-type-utility",title:"Set Content-Type Utility",description:"Set the Content-Type header using a file extension or MIME type.",promptText:`Use "res.type('html')" in Express to set the "Content-Type" header to "text/html".`,code:`app.get('/page', (req, res) => {
  res.type('html').send('<h1>Hello</h1>');
});`,category:"backend",tags:["web","node.js","api"],difficulty:"beginner"},{id:"react-use-effect-cleanup-timer",title:"Timer Cleanup in Effect",description:"Clear intervals to prevent background tasks.",promptText:'Implement a "useEffect" that starts a "setInterval" and clears it in the cleanup function to avoid memory leaks.',code:`useEffect(() => {
  const id = setInterval(() => {}, 1000);
  return () => clearInterval(id);
}, []);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"beginner"},{id:"node-os-network-interfaces-utility",title:"Get Network Interfaces",description:"Retrieve details about the machine's network cards.",promptText:'Use the "os" module to get an object containing information about all network interfaces on the system.',code:`const os = require('os');
console.log(os.networkInterfaces());`,category:"backend",tags:["node.js","network","utility"],difficulty:"intermediate"},{id:"tailwind-grid-cols-subgrid-nested-hexa",title:"Hexa Nested Subgrid Columns",description:"Align columns across six levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a seventh-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-24">
  <div className="grid grid-cols-subgrid col-span-24">
    <div className="grid grid-cols-subgrid col-span-24">
      <div className="grid grid-cols-subgrid col-span-24">
        <div className="grid grid-cols-subgrid col-span-24">
          <div className="grid grid-cols-subgrid col-span-24">
            <div className="grid grid-cols-subgrid col-span-12">...</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-location-header",title:"Set Location Header",description:"Set the HTTP Location header without redirecting.",promptText:`Use "res.location('/new-path')" in Express to set the "Location" header in the response.`,code:`app.get('/move', (req, res) => {
  res.location('/new-path').status(201).send();
});`,category:"backend",tags:["web","node.js","api"],difficulty:"intermediate"},{id:"react-use-effect-dependency-array-object-fix",title:"Object Dependency Fix",description:"Stabilize objects for dependency arrays.",promptText:'Use "useMemo" to stabilize an object before passing it into a "useEffect" dependency array to prevent infinite loops.',code:`const options = useMemo(() => ({ color }), [color]);
useEffect(() => {
  apply(options);
}, [options]);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"intermediate"},{id:"node-os-homedir-utility",title:"Get User Home Directory",description:"Find the path to the current user's home folder.",promptText:'Use the "os" module to get the path to the home directory of the current user.',code:`const os = require('os');
console.log(os.homedir());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-hexa",title:"Hexa Nested Subgrid Rows",description:"Align rows across six levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a seventh-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-24">
  <div className="grid grid-rows-subgrid row-span-24">
    <div className="grid grid-rows-subgrid row-span-24">
      <div className="grid grid-rows-subgrid row-span-24">
        <div className="grid grid-rows-subgrid row-span-24">
          <div className="grid grid-rows-subgrid row-span-24">
            <div className="grid grid-rows-subgrid row-span-12">...</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"server-sent-events-sse-6",title:"Server-Sent Events (SSE)",description:"Unidirectional real-time updates from server to client.",promptText:"Implement a Server-Sent Events (SSE) endpoint in Express that streams real-time notifications to the client over a single HTTP connection.",code:`app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: new Date() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(interval));
});`,category:"backend",tags:["real-time","api","sse"],difficulty:"intermediate"},{id:"react-use-reducer-complex-form",title:"Complex Form with useReducer",description:"Manage multiple form fields with a centralized state.",promptText:'Use "useReducer" to manage a multi-step registration form with fields for personal info, account settings, and preferences.',code:`const [state, dispatch] = useReducer(formReducer, initialState);
const handleChange = (e) => {
  dispatch({ type: 'UPDATE_FIELD', field: e.target.name, value: e.target.value });
};`,category:"ui-ux",tags:["react","hooks","forms"],difficulty:"intermediate"},{id:"node-fs-watch-directory-utility",title:"Watch Directory for Changes",description:"Monitor a folder for new, renamed, or deleted files.",promptText:'Use "fs.watch" to monitor a "uploads" directory and log the event type and filename whenever a change occurs.',code:"const fs = require('fs');\nfs.watch('./uploads', (eventType, filename) => {\n  console.log(`Event: ${eventType}, File: ${filename}`);\n});",category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"tailwind-grid-cols-subgrid-nested-sept",title:"Sept Nested Subgrid Columns",description:"Align columns across seven levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on an eighth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-24">
  <div className="grid grid-cols-subgrid col-span-24">
    <div className="grid grid-cols-subgrid col-span-24">
      <div className="grid grid-cols-subgrid col-span-24">
        <div className="grid grid-cols-subgrid col-span-24">
          <div className="grid grid-cols-subgrid col-span-24">
            <div className="grid grid-cols-subgrid col-span-24">
              <div className="grid grid-cols-subgrid col-span-12">...</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-cors-options-origin",title:"CORS with Specific Origin",description:"Restrict API access to a single trusted domain.",promptText:'Configure the "cors" middleware in Express to only allow requests from "https://trusted-app.com".',code:`const cors = require('cors');
app.use(cors({ origin: 'https://trusted-app.com' }));`,category:"backend",tags:["security","middleware","node.js"],difficulty:"beginner"},{id:"framer-motion-variants-orchestration",title:"Variant Orchestration",description:"Coordinate animations across parent and child elements.",promptText:'Use "when", "delayChildren", and "staggerChildren" in Framer Motion variants to create a complex entry animation for a dashboard.',code:`const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"advanced"},{id:"node-crypto-create-hmac-utility",title:"Create HMAC Signature",description:"Generate a secure hash-based message authentication code.",promptText:'Use "crypto.createHmac" to sign a payload using the SHA-256 algorithm and a secret key.',code:`const crypto = require('crypto');
const hmac = crypto.createHmac('sha256', 'secret-key')
                   .update('payload data')
                   .digest('hex');`,category:"backend",tags:["security","node.js","crypto"],difficulty:"intermediate"},{id:"react-use-imperative-handle-focus",title:"Focus Control with useImperativeHandle",description:"Expose specific methods to parent components.",promptText:'Use "useImperativeHandle" in a custom input component to expose a "focusInput" method that the parent can call via a ref.',code:`useImperativeHandle(ref, () => ({
  focusInput: () => inputRef.current.focus()
}));`,category:"ui-ux",tags:["react","hooks","advanced"],difficulty:"advanced"},{id:"express-csurf-protection-middleware",title:"CSRF Protection Middleware",description:"Protect your app from Cross-Site Request Forgery attacks.",promptText:'Use the "csurf" middleware in Express to enforce CSRF tokens for all state-changing requests (POST, PUT, DELETE).',code:`const csrf = require('csurf');
app.use(csrf({ cookie: true }));
app.get('/form', (req, res) => {
  res.render('send', { csrfToken: req.csrfToken() });
});`,category:"backend",tags:["security","middleware","node.js"],difficulty:"intermediate"},{id:"tailwind-grid-rows-subgrid-nested-sept",title:"Sept Nested Subgrid Rows",description:"Align rows across seven levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on an eighth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-24">
  <div className="grid grid-rows-subgrid row-span-24">
    <div className="grid grid-rows-subgrid row-span-24">
      <div className="grid grid-rows-subgrid row-span-24">
        <div className="grid grid-rows-subgrid row-span-24">
          <div className="grid grid-rows-subgrid row-span-24">
            <div className="grid grid-rows-subgrid row-span-24">
              <div className="grid grid-rows-subgrid row-span-12">...</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"node-stream-pipeline-utility",title:"Stream Pipeline Utility",description:"Safely pipe multiple streams together with error handling.",promptText:'Use "stream.pipeline" to read a file, compress it with Gzip, and write it to a new file, ensuring all streams are closed properly on error.',code:`const { pipeline } = require('stream');
pipeline(
  fs.createReadStream('input.txt'),
  zlib.createGzip(),
  fs.createWriteStream('input.txt.gz'),
  err => { if (err) console.error('Failed', err); }
);`,category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"framer-motion-use-scroll-progress",title:"Scroll Progress Animation",description:"Animate elements based on the page scroll position.",promptText:'Use "useScroll" from Framer Motion to create a progress bar at the top of the page that fills up as the user scrolls down.',code:`const { scrollYProgress } = useScroll();
return <motion.div style={{ scaleX: scrollYProgress }} />;`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"prisma-transaction-batch-create",title:"Prisma Batch Transaction",description:"Execute multiple database operations atomically.",promptText:'Use "prisma.$transaction" to create a new user and an associated profile record in a single atomic operation.',code:`await prisma.$transaction([
  prisma.user.create({ data: { email } }),
  prisma.profile.create({ data: { bio } }),
]);`,category:"backend",tags:["database","prisma","logic"],difficulty:"intermediate"},{id:"css-mask-image-fade",title:"Image Mask Fade",description:"Create a gradient fade effect on an image.",promptText:'Use the "mask-image" CSS property with a linear gradient to create a smooth fade-to-transparent effect on the bottom of an image.',code:`.faded-img {
  mask-image: linear-gradient(to bottom, black 50%, transparent 100%);
}`,category:"ui-ux",tags:["css","ui","graphics"],difficulty:"intermediate"},{id:"express-cookie-session-middleware",title:"Cookie Session Middleware",description:"Store session data directly in a client-side cookie.",promptText:'Use the "cookie-session" middleware in Express to manage user sessions without needing a server-side store.',code:`const cookieSession = require('cookie-session');
app.use(cookieSession({
  name: 'session',
  keys: ['key1', 'key2']
}));`,category:"backend",tags:["web","middleware","auth"],difficulty:"intermediate"},{id:"react-use-debug-value-custom-hook",title:"Debug Value in Custom Hook",description:"Label custom hooks in React DevTools.",promptText:'Use "useDebugValue" in a custom hook (like "useOnlineStatus") to display a helpful label in the React DevTools inspector.',code:`function useOnlineStatus() {
  const isOnline = useSyncExternalStore(...);
  useDebugValue(isOnline ? 'Online' : 'Offline');
  return isOnline;
}`,category:"ui-ux",tags:["react","hooks","debugging"],difficulty:"beginner"},{id:"node-readline-interface-basic",title:"Readline Interface Basic",description:"Create a simple CLI prompt to get user input.",promptText:'Use the "readline" module to create an interface that asks the user for their name and logs a greeting.',code:`const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question('Name? ', name => {
  console.log(\`Hi \${name}\`);
  rl.close();
});`,category:"backend",tags:["node.js","system","cli"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-nested-octo",title:"Octo Nested Subgrid Columns",description:"Align columns across eight levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a ninth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-32">
  <div className="grid grid-cols-subgrid col-span-32">
    <div className="grid grid-cols-subgrid col-span-32">
      <div className="grid grid-cols-subgrid col-span-32">
        <div className="grid grid-cols-subgrid col-span-32">
          <div className="grid grid-cols-subgrid col-span-32">
            <div className="grid grid-cols-subgrid col-span-32">
              <div className="grid grid-cols-subgrid col-span-32">
                <div className="grid grid-cols-subgrid col-span-16">...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-format-multi",title:"Multi-Format Response",description:'Respond with different formats based on the "Accept" header.',promptText:'Use "res.format()" in Express to respond with HTML, JSON, or plain text depending on what the client requests.',code:`res.format({
  'text/plain': () => res.send('hi'),
  'text/html': () => res.send('<h1>hi</h1>'),
  'application/json': () => res.json({ message: 'hi' })
});`,category:"backend",tags:["web","node.js","api"],difficulty:"intermediate"},{id:"framer-motion-use-transform-scroll",title:"Scroll-Based Transform",description:"Map scroll position to a CSS property value.",promptText:`Use "useTransform" in Framer Motion to map the "scrollYProgress" (0 to 1) to an element's opacity (0 to 1).`,code:`const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
return <motion.div style={{ opacity }} />;`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"node-process-env-defaults",title:"Environment Variable Defaults",description:"Provide fallback values for missing config.",promptText:'Use the logical OR operator "||" to provide a default value of 3000 for the "PORT" environment variable.',code:"const PORT = process.env.PORT || 3000;",category:"backend",tags:["node.js","config","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-octo",title:"Octo Nested Subgrid Rows",description:"Align rows across eight levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a ninth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-32">
  <div className="grid grid-rows-subgrid row-span-32">
    <div className="grid grid-rows-subgrid row-span-32">
      <div className="grid grid-rows-subgrid row-span-32">
        <div className="grid grid-rows-subgrid row-span-32">
          <div className="grid grid-rows-subgrid row-span-32">
            <div className="grid grid-rows-subgrid row-span-32">
              <div className="grid grid-rows-subgrid row-span-32">
                <div className="grid grid-rows-subgrid row-span-16">...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-app-set-view-engine",title:"Set View Engine",description:"Configure a template engine for rendering HTML.",promptText:`Use "app.set('view engine', 'ejs')" in Express to configure EJS as the default template engine for the application.`,code:"app.set('view engine', 'ejs');",category:"backend",tags:["web","node.js","config"],difficulty:"beginner"},{id:"react-use-effect-cleanup-abort-controller",title:"Abort Fetch in Cleanup",description:"Cancel pending network requests on unmount.",promptText:'Use "AbortController" inside a "useEffect" to cancel a "fetch" request if the component unmounts before the request completes.',code:`useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal });
  return () => controller.abort();
}, [url]);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"intermediate"},{id:"node-crypto-scrypt-hashing",title:"Scrypt Password Hashing",description:"Securely hash passwords using the scrypt algorithm.",promptText:'Use "crypto.scrypt" to generate a 64-byte key from a password and a salt.',code:`const crypto = require('crypto');
crypto.scrypt('password', 'salt', 64, (err, derivedKey) => {
  console.log(derivedKey.toString('hex'));
});`,category:"backend",tags:["security","node.js","crypto"],difficulty:"advanced"},{id:"tailwind-grid-cols-subgrid-nested-nona",title:"Nona Nested Subgrid Columns",description:"Align columns across nine levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a tenth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-40">
  <div className="grid grid-cols-subgrid col-span-40">
    <div className="grid grid-cols-subgrid col-span-40">
      <div className="grid grid-cols-subgrid col-span-40">
        <div className="grid grid-cols-subgrid col-span-40">
          <div className="grid grid-cols-subgrid col-span-40">
            <div className="grid grid-cols-subgrid col-span-40">
              <div className="grid grid-cols-subgrid col-span-40">
                <div className="grid grid-cols-subgrid col-span-40">
                  <div className="grid grid-cols-subgrid col-span-20">...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-send-status-only",title:"Send Status Only",description:"Respond with an HTTP status code and its default message.",promptText:'Use "res.sendStatus(404)" in Express to send a "404 Not Found" response to the client.',code:`app.get('/not-found', (req, res) => {
  res.sendStatus(404);
});`,category:"backend",tags:["web","node.js","api"],difficulty:"beginner"},{id:"react-use-effect-dependency-array-function-fix",title:"Function Dependency Fix",description:"Stabilize functions for dependency arrays.",promptText:'Use "useCallback" to stabilize a function before passing it into a "useEffect" dependency array to prevent infinite loops.',code:`const handler = useCallback(() => {}, []);
useEffect(() => {
  handler();
}, [handler]);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"intermediate"},{id:"node-os-arch-utility",title:"Get CPU Architecture",description:"Determine if the system is x64, arm64, etc.",promptText:'Use the "os" module to get the CPU architecture of the machine.',code:`const os = require('os');
console.log(os.arch());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-nona",title:"Nona Nested Subgrid Rows",description:"Align rows across nine levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a tenth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-40">
  <div className="grid grid-rows-subgrid row-span-40">
    <div className="grid grid-rows-subgrid row-span-40">
      <div className="grid grid-rows-subgrid row-span-40">
        <div className="grid grid-rows-subgrid row-span-40">
          <div className="grid grid-rows-subgrid row-span-40">
            <div className="grid grid-rows-subgrid row-span-40">
              <div className="grid grid-rows-subgrid row-span-40">
                <div className="grid grid-rows-subgrid row-span-40">
                  <div className="grid grid-rows-subgrid row-span-20">...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-app-param-middleware",title:"App Param Middleware",description:"Run logic whenever a specific parameter is present in any route.",promptText:`Use "app.param('userId', ...)" to automatically fetch a user from the database whenever a ":userId" parameter is used in any route in the application.`,code:`app.param('userId', (req, res, next, id) => {
  req.user = fetchUser(id);
  next();
});`,category:"backend",tags:["web","node.js","routing"],difficulty:"intermediate"},{id:"react-use-effect-cleanup-websocket",title:"WebSocket Cleanup in Effect",description:"Close socket connections on unmount.",promptText:'Implement a "useEffect" that opens a WebSocket connection and closes it in the cleanup function to avoid leaking connections.',code:`useEffect(() => {
  const socket = new WebSocket(url);
  return () => socket.close();
}, [url]);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"intermediate"},{id:"node-os-platform-utility",title:"Get OS Platform",description:"Determine if the system is linux, darwin, or win32.",promptText:'Use the "os" module to get the operating system platform of the machine.',code:`const os = require('os');
console.log(os.platform());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-nested-deca",title:"Deca Nested Subgrid Columns",description:"Align columns across ten levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on an eleventh-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-48">
  <div className="grid grid-cols-subgrid col-span-48">
    <div className="grid grid-cols-subgrid col-span-48">
      <div className="grid grid-cols-subgrid col-span-48">
        <div className="grid grid-cols-subgrid col-span-48">
          <div className="grid grid-cols-subgrid col-span-48">
            <div className="grid grid-cols-subgrid col-span-48">
              <div className="grid grid-cols-subgrid col-span-48">
                <div className="grid grid-cols-subgrid col-span-48">
                  <div className="grid grid-cols-subgrid col-span-48">
                    <div className="grid grid-cols-subgrid col-span-24">...</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-headers-sent-check",title:"Check Headers Sent",description:"Verify if headers have already been sent to the client.",promptText:'Use "res.headersSent" in Express to avoid attempting to set headers or send a response after the response has already been finished.',code:`if (!res.headersSent) {
  res.status(200).send('OK');
}`,category:"backend",tags:["web","node.js","api"],difficulty:"intermediate"},{id:"react-use-effect-dependency-array-ref-fix",title:"Ref Dependency Fix",description:"Understand why refs don't trigger effects.",promptText:'Explain why including "ref.current" in a "useEffect" dependency array does not work as expected and how to handle it correctly.',code:`useEffect(() => {
  console.log(ref.current);
}, [ref.current]); // Won't trigger on mutation`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"intermediate"},{id:"node-os-cpus-utility",title:"Get CPU Info",description:"Retrieve details about each CPU core.",promptText:'Use the "os" module to get an array of objects containing information about each CPU/core installed.',code:`const os = require('os');
console.log(os.cpus());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-deca",title:"Deca Nested Subgrid Rows",description:"Align rows across ten levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on an eleventh-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-48">
  <div className="grid grid-rows-subgrid row-span-48">
    <div className="grid grid-rows-subgrid row-span-48">
      <div className="grid grid-rows-subgrid row-span-48">
        <div className="grid grid-rows-subgrid row-span-48">
          <div className="grid grid-rows-subgrid row-span-48">
            <div className="grid grid-rows-subgrid row-span-48">
              <div className="grid grid-rows-subgrid row-span-48">
                <div className="grid grid-rows-subgrid row-span-48">
                  <div className="grid grid-rows-subgrid row-span-48">
                    <div className="grid grid-rows-subgrid row-span-24">...</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-vary-header-multi",title:"Set Multiple Vary Headers",description:"Control caching based on multiple request headers.",promptText:'Use "res.vary()" in Express to add both "Accept-Encoding" and "User-Agent" to the "Vary" response header.',code:"res.vary('Accept-Encoding').vary('User-Agent');",category:"backend",tags:["web","node.js","performance"],difficulty:"intermediate"},{id:"react-use-effect-cleanup-event-emitter",title:"Event Emitter Cleanup",description:"Remove listeners from custom emitters on unmount.",promptText:'Implement a "useEffect" that subscribes to a custom event emitter and removes the listener in the cleanup function.',code:`useEffect(() => {
  emitter.on('change', handler);
  return () => emitter.off('change', handler);
}, []);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"beginner"},{id:"node-os-type-utility",title:"Get OS Type",description:"Determine the operating system name (e.g., Linux, Windows_NT).",promptText:'Use the "os" module to get the operating system name of the machine.',code:`const os = require('os');
console.log(os.type());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-nested-hendeca",title:"Hendeca Nested Subgrid Columns",description:"Align columns across eleven levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a twelfth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-64">
  <div className="grid grid-cols-subgrid col-span-64">
    <div className="grid grid-cols-subgrid col-span-64">
      <div className="grid grid-cols-subgrid col-span-64">
        <div className="grid grid-cols-subgrid col-span-64">
          <div className="grid grid-cols-subgrid col-span-64">
            <div className="grid grid-cols-subgrid col-span-64">
              <div className="grid grid-cols-subgrid col-span-64">
                <div className="grid grid-cols-subgrid col-span-64">
                  <div className="grid grid-cols-subgrid col-span-64">
                    <div className="grid grid-cols-subgrid col-span-64">
                      <div className="grid grid-cols-subgrid col-span-32">...</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-set-header-raw",title:"Set Raw Header",description:"Set an HTTP header value directly without validation.",promptText:`Use "res.setHeader('X-Custom', 'Value')" in Express to set a custom response header.`,code:"res.setHeader('X-Powered-By', 'Magic');",category:"backend",tags:["web","node.js","api"],difficulty:"beginner"},{id:"react-use-effect-cleanup-intersection-observer",title:"Intersection Observer Cleanup",description:"Disconnect observers to prevent memory leaks.",promptText:'Implement a "useEffect" that creates an "IntersectionObserver" and calls "disconnect()" in the cleanup function.',code:`useEffect(() => {
  const observer = new IntersectionObserver(callback);
  observer.observe(ref.current);
  return () => observer.disconnect();
}, []);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"intermediate"},{id:"node-os-release-utility",title:"Get OS Release",description:"Check the operating system version string.",promptText:'Use the "os" module to get the operating system release version of the machine.',code:`const os = require('os');
console.log(os.release());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-hendeca",title:"Hendeca Nested Subgrid Rows",description:"Align rows across eleven levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a twelfth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-64">
  <div className="grid grid-rows-subgrid row-span-64">
    <div className="grid grid-rows-subgrid row-span-64">
      <div className="grid grid-rows-subgrid row-span-64">
        <div className="grid grid-rows-subgrid row-span-64">
          <div className="grid grid-rows-subgrid row-span-64">
            <div className="grid grid-rows-subgrid row-span-64">
              <div className="grid grid-rows-subgrid row-span-64">
                <div className="grid grid-rows-subgrid row-span-64">
                  <div className="grid grid-rows-subgrid row-span-64">
                    <div className="grid grid-rows-subgrid row-span-64">
                      <div className="grid grid-rows-subgrid row-span-32">...</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"server-sent-events-sse-7",title:"Server-Sent Events (SSE)",description:"Unidirectional real-time updates from server to client.",promptText:"Implement a Server-Sent Events (SSE) endpoint in Express that streams real-time notifications to the client over a single HTTP connection.",code:`app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: new Date() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(interval));
});`,category:"backend",tags:["real-time","api","sse"],difficulty:"intermediate"},{id:"react-use-reducer-undo-redo",title:"Undo/Redo with useReducer",description:"Implement a state history for complex actions.",promptText:'Use "useReducer" to implement an undo/redo system for a simple drawing or text editing application.',code:`const [state, dispatch] = useReducer(undoRedoReducer, initialState);
const undo = () => dispatch({ type: 'UNDO' });
const redo = () => dispatch({ type: 'REDO' });`,category:"ui-ux",tags:["react","hooks","advanced"],difficulty:"advanced"},{id:"node-fs-symlink-utility",title:"Create Symbolic Link",description:"Link a file or directory to another location.",promptText:'Use "fs.symlink" to create a symbolic link from a source file to a target path.',code:`const fs = require('fs');
fs.symlink('source.txt', 'link.txt', err => {
  if (err) throw err;
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"intermediate"},{id:"tailwind-grid-cols-subgrid-nested-dodeca",title:"Dodeca Nested Subgrid Columns",description:"Align columns across twelve levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a thirteenth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-64">
  <div className="grid grid-cols-subgrid col-span-64">
    <div className="grid grid-cols-subgrid col-span-64">
      <div className="grid grid-cols-subgrid col-span-64">
        <div className="grid grid-cols-subgrid col-span-64">
          <div className="grid grid-cols-subgrid col-span-64">
            <div className="grid grid-cols-subgrid col-span-64">
              <div className="grid grid-cols-subgrid col-span-64">
                <div className="grid grid-cols-subgrid col-span-64">
                  <div className="grid grid-cols-subgrid col-span-64">
                    <div className="grid grid-cols-subgrid col-span-64">
                      <div className="grid grid-cols-subgrid col-span-64">
                        <div className="grid grid-cols-subgrid col-span-32">...</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-cors-options-methods",title:"CORS Allowed Methods",description:"Restrict which HTTP methods are allowed for cross-origin requests.",promptText:'Configure the "cors" middleware in Express to only allow "GET" and "POST" requests.',code:`const cors = require('cors');
app.use(cors({ methods: ['GET', 'POST'] }));`,category:"backend",tags:["security","middleware","node.js"],difficulty:"beginner"},{id:"framer-motion-layout-group",title:"Layout Grouping",description:"Coordinate layout animations across multiple components.",promptText:'Use "LayoutGroup" in Framer Motion to ensure that layout animations (like expanding cards) are synchronized across different parts of the component tree.',code:`<LayoutGroup>
  <Card id="1" />
  <Card id="2" />
</LayoutGroup>`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"intermediate"},{id:"node-crypto-create-cipheriv-utility",title:"AES Encryption with IV",description:"Securely encrypt data using AES-256-CBC with an initialization vector.",promptText:'Use "crypto.createCipheriv" to encrypt a string using a 32-byte key and a 16-byte IV.',code:`const crypto = require('crypto');
const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
let encrypted = cipher.update('data', 'utf8', 'hex');
encrypted += cipher.final('hex');`,category:"backend",tags:["security","node.js","crypto"],difficulty:"advanced"},{id:"react-use-sync-external-store-history",title:"Browser History with useSyncExternalStore",description:"Subscribe to URL changes without a router library.",promptText:'Use "useSyncExternalStore" to subscribe to the "popstate" event and update the component whenever the browser back/forward buttons are clicked.',code:`const path = useSyncExternalStore(
  subscribe,
  () => window.location.pathname
);`,category:"ui-ux",tags:["react","hooks","advanced"],difficulty:"advanced"},{id:"express-express-validator-basic",title:"Basic Input Validation",description:"Validate and sanitize request bodies using express-validator.",promptText:`Use "body('email').isEmail()" and "body('password').isLength({ min: 5 })" in an Express route to validate user registration data.`,code:`const { body, validationResult } = require('express-validator');
app.post('/user', body('email').isEmail(), (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json(errors);
});`,category:"backend",tags:["web","middleware","node.js"],difficulty:"intermediate"},{id:"tailwind-grid-rows-subgrid-nested-dodeca",title:"Dodeca Nested Subgrid Rows",description:"Align rows across twelve levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a thirteenth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-64">
  <div className="grid grid-rows-subgrid row-span-64">
    <div className="grid grid-rows-subgrid row-span-64">
      <div className="grid grid-rows-subgrid row-span-64">
        <div className="grid grid-rows-subgrid row-span-64">
          <div className="grid grid-rows-subgrid row-span-64">
            <div className="grid grid-rows-subgrid row-span-64">
              <div className="grid grid-rows-subgrid row-span-64">
                <div className="grid grid-rows-subgrid row-span-64">
                  <div className="grid grid-rows-subgrid row-span-64">
                    <div className="grid grid-rows-subgrid row-span-64">
                      <div className="grid grid-rows-subgrid row-span-64">
                        <div className="grid grid-rows-subgrid row-span-32">...</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"node-stream-transform-utility",title:"Custom Transform Stream",description:"Modify data as it flows through a stream.",promptText:'Implement a custom "Transform" stream that converts all incoming text to uppercase.',code:`const { Transform } = require('stream');
const upper = new Transform({
  transform(chunk, enc, cb) {
    this.push(chunk.toString().toUpperCase());
    cb();
  }
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"advanced"},{id:"framer-motion-use-velocity-scroll",title:"Scroll Velocity Animation",description:"Animate elements based on how fast the user is scrolling.",promptText:'Use "useVelocity" and "useSpring" in Framer Motion to create a skew effect on images that increases as the user scrolls faster.',code:`const { scrollY } = useScroll();
const scrollVelocity = useVelocity(scrollY);
const skew = useSpring(useTransform(scrollVelocity, [-1000, 1000], [-10, 10]));`,category:"ui-ux",tags:["animation","framer-motion","ux"],difficulty:"advanced"},{id:"prisma-raw-query-utility",title:"Prisma Raw SQL Query",description:"Execute a raw SQL command when the ORM is insufficient.",promptText:`Use "prisma.$queryRaw" to execute a complex SQL JOIN that isn't easily representable in the Prisma schema.`,code:"const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${id}`;",category:"backend",tags:["database","prisma","logic"],difficulty:"advanced"},{id:"css-backdrop-filter-saturate",title:"Backdrop Saturation",description:"Increase the color intensity of the background behind an element.",promptText:'Use the "backdrop-filter: saturate(200%)" CSS property on a navigation bar to make the background colors pop through.',code:`.nav-glass {
  backdrop-filter: saturate(200%) blur(10px);
  background: rgba(255, 255, 255, 0.5);
}`,category:"ui-ux",tags:["css","ui","glassmorphism"],difficulty:"beginner"},{id:"express-method-override-middleware",title:"Method Override Middleware",description:"Support PUT and DELETE requests from HTML forms.",promptText:'Use the "method-override" middleware in Express to allow clients to use HTTP verbs like "PUT" or "DELETE" via a "_method" query parameter.',code:`const methodOverride = require('method-override');
app.use(methodOverride('_method'));`,category:"backend",tags:["web","middleware","node.js"],difficulty:"intermediate"},{id:"react-use-deferred-value-list",title:"List with useDeferredValue",description:"Keep the UI responsive while rendering large lists.",promptText:'Use "useDeferredValue" to defer the rendering of a complex data grid while the user is interacting with filters.',code:`const deferredData = useDeferredValue(data);
return <DataGrid data={deferredData} />;`,category:"ui-ux",tags:["react","performance","hooks"],difficulty:"intermediate"},{id:"node-readline-promises-utility",title:"Readline with Promises",description:"Use async/await to get user input from the CLI.",promptText:'Use the "readline/promises" module to ask the user a series of questions and wait for their answers using "await".',code:`const readline = require('readline/promises');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const name = await rl.question('Name? ');
rl.close();`,category:"backend",tags:["node.js","system","cli"],difficulty:"intermediate"},{id:"tailwind-grid-cols-subgrid-nested-trideca",title:"Trideca Nested Subgrid Columns",description:"Align columns across thirteen levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a fourteenth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-64">
  <div className="grid grid-cols-subgrid col-span-64">
    <div className="grid grid-cols-subgrid col-span-64">
      <div className="grid grid-cols-subgrid col-span-64">
        <div className="grid grid-cols-subgrid col-span-64">
          <div className="grid grid-cols-subgrid col-span-64">
            <div className="grid grid-cols-subgrid col-span-64">
              <div className="grid grid-cols-subgrid col-span-64">
                <div className="grid grid-cols-subgrid col-span-64">
                  <div className="grid grid-cols-subgrid col-span-64">
                    <div className="grid grid-cols-subgrid col-span-64">
                      <div className="grid grid-cols-subgrid col-span-64">
                        <div className="grid grid-cols-subgrid col-span-64">
                          <div className="grid grid-cols-subgrid col-span-32">...</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-attachment-custom",title:"Custom Attachment Filename",description:"Set a dynamic filename for file downloads.",promptText:'Use "res.attachment()" in Express to set a filename that includes the current date (e.g., "report-2023-10-27.pdf").',code:"const filename = `report-${new Date().toISOString().split('T')[0]}.pdf`;\nres.attachment(filename).sendFile(path);",category:"backend",tags:["web","node.js","utility"],difficulty:"intermediate"},{id:"framer-motion-use-reduced-motion",title:"Respect Reduced Motion",description:"Disable animations for users with accessibility preferences.",promptText:'Use "useReducedMotion" in Framer Motion to conditionally disable or simplify animations for users who have requested reduced motion in their OS settings.',code:`const shouldReduceMotion = useReducedMotion();
const animate = shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 };`,category:"ui-ux",tags:["animation","framer-motion","accessibility"],difficulty:"intermediate"},{id:"node-process-next-tick-utility",title:"Process Next Tick",description:"Schedule a callback to run immediately after the current operation.",promptText:'Use "process.nextTick" to ensure a callback is executed before any other I/O events or timers in the event loop.',code:`process.nextTick(() => {
  console.log('Next tick');
});`,category:"backend",tags:["node.js","system","utility"],difficulty:"advanced"},{id:"tailwind-grid-rows-subgrid-nested-trideca",title:"Trideca Nested Subgrid Rows",description:"Align rows across thirteen levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a fourteenth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-64">
  <div className="grid grid-rows-subgrid row-span-64">
    <div className="grid grid-rows-subgrid row-span-64">
      <div className="grid grid-rows-subgrid row-span-64">
        <div className="grid grid-rows-subgrid row-span-64">
          <div className="grid grid-rows-subgrid row-span-64">
            <div className="grid grid-rows-subgrid row-span-64">
              <div className="grid grid-rows-subgrid row-span-64">
                <div className="grid grid-rows-subgrid row-span-64">
                  <div className="grid grid-rows-subgrid row-span-64">
                    <div className="grid grid-rows-subgrid row-span-64">
                      <div className="grid grid-rows-subgrid row-span-64">
                        <div className="grid grid-rows-subgrid row-span-64">
                          <div className="grid grid-rows-subgrid row-span-32">...</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-app-set-json-spaces",title:"Prettify JSON Response",description:"Format JSON output with indentation for easier debugging.",promptText:`Use "app.set('json spaces', 2)" in Express to automatically indent all JSON responses with 2 spaces.`,code:"app.set('json spaces', 2);",category:"backend",tags:["web","node.js","debugging"],difficulty:"beginner"},{id:"react-use-layout-effect-tooltip-position",title:"Tooltip Position with LayoutEffect",description:"Measure elements before the browser paints.",promptText:`Use "useLayoutEffect" to calculate the position of a tooltip based on its trigger element's coordinates to avoid visual flickering.`,code:`useLayoutEffect(() => {
  const rect = triggerRef.current.getBoundingClientRect();
  setPosition({ top: rect.bottom, left: rect.left });
}, []);`,category:"ui-ux",tags:["react","hooks","ui"],difficulty:"advanced"},{id:"node-crypto-create-decipheriv-utility",title:"AES Decryption with IV",description:"Securely decrypt data using AES-256-CBC.",promptText:'Use "crypto.createDecipheriv" to decrypt a hex-encoded string back into its original UTF-8 text.',code:`const crypto = require('crypto');
const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
let decrypted = decipher.update(encrypted, 'hex', 'utf8');
decrypted += decipher.final('utf8');`,category:"backend",tags:["security","node.js","crypto"],difficulty:"advanced"},{id:"tailwind-grid-cols-subgrid-nested-tetradeca",title:"Tetradeca Nested Subgrid Columns",description:"Align columns across fourteen levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a fifteenth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-64">
  <div className="grid grid-cols-subgrid col-span-64">
    <div className="grid grid-cols-subgrid col-span-64">
      <div className="grid grid-cols-subgrid col-span-64">
        <div className="grid grid-cols-subgrid col-span-64">
          <div className="grid grid-cols-subgrid col-span-64">
            <div className="grid grid-cols-subgrid col-span-64">
              <div className="grid grid-cols-subgrid col-span-64">
                <div className="grid grid-cols-subgrid col-span-64">
                  <div className="grid grid-cols-subgrid col-span-64">
                    <div className="grid grid-cols-subgrid col-span-64">
                      <div className="grid grid-cols-subgrid col-span-64">
                        <div className="grid grid-cols-subgrid col-span-64">
                          <div className="grid grid-cols-subgrid col-span-64">
                            <div className="grid grid-cols-subgrid col-span-32">...</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-send-file-options",title:"Send File with Options",description:"Configure how files are served (e.g., headers, root path).",promptText:'Use "res.sendFile()" in Express with an options object to set custom headers and specify the root directory for the file.',code:`res.sendFile('index.html', {
  root: path.join(__dirname, 'public'),
  headers: { 'X-Timestamp': Date.now() }
});`,category:"backend",tags:["web","node.js","utility"],difficulty:"intermediate"},{id:"react-use-effect-cleanup-resize-observer",title:"Resize Observer Cleanup",description:"Stop monitoring element size on unmount.",promptText:`Implement a "useEffect" that creates a "ResizeObserver" to track a container's width and calls "disconnect()" in the cleanup function.`,code:`useEffect(() => {
  const observer = new ResizeObserver(entries => {
    setWidth(entries[0].contentRect.width);
  });
  observer.observe(ref.current);
  return () => observer.disconnect();
}, []);`,category:"ui-ux",tags:["react","hooks","ui"],difficulty:"intermediate"},{id:"node-os-hostname-utility",title:"Get System Hostname",description:"Find the computer's network name.",promptText:'Use the "os" module to get the hostname of the machine.',code:`const os = require('os');
console.log(os.hostname());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-tetradeca",title:"Tetradeca Nested Subgrid Rows",description:"Align rows across fourteen levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a fifteenth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-64">
  <div className="grid grid-rows-subgrid row-span-64">
    <div className="grid grid-rows-subgrid row-span-64">
      <div className="grid grid-rows-subgrid row-span-64">
        <div className="grid grid-rows-subgrid row-span-64">
          <div className="grid grid-rows-subgrid row-span-64">
            <div className="grid grid-rows-subgrid row-span-64">
              <div className="grid grid-rows-subgrid row-span-64">
                <div className="grid grid-rows-subgrid row-span-64">
                  <div className="grid grid-rows-subgrid row-span-64">
                    <div className="grid grid-rows-subgrid row-span-64">
                      <div className="grid grid-rows-subgrid row-span-64">
                        <div className="grid grid-rows-subgrid row-span-64">
                          <div className="grid grid-rows-subgrid row-span-64">
                            <div className="grid grid-rows-subgrid row-span-32">...</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-app-set-etag-false",title:"Disable ETag Generation",description:"Turn off automatic ETag headers for all responses.",promptText:`Use "app.set('etag', false)" in Express to disable the generation of ETag headers, which can be useful for certain caching strategies.`,code:"app.set('etag', false);",category:"backend",tags:["web","node.js","performance"],difficulty:"intermediate"},{id:"react-use-effect-dependency-array-ref-current-fix",title:"Ref Current Dependency Fix",description:"Handle ref mutations in effects correctly.",promptText:'Explain why you should not use "ref.current" in a "useEffect" dependency array and how to use a callback ref instead to trigger updates.',code:`const [node, setNode] = useState(null);
const ref = useCallback(n => setNode(n), []);
useEffect(() => { if (node) ... }, [node]);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"advanced"},{id:"node-os-tmpdir-utility",title:"Get Temp Directory",description:"Find the path to the system's temporary folder.",promptText:'Use the "os" module to get the path to the default directory for temporary files.',code:`const os = require('os');
console.log(os.tmpdir());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-nested-pentadeca",title:"Pentadeca Nested Subgrid Columns",description:"Align columns across fifteen levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a sixteenth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-64">
  <div className="grid grid-cols-subgrid col-span-64">
    <div className="grid grid-cols-subgrid col-span-64">
      <div className="grid grid-cols-subgrid col-span-64">
        <div className="grid grid-cols-subgrid col-span-64">
          <div className="grid grid-cols-subgrid col-span-64">
            <div className="grid grid-cols-subgrid col-span-64">
              <div className="grid grid-cols-subgrid col-span-64">
                <div className="grid grid-cols-subgrid col-span-64">
                  <div className="grid grid-cols-subgrid col-span-64">
                    <div className="grid grid-cols-subgrid col-span-64">
                      <div className="grid grid-cols-subgrid col-span-64">
                        <div className="grid grid-cols-subgrid col-span-64">
                          <div className="grid grid-cols-subgrid col-span-64">
                            <div className="grid grid-cols-subgrid col-span-64">
                              <div className="grid grid-cols-subgrid col-span-64">
                                <div className="grid grid-cols-subgrid col-span-32">...</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-set-header-multi-values",title:"Set Multi-Value Header",description:"Set an HTTP header with multiple values (e.g., Set-Cookie).",promptText:'Use "res.setHeader()" in Express to set the "Set-Cookie" header with an array of two different cookie strings.',code:"res.setHeader('Set-Cookie', ['type=ninja', 'language=javascript']);",category:"backend",tags:["web","node.js","api"],difficulty:"intermediate"},{id:"react-use-effect-cleanup-mutation-observer",title:"Mutation Observer Cleanup",description:"Disconnect observers to prevent memory leaks.",promptText:'Implement a "useEffect" that creates a "MutationObserver" to track DOM changes and calls "disconnect()" in the cleanup function.',code:`useEffect(() => {
  const observer = new MutationObserver(callback);
  observer.observe(target, { attributes: true });
  return () => observer.disconnect();
}, []);`,category:"ui-ux",tags:["react","hooks","ui"],difficulty:"intermediate"},{id:"node-os-endianness-utility",title:"Get CPU Endianness",description:"Check if the CPU is Little Endian or Big Endian.",promptText:'Use the "os" module to get the endianness (BE or LE) of the CPU.',code:`const os = require('os');
console.log(os.endianness());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-pentadeca",title:"Pentadeca Nested Subgrid Rows",description:"Align rows across fifteen levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a sixteenth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-64">
  <div className="grid grid-rows-subgrid row-span-64">
    <div className="grid grid-rows-subgrid row-span-64">
      <div className="grid grid-rows-subgrid row-span-64">
        <div className="grid grid-rows-subgrid row-span-64">
          <div className="grid grid-rows-subgrid row-span-64">
            <div className="grid grid-rows-subgrid row-span-64">
              <div className="grid grid-rows-subgrid row-span-64">
                <div className="grid grid-rows-subgrid row-span-64">
                  <div className="grid grid-rows-subgrid row-span-64">
                    <div className="grid grid-rows-subgrid row-span-64">
                      <div className="grid grid-rows-subgrid row-span-64">
                        <div className="grid grid-rows-subgrid row-span-64">
                          <div className="grid grid-rows-subgrid row-span-64">
                            <div className="grid grid-rows-subgrid row-span-64">
                              <div className="grid grid-rows-subgrid row-span-64">
                                <div className="grid grid-rows-subgrid row-span-32">...</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-get-header-all",title:"Get All Response Headers",description:"Retrieve an object containing all headers set for the response.",promptText:'Use "res.getHeaders()" in Express to get a copy of the current outgoing headers object.',code:"const headers = res.getHeaders();",category:"backend",tags:["web","node.js","api"],difficulty:"intermediate"},{id:"react-use-effect-cleanup-custom-event",title:"Custom Event Cleanup",description:"Remove listeners for custom DOM events.",promptText:'Implement a "useEffect" that adds a listener for a custom "app-update" event and removes it in the cleanup function.',code:`useEffect(() => {
  window.addEventListener('app-update', handleUpdate);
  return () => window.removeEventListener('app-update', handleUpdate);
}, []);`,category:"ui-ux",tags:["react","hooks","best-practices"],difficulty:"beginner"},{id:"node-os-user-info-utility",title:"Get Current User Info",description:"Find the username, shell, and home directory of the current user.",promptText:'Use the "os" module to get an object containing information about the currently effective user.',code:`const os = require('os');
console.log(os.userInfo());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-cols-subgrid-nested-hexadeca",title:"Hexadeca Nested Subgrid Columns",description:"Align columns across sixteen levels of grid nesting.",promptText:'Use Tailwind "grid-cols-subgrid" on a seventeenth-level nested element to maintain alignment with the root grid.',code:`<div className="grid grid-cols-64">
  <div className="grid grid-cols-subgrid col-span-64">
    <div className="grid grid-cols-subgrid col-span-64">
      <div className="grid grid-cols-subgrid col-span-64">
        <div className="grid grid-cols-subgrid col-span-64">
          <div className="grid grid-cols-subgrid col-span-64">
            <div className="grid grid-cols-subgrid col-span-64">
              <div className="grid grid-cols-subgrid col-span-64">
                <div className="grid grid-cols-subgrid col-span-64">
                  <div className="grid grid-cols-subgrid col-span-64">
                    <div className="grid grid-cols-subgrid col-span-64">
                      <div className="grid grid-cols-subgrid col-span-64">
                        <div className="grid grid-cols-subgrid col-span-64">
                          <div className="grid grid-cols-subgrid col-span-64">
                            <div className="grid grid-cols-subgrid col-span-64">
                              <div className="grid grid-cols-subgrid col-span-64">
                                <div className="grid grid-cols-subgrid col-span-64">
                                  <div className="grid grid-cols-subgrid col-span-32">...</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"express-response-remove-header-utility",title:"Remove Response Header",description:"Delete a header that was previously set for the response.",promptText:`Use "res.removeHeader('X-Powered-By')" in Express to remove the default "X-Powered-By" header from the response.`,code:"res.removeHeader('X-Powered-By');",category:"backend",tags:["web","node.js","api"],difficulty:"beginner"},{id:"react-use-effect-cleanup-media-query",title:"Media Query Cleanup",description:"Remove listeners from media query lists.",promptText:'Implement a "useEffect" that adds a listener to a "window.matchMedia" query and removes it in the cleanup function.',code:`useEffect(() => {
  const mql = window.matchMedia('(max-width: 600px)');
  mql.addEventListener('change', handle);
  return () => mql.removeEventListener('change', handle);
}, []);`,category:"ui-ux",tags:["react","hooks","ui"],difficulty:"intermediate"},{id:"node-os-version-utility",title:"Get OS Version",description:"Find the detailed version string of the operating system.",promptText:'Use the "os" module to get a string identifying the kernel version of the operating system.',code:`const os = require('os');
console.log(os.version());`,category:"backend",tags:["node.js","system","utility"],difficulty:"beginner"},{id:"tailwind-grid-rows-subgrid-nested-hexadeca",title:"Hexadeca Nested Subgrid Rows",description:"Align rows across sixteen levels of nesting.",promptText:'Use Tailwind "grid-rows-subgrid" on a seventeenth-level nested element to align its rows with the top-level grid.',code:`<div className="grid grid-rows-64">
  <div className="grid grid-rows-subgrid row-span-64">
    <div className="grid grid-rows-subgrid row-span-64">
      <div className="grid grid-rows-subgrid row-span-64">
        <div className="grid grid-rows-subgrid row-span-64">
          <div className="grid grid-rows-subgrid row-span-64">
            <div className="grid grid-rows-subgrid row-span-64">
              <div className="grid grid-rows-subgrid row-span-64">
                <div className="grid grid-rows-subgrid row-span-64">
                  <div className="grid grid-rows-subgrid row-span-64">
                    <div className="grid grid-rows-subgrid row-span-64">
                      <div className="grid grid-rows-subgrid row-span-64">
                        <div className="grid grid-rows-subgrid row-span-64">
                          <div className="grid grid-rows-subgrid row-span-64">
                            <div className="grid grid-rows-subgrid row-span-64">
                              <div className="grid grid-rows-subgrid row-span-64">
                                <div className="grid grid-rows-subgrid row-span-64">
                                  <div className="grid grid-rows-subgrid row-span-32">...</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,category:"ui-ux",tags:["tailwind","layout","grid"],difficulty:"advanced"},{id:"server-sent-events-sse-8",title:"Server-Sent Events (SSE)",description:"Unidirectional real-time updates from server to client.",promptText:"Implement a Server-Sent Events (SSE) endpoint in Express that streams real-time notifications to the client over a single HTTP connection.",code:`app.get('/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const interval = setInterval(() => {
    res.write(\`data: \${JSON.stringify({ time: new Date() })}\\n\\n\`);
  }, 1000);

  req.on('close', () => clearInterval(interval));
});`,category:"backend",tags:["real-time","api","sse"],difficulty:"intermediate"}],Ik=({prompt:a,viewMode:s})=>{const[l,r]=P.useState(!1),d=p=>{navigator.clipboard.writeText(p),r(!0),setTimeout(()=>r(!1),2e3)};return s==="list"?N.jsxs(hs.div,{layout:!0,initial:{opacity:0,x:-20},animate:{opacity:1,x:0},exit:{opacity:0,scale:.95},className:"group flex items-center gap-6 p-4 border-b border-border hover:bg-white/[0.02] transition-all duration-200",children:[N.jsx("div",{className:"flex-shrink-0 w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors",children:a.category==="ui-ux"?N.jsx(Lh,{className:"w-5 h-5 text-accent"}):N.jsx(Ed,{className:"w-5 h-5 text-emerald-500"})}),N.jsxs("div",{className:"flex-1 min-w-0",children:[N.jsxs("div",{className:"flex items-center gap-3 mb-1",children:[N.jsx("h3",{className:"text-sm font-bold truncate group-hover:text-accent transition-colors",children:a.title}),N.jsx("span",{className:`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border ${a.difficulty==="beginner"?"border-emerald-500/30 text-emerald-500 bg-emerald-500/5":a.difficulty==="intermediate"?"border-amber-500/30 text-amber-500 bg-amber-500/5":"border-rose-500/30 text-rose-500 bg-rose-500/5"}`,children:a.difficulty})]}),N.jsx("p",{className:"text-xs text-text-secondary truncate",children:a.description})]}),N.jsx("div",{className:"hidden md:flex flex-wrap gap-2 max-w-[200px]",children:a.tags.slice(0,2).map(p=>N.jsxs("span",{className:"text-[9px] font-medium text-text-secondary bg-white/5 px-2 py-0.5 rounded border border-white/5",children:["#",p]},p))}),N.jsx("button",{onClick:()=>d(a.code),className:"p-2 hover:bg-accent rounded-lg transition-all text-text-secondary hover:text-white group-hover:opacity-100 opacity-0 md:opacity-40",title:"Copy Code",children:l?N.jsx(qh,{className:"w-4 h-4"}):N.jsx(zh,{className:"w-4 h-4"})})]}):N.jsxs(hs.div,{layout:!0,initial:{opacity:0,y:20},animate:{opacity:1,y:0},exit:{opacity:0,scale:.95},className:"group relative flex flex-col bg-card border border-border rounded-xl overflow-hidden hover:border-accent/50 transition-all duration-300",children:[N.jsxs("div",{className:"p-6 flex-1",children:[N.jsxs("div",{className:"flex items-start justify-between mb-4",children:[N.jsxs("div",{className:"flex items-center gap-2",children:[N.jsx("div",{className:"w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center",children:a.category==="ui-ux"?N.jsx(Lh,{className:"w-4 h-4 text-accent"}):N.jsx(Ed,{className:"w-4 h-4 text-emerald-500"})}),N.jsx("span",{className:"text-[10px] font-bold uppercase tracking-widest text-text-secondary",children:a.category})]}),N.jsx("span",{className:`text-[10px] font-bold uppercase px-2 py-1 rounded-md border ${a.difficulty==="beginner"?"border-emerald-500/30 text-emerald-500 bg-emerald-500/5":a.difficulty==="intermediate"?"border-amber-500/30 text-amber-500 bg-amber-500/5":"border-rose-500/30 text-rose-500 bg-rose-500/5"}`,children:a.difficulty})]}),N.jsxs("h3",{className:"text-lg font-bold mb-2 group-hover:text-accent transition-colors flex items-center gap-2",children:[a.title,N.jsx(pk,{className:"w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-y-1 translate-x-1"})]}),N.jsx("p",{className:"text-sm text-text-secondary mb-4 line-clamp-2 leading-relaxed",children:a.description}),N.jsx("div",{className:"space-y-4",children:N.jsxs("div",{className:"relative group/code",children:[N.jsxs("div",{className:"flex items-center justify-between mb-2",children:[N.jsx("label",{className:"text-[10px] font-bold uppercase text-text-secondary tracking-wider",children:"Implementation"}),N.jsx("button",{onClick:()=>d(a.code),className:"p-1.5 bg-white/5 hover:bg-accent rounded-md transition-all text-text-secondary hover:text-white",title:"Copy Code",children:l?N.jsx(qh,{className:"w-3.5 h-3.5"}):N.jsx(zh,{className:"w-3.5 h-3.5"})})]}),N.jsx("pre",{className:"max-h-[160px] scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent",children:N.jsx("code",{className:"text-[12px]",children:a.code})})]})})]}),N.jsx("div",{className:"px-6 py-4 bg-white/[0.02] border-t border-border flex flex-wrap gap-2",children:a.tags.map(p=>N.jsx("span",{className:"text-[9px] font-bold uppercase text-text-secondary bg-white/5 px-2 py-1 rounded border border-white/10",children:p},p))})]})};function Gk(){const[a,s]=P.useState(""),[l,r]=P.useState("all"),[d,p]=P.useState("grid"),[f,g]=P.useState(!1);P.useEffect(()=>{const m=()=>g(window.scrollY>20);return window.addEventListener("scroll",m),()=>window.removeEventListener("scroll",m)},[]);const y=P.useMemo(()=>Pk.filter(m=>{const b=m.title.toLowerCase().includes(a.toLowerCase())||m.description.toLowerCase().includes(a.toLowerCase())||m.tags.some(w=>w.toLowerCase().includes(a.toLowerCase())),v=l==="all"||m.category===l;return b&&v}),[a,l]);return N.jsxs("div",{className:"min-h-screen flex flex-col bg-[#050505] selection:bg-accent/30",children:[N.jsx("header",{className:`sticky top-0 z-50 transition-all duration-300 ${f?"bg-black/80 backdrop-blur-xl border-b border-white/10 py-3":"bg-transparent py-6"}`,children:N.jsxs("div",{className:"max-w-[1600px] mx-auto px-6 flex items-center justify-between gap-8",children:[N.jsxs("div",{className:"flex items-center gap-3 group cursor-pointer",children:[N.jsx("div",{className:"w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform",children:N.jsx(ad,{className:"w-6 h-6 text-white"})}),N.jsxs("div",{className:"hidden sm:block",children:[N.jsx("h1",{className:"text-xl font-black tracking-tighter uppercase italic leading-none",children:"WebCraft"}),N.jsx("p",{className:"text-[9px] font-bold text-text-secondary uppercase tracking-[0.3em] mt-1",children:"Professional Repository"})]})]}),N.jsxs("div",{className:"flex-1 max-w-2xl relative group",children:[N.jsx("div",{className:"absolute inset-0 bg-accent/5 rounded-full blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"}),N.jsx(Hh,{className:"absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary group-focus-within:text-accent transition-colors"}),N.jsx("input",{type:"text",placeholder:"Search 1500+ prompts, patterns, and logic...",value:a,onChange:m=>s(m.target.value),className:"w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:border-accent/50 focus:bg-white/[0.08] transition-all"}),N.jsxs("div",{className:"absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1",children:[N.jsx("kbd",{className:"text-[10px] font-bold bg-white/10 px-1.5 py-0.5 rounded border border-white/10 text-text-secondary",children:"⌘"}),N.jsx("kbd",{className:"text-[10px] font-bold bg-white/10 px-1.5 py-0.5 rounded border border-white/10 text-text-secondary",children:"K"})]})]}),N.jsxs("div",{className:"flex items-center gap-4",children:[N.jsxs("div",{className:"hidden lg:flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10",children:[N.jsx("button",{onClick:()=>p("grid"),className:`p-1.5 rounded-md transition-all ${d==="grid"?"bg-white/10 text-white":"text-text-secondary hover:text-white"}`,children:N.jsx(Ek,{className:"w-4 h-4"})}),N.jsx("button",{onClick:()=>p("list"),className:`p-1.5 rounded-md transition-all ${d==="list"?"bg-white/10 text-white":"text-text-secondary hover:text-white"}`,children:N.jsx(jk,{className:"w-4 h-4"})})]}),N.jsx("button",{className:"bg-white text-black px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider hover:bg-accent hover:text-white transition-all shadow-lg shadow-white/5",children:"Get Access"})]})]})}),N.jsxs("div",{className:"flex-1 flex max-w-[1600px] mx-auto w-full",children:[N.jsxs("aside",{className:"hidden xl:block w-72 p-6 border-r border-white/5 space-y-8",children:[N.jsxs("div",{children:[N.jsx("label",{className:"text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-4 block",children:"Categories"}),N.jsx("div",{className:"space-y-1",children:[{id:"all",label:"Everything",icon:Rk,count:"1,500+"},{id:"ui-ux",label:"UI/UX Patterns",icon:Vh,count:"900+"},{id:"backend",label:"Backend Logic",icon:Ed,count:"600+"}].map(m=>N.jsxs("button",{onClick:()=>r(m.id),className:`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${l===m.id?"bg-accent/10 text-accent font-bold":"text-text-secondary hover:bg-white/5 hover:text-text-primary"}`,children:[N.jsxs("div",{className:"flex items-center gap-3",children:[N.jsx(m.icon,{className:"w-4 h-4"}),m.label]}),N.jsx("span",{className:"text-[10px] opacity-50",children:m.count})]},m.id))})]}),N.jsxs("div",{children:[N.jsx("label",{className:"text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-4 block",children:"Tech Stack"}),N.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{label:"React",icon:Nk},{label:"Node.js",icon:Oh},{label:"SQL",icon:Tk},{label:"Cloud",icon:hk},{label:"Mobile",icon:Hk},{label:"Security",icon:Lk}].map(m=>N.jsxs("button",{className:"flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5 text-[11px] font-bold text-text-secondary hover:border-accent/30 hover:text-text-primary transition-all",children:[N.jsx(m.icon,{className:"w-3 h-3"}),m.label]},m.label))})]}),N.jsxs("div",{className:"p-4 rounded-xl bg-gradient-to-br from-accent/20 to-transparent border border-accent/20",children:[N.jsx("h4",{className:"text-xs font-black uppercase mb-2",children:"Pro Membership"}),N.jsx("p",{className:"text-[10px] text-text-secondary leading-relaxed mb-4",children:"Unlock 5,000+ premium prompts and advanced architecture blueprints."}),N.jsx("button",{className:"w-full py-2 bg-accent text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-accent-hover transition-colors",children:"Upgrade Now"})]})]}),N.jsxs("main",{className:"flex-1 p-6 md:p-10",children:[N.jsxs("section",{className:"mb-16 relative",children:[N.jsx("div",{className:"absolute -top-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none"}),N.jsxs("div",{className:"relative",children:[N.jsxs(hs.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-black uppercase tracking-widest mb-6",children:[N.jsx(uk,{className:"w-3 h-3"}),"Updated Today: 12 New Prompts"]}),N.jsxs(hs.h2,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.1},className:"text-5xl md:text-7xl font-black mb-6 tracking-tighter leading-[0.9]",children:["THE ARCHITECT'S ",N.jsx("br",{}),N.jsx("span",{className:"text-accent italic",children:"SECRET WEAPON."})]}),N.jsx(hs.p,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.2},className:"text-text-secondary max-w-2xl text-lg md:text-xl leading-relaxed",children:"A high-performance repository of mission-critical code prompts. Engineered for speed, reliability, and modern aesthetics."})]})]}),N.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4 mb-12",children:[{label:"Total Prompts",value:"1,500+",icon:Oh,color:"text-accent"},{label:"UI Patterns",value:"900+",icon:Vh,color:"text-emerald-500"},{label:"Backend Logic",value:"600+",icon:bk,color:"text-amber-500"},{label:"Success Rate",value:"99.9%",icon:ad,color:"text-rose-500"}].map((m,b)=>N.jsxs("div",{className:"p-5 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col gap-3 hover:border-white/10 transition-colors",children:[N.jsx(m.icon,{className:`w-5 h-5 ${m.color}`}),N.jsxs("div",{children:[N.jsx("div",{className:"text-2xl font-black tracking-tight",children:m.value}),N.jsx("div",{className:"text-[9px] font-bold text-text-secondary uppercase tracking-[0.2em]",children:m.label})]})]},b))}),N.jsxs("div",{className:"flex items-center justify-between mb-8",children:[N.jsxs("div",{className:"flex items-center gap-4",children:[N.jsx("h3",{className:"text-sm font-black uppercase tracking-widest",children:l==="all"?"All Resources":l==="ui-ux"?"UI/UX Patterns":"Backend Logic"}),N.jsxs("span",{className:"text-[10px] font-bold bg-white/5 px-2 py-0.5 rounded border border-white/10 text-text-secondary",children:[y.length," Results"]})]}),N.jsx("div",{className:"flex items-center gap-2",children:N.jsxs("button",{className:"flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-widest text-text-secondary hover:text-white transition-all",children:[N.jsx(kk,{className:"w-3.5 h-3.5"}),"Sort: Newest"]})})]}),N.jsx("div",{className:d==="grid"?"grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6":"flex flex-col border border-white/5 rounded-xl overflow-hidden bg-white/[0.01]",children:N.jsx(JS,{mode:"popLayout",children:y.map(m=>N.jsx(Ik,{prompt:m,viewMode:d},m.id))})}),y.length===0&&N.jsxs("div",{className:"text-center py-32",children:[N.jsx("div",{className:"w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10",children:N.jsx(Hh,{className:"w-8 h-8 text-text-secondary opacity-20"})}),N.jsx("h3",{className:"text-xl font-bold text-text-secondary mb-2",children:"No resources found."}),N.jsx("p",{className:"text-sm text-text-secondary/60 mb-6",children:"Try adjusting your search or filters to find what you're looking for."}),N.jsx("button",{onClick:()=>{s(""),r("all")},className:"px-6 py-2 bg-white text-black rounded-full text-xs font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all",children:"Reset All Filters"})]})]})]}),N.jsxs("footer",{className:"border-t border-white/5 p-12 bg-black",children:[N.jsxs("div",{className:"max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12",children:[N.jsxs("div",{className:"space-y-6",children:[N.jsxs("div",{className:"flex items-center gap-3",children:[N.jsx(ad,{className:"w-6 h-6 text-accent"}),N.jsx("span",{className:"text-2xl font-black tracking-tighter uppercase italic",children:"WebCraft"})]}),N.jsx("p",{className:"text-xs text-text-secondary leading-relaxed max-w-xs",children:"The world's most advanced repository for modern web development prompts. Built for architects, designed for speed."}),N.jsx("div",{className:"flex gap-4",children:["Twitter","GitHub","Discord"].map(m=>N.jsxs("a",{href:"#",className:"w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-accent transition-colors",children:[N.jsx("span",{className:"sr-only",children:m}),N.jsx("div",{className:"w-4 h-4 bg-text-secondary"})]},m))})]}),N.jsxs("div",{children:[N.jsx("h4",{className:"text-[10px] font-black uppercase tracking-[0.3em] mb-6",children:"Resources"}),N.jsxs("ul",{className:"space-y-4 text-xs text-text-secondary",children:[N.jsx("li",{children:N.jsx("a",{href:"#",className:"hover:text-accent transition-colors",children:"Documentation"})}),N.jsx("li",{children:N.jsx("a",{href:"#",className:"hover:text-accent transition-colors",children:"API Reference"})}),N.jsx("li",{children:N.jsx("a",{href:"#",className:"hover:text-accent transition-colors",children:"Community Prompts"})}),N.jsx("li",{children:N.jsx("a",{href:"#",className:"hover:text-accent transition-colors",children:"Changelog"})})]})]}),N.jsxs("div",{children:[N.jsx("h4",{className:"text-[10px] font-black uppercase tracking-[0.3em] mb-6",children:"Company"}),N.jsxs("ul",{className:"space-y-4 text-xs text-text-secondary",children:[N.jsx("li",{children:N.jsx("a",{href:"#",className:"hover:text-accent transition-colors",children:"About Us"})}),N.jsx("li",{children:N.jsx("a",{href:"#",className:"hover:text-accent transition-colors",children:"Careers"})}),N.jsx("li",{children:N.jsx("a",{href:"#",className:"hover:text-accent transition-colors",children:"Privacy Policy"})}),N.jsx("li",{children:N.jsx("a",{href:"#",className:"hover:text-accent transition-colors",children:"Terms of Service"})})]})]}),N.jsxs("div",{className:"space-y-6",children:[N.jsx("h4",{className:"text-[10px] font-black uppercase tracking-[0.3em] mb-6",children:"Newsletter"}),N.jsx("p",{className:"text-xs text-text-secondary",children:"Get the latest prompts delivered to your inbox."}),N.jsxs("div",{className:"flex gap-2",children:[N.jsx("input",{type:"email",placeholder:"Email address",className:"flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs focus:outline-none focus:border-accent"}),N.jsx("button",{className:"bg-white text-black px-4 py-2 rounded-lg text-[10px] font-black uppercase",children:"Join"})]})]})]}),N.jsxs("div",{className:"max-w-[1600px] mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4",children:[N.jsx("div",{className:"text-[10px] font-bold text-text-secondary uppercase tracking-widest",children:"© 2026 WebCraft Repository. All Rights Reserved."}),N.jsxs("div",{className:"flex items-center gap-2 text-[10px] font-bold text-text-secondary uppercase tracking-widest",children:[N.jsx("div",{className:"w-2 h-2 rounded-full bg-emerald-500 animate-pulse"}),"System Operational"]})]})]})]})}s0.createRoot(document.getElementById("root")).render(N.jsx(P.StrictMode,{children:N.jsx(Gk,{})}));
