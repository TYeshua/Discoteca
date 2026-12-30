(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var cy={exports:{}},Zf={},fy={exports:{}},rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Au=Symbol.for("react.element"),Hw=Symbol.for("react.portal"),Gw=Symbol.for("react.fragment"),Vw=Symbol.for("react.strict_mode"),Ww=Symbol.for("react.profiler"),Xw=Symbol.for("react.provider"),Yw=Symbol.for("react.context"),qw=Symbol.for("react.forward_ref"),$w=Symbol.for("react.suspense"),Kw=Symbol.for("react.memo"),Zw=Symbol.for("react.lazy"),a_=Symbol.iterator;function Jw(n){return n===null||typeof n!="object"?null:(n=a_&&n[a_]||n["@@iterator"],typeof n=="function"?n:null)}var hy={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},dy=Object.assign,py={};function Ba(n,e,t){this.props=n,this.context=e,this.refs=py,this.updater=t||hy}Ba.prototype.isReactComponent={};Ba.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ba.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function my(){}my.prototype=Ba.prototype;function Zm(n,e,t){this.props=n,this.context=e,this.refs=py,this.updater=t||hy}var Jm=Zm.prototype=new my;Jm.constructor=Zm;dy(Jm,Ba.prototype);Jm.isPureReactComponent=!0;var l_=Array.isArray,gy=Object.prototype.hasOwnProperty,jm={current:null},_y={key:!0,ref:!0,__self:!0,__source:!0};function vy(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)gy.call(e,i)&&!_y.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Au,type:n,key:s,ref:o,props:r,_owner:jm.current}}function jw(n,e){return{$$typeof:Au,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Qm(n){return typeof n=="object"&&n!==null&&n.$$typeof===Au}function Qw(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var u_=/\/+/g;function Uh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Qw(""+n.key):e.toString(36)}function Ic(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Au:case Hw:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Uh(o,0):i,l_(r)?(t="",n!=null&&(t=n.replace(u_,"$&/")+"/"),Ic(r,e,t,"",function(u){return u})):r!=null&&(Qm(r)&&(r=jw(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(u_,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",l_(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Uh(s,a);o+=Ic(s,e,t,l,r)}else if(l=Jw(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Uh(s,a++),o+=Ic(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Uu(n,e,t){if(n==null)return n;var i=[],r=0;return Ic(n,i,"","",function(s){return e.call(t,s,r++)}),i}function eE(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var kn={current:null},Uc={transition:null},tE={ReactCurrentDispatcher:kn,ReactCurrentBatchConfig:Uc,ReactCurrentOwner:jm};function xy(){throw Error("act(...) is not supported in production builds of React.")}rt.Children={map:Uu,forEach:function(n,e,t){Uu(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Uu(n,function(){e++}),e},toArray:function(n){return Uu(n,function(e){return e})||[]},only:function(n){if(!Qm(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};rt.Component=Ba;rt.Fragment=Gw;rt.Profiler=Ww;rt.PureComponent=Zm;rt.StrictMode=Vw;rt.Suspense=$w;rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tE;rt.act=xy;rt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=dy({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=jm.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)gy.call(e,l)&&!_y.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Au,type:n.type,key:r,ref:s,props:i,_owner:o}};rt.createContext=function(n){return n={$$typeof:Yw,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Xw,_context:n},n.Consumer=n};rt.createElement=vy;rt.createFactory=function(n){var e=vy.bind(null,n);return e.type=n,e};rt.createRef=function(){return{current:null}};rt.forwardRef=function(n){return{$$typeof:qw,render:n}};rt.isValidElement=Qm;rt.lazy=function(n){return{$$typeof:Zw,_payload:{_status:-1,_result:n},_init:eE}};rt.memo=function(n,e){return{$$typeof:Kw,type:n,compare:e===void 0?null:e}};rt.startTransition=function(n){var e=Uc.transition;Uc.transition={};try{n()}finally{Uc.transition=e}};rt.unstable_act=xy;rt.useCallback=function(n,e){return kn.current.useCallback(n,e)};rt.useContext=function(n){return kn.current.useContext(n)};rt.useDebugValue=function(){};rt.useDeferredValue=function(n){return kn.current.useDeferredValue(n)};rt.useEffect=function(n,e){return kn.current.useEffect(n,e)};rt.useId=function(){return kn.current.useId()};rt.useImperativeHandle=function(n,e,t){return kn.current.useImperativeHandle(n,e,t)};rt.useInsertionEffect=function(n,e){return kn.current.useInsertionEffect(n,e)};rt.useLayoutEffect=function(n,e){return kn.current.useLayoutEffect(n,e)};rt.useMemo=function(n,e){return kn.current.useMemo(n,e)};rt.useReducer=function(n,e,t){return kn.current.useReducer(n,e,t)};rt.useRef=function(n){return kn.current.useRef(n)};rt.useState=function(n){return kn.current.useState(n)};rt.useSyncExternalStore=function(n,e,t){return kn.current.useSyncExternalStore(n,e,t)};rt.useTransition=function(){return kn.current.useTransition()};rt.version="18.3.1";fy.exports=rt;var Ie=fy.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nE=Ie,iE=Symbol.for("react.element"),rE=Symbol.for("react.fragment"),sE=Object.prototype.hasOwnProperty,oE=nE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,aE={key:!0,ref:!0,__self:!0,__source:!0};function yy(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)sE.call(e,i)&&!aE.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:iE,type:n,key:s,ref:o,props:r,_owner:oE.current}}Zf.Fragment=rE;Zf.jsx=yy;Zf.jsxs=yy;cy.exports=Zf;var oe=cy.exports,Sy={exports:{}},yi={},My={exports:{}},wy={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(k,G){var X=k.length;k.push(G);e:for(;0<X;){var ee=X-1>>>1,se=k[ee];if(0<r(se,G))k[ee]=G,k[X]=se,X=ee;else break e}}function t(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var G=k[0],X=k.pop();if(X!==G){k[0]=X;e:for(var ee=0,se=k.length,Be=se>>>1;ee<Be;){var q=2*(ee+1)-1,le=k[q],Ee=q+1,Fe=k[Ee];if(0>r(le,X))Ee<se&&0>r(Fe,le)?(k[ee]=Fe,k[Ee]=X,ee=Ee):(k[ee]=le,k[q]=X,ee=q);else if(Ee<se&&0>r(Fe,X))k[ee]=Fe,k[Ee]=X,ee=Ee;else break e}}return G}function r(k,G){var X=k.sortIndex-G.sortIndex;return X!==0?X:k.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,p=!1,m=!1,x=!1,_=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(k){for(var G=t(u);G!==null;){if(G.callback===null)i(u);else if(G.startTime<=k)i(u),G.sortIndex=G.expirationTime,e(l,G);else break;G=t(u)}}function w(k){if(x=!1,S(k),!m)if(t(l)!==null)m=!0,B(E);else{var G=t(u);G!==null&&U(w,G.startTime-k)}}function E(k,G){m=!1,x&&(x=!1,d(M),M=-1),p=!0;var X=f;try{for(S(G),h=t(l);h!==null&&(!(h.expirationTime>G)||k&&!C());){var ee=h.callback;if(typeof ee=="function"){h.callback=null,f=h.priorityLevel;var se=ee(h.expirationTime<=G);G=n.unstable_now(),typeof se=="function"?h.callback=se:h===t(l)&&i(l),S(G)}else i(l);h=t(l)}if(h!==null)var Be=!0;else{var q=t(u);q!==null&&U(w,q.startTime-G),Be=!1}return Be}finally{h=null,f=X,p=!1}}var y=!1,g=null,M=-1,R=5,T=-1;function C(){return!(n.unstable_now()-T<R)}function N(){if(g!==null){var k=n.unstable_now();T=k;var G=!0;try{G=g(!0,k)}finally{G?D():(y=!1,g=null)}}else y=!1}var D;if(typeof v=="function")D=function(){v(N)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,P=I.port2;I.port1.onmessage=N,D=function(){P.postMessage(null)}}else D=function(){_(N,0)};function B(k){g=k,y||(y=!0,D())}function U(k,G){M=_(function(){k(n.unstable_now())},G)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(k){k.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,B(E))},n.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<k?Math.floor(1e3/k):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(k){switch(f){case 1:case 2:case 3:var G=3;break;default:G=f}var X=f;f=G;try{return k()}finally{f=X}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(k,G){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var X=f;f=k;try{return G()}finally{f=X}},n.unstable_scheduleCallback=function(k,G,X){var ee=n.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?ee+X:ee):X=ee,k){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=X+se,k={id:c++,callback:G,priorityLevel:k,startTime:X,expirationTime:se,sortIndex:-1},X>ee?(k.sortIndex=X,e(u,k),t(l)===null&&k===t(u)&&(x?(d(M),M=-1):x=!0,U(w,X-ee))):(k.sortIndex=se,e(l,k),m||p||(m=!0,B(E))),k},n.unstable_shouldYield=C,n.unstable_wrapCallback=function(k){var G=f;return function(){var X=f;f=G;try{return k.apply(this,arguments)}finally{f=X}}}})(wy);My.exports=wy;var lE=My.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uE=Ie,_i=lE;function ae(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ey=new Set,Wl={};function yo(n,e){va(n,e),va(n+"Capture",e)}function va(n,e){for(Wl[n]=e,n=0;n<e.length;n++)Ey.add(e[n])}var kr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Jd=Object.prototype.hasOwnProperty,cE=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,c_={},f_={};function fE(n){return Jd.call(f_,n)?!0:Jd.call(c_,n)?!1:cE.test(n)?f_[n]=!0:(c_[n]=!0,!1)}function hE(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function dE(n,e,t,i){if(e===null||typeof e>"u"||hE(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Bn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var vn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){vn[n]=new Bn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];vn[e]=new Bn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){vn[n]=new Bn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){vn[n]=new Bn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){vn[n]=new Bn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){vn[n]=new Bn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){vn[n]=new Bn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){vn[n]=new Bn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){vn[n]=new Bn(n,5,!1,n.toLowerCase(),null,!1,!1)});var e0=/[\-:]([a-z])/g;function t0(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(e0,t0);vn[e]=new Bn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(e0,t0);vn[e]=new Bn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(e0,t0);vn[e]=new Bn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){vn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!1,!1)});vn.xlinkHref=new Bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){vn[n]=new Bn(n,1,!1,n.toLowerCase(),null,!0,!0)});function n0(n,e,t,i){var r=vn.hasOwnProperty(e)?vn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(dE(e,t,r,i)&&(t=null),i||r===null?fE(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var qr=uE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Fu=Symbol.for("react.element"),$o=Symbol.for("react.portal"),Ko=Symbol.for("react.fragment"),i0=Symbol.for("react.strict_mode"),jd=Symbol.for("react.profiler"),Ty=Symbol.for("react.provider"),Ay=Symbol.for("react.context"),r0=Symbol.for("react.forward_ref"),Qd=Symbol.for("react.suspense"),ep=Symbol.for("react.suspense_list"),s0=Symbol.for("react.memo"),rs=Symbol.for("react.lazy"),by=Symbol.for("react.offscreen"),h_=Symbol.iterator;function Ka(n){return n===null||typeof n!="object"?null:(n=h_&&n[h_]||n["@@iterator"],typeof n=="function"?n:null)}var Gt=Object.assign,Fh;function vl(n){if(Fh===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Fh=e&&e[1]||""}return`
`+Fh+n}var Oh=!1;function kh(n,e){if(!n||Oh)return"";Oh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Oh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?vl(n):""}function pE(n){switch(n.tag){case 5:return vl(n.type);case 16:return vl("Lazy");case 13:return vl("Suspense");case 19:return vl("SuspenseList");case 0:case 2:case 15:return n=kh(n.type,!1),n;case 11:return n=kh(n.type.render,!1),n;case 1:return n=kh(n.type,!0),n;default:return""}}function tp(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ko:return"Fragment";case $o:return"Portal";case jd:return"Profiler";case i0:return"StrictMode";case Qd:return"Suspense";case ep:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Ay:return(n.displayName||"Context")+".Consumer";case Ty:return(n._context.displayName||"Context")+".Provider";case r0:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case s0:return e=n.displayName||null,e!==null?e:tp(n.type)||"Memo";case rs:e=n._payload,n=n._init;try{return tp(n(e))}catch{}}return null}function mE(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return tp(e);case 8:return e===i0?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ts(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ry(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function gE(n){var e=Ry(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Ou(n){n._valueTracker||(n._valueTracker=gE(n))}function Cy(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Ry(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function of(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function np(n,e){var t=e.checked;return Gt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function d_(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Ts(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Py(n,e){e=e.checked,e!=null&&n0(n,"checked",e,!1)}function ip(n,e){Py(n,e);var t=Ts(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?rp(n,e.type,t):e.hasOwnProperty("defaultValue")&&rp(n,e.type,Ts(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function p_(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function rp(n,e,t){(e!=="number"||of(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var xl=Array.isArray;function la(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Ts(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function sp(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ae(91));return Gt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function m_(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ae(92));if(xl(t)){if(1<t.length)throw Error(ae(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Ts(t)}}function Ly(n,e){var t=Ts(e.value),i=Ts(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function g_(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Dy(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function op(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Dy(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ku,Ny=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(ku=ku||document.createElement("div"),ku.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ku.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Xl(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var bl={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},_E=["Webkit","ms","Moz","O"];Object.keys(bl).forEach(function(n){_E.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),bl[e]=bl[n]})});function Iy(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||bl.hasOwnProperty(n)&&bl[n]?(""+e).trim():e+"px"}function Uy(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Iy(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var vE=Gt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ap(n,e){if(e){if(vE[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ae(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ae(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ae(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ae(62))}}function lp(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var up=null;function o0(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var cp=null,ua=null,ca=null;function __(n){if(n=Cu(n)){if(typeof cp!="function")throw Error(ae(280));var e=n.stateNode;e&&(e=th(e),cp(n.stateNode,n.type,e))}}function Fy(n){ua?ca?ca.push(n):ca=[n]:ua=n}function Oy(){if(ua){var n=ua,e=ca;if(ca=ua=null,__(n),e)for(n=0;n<e.length;n++)__(e[n])}}function ky(n,e){return n(e)}function By(){}var Bh=!1;function zy(n,e,t){if(Bh)return n(e,t);Bh=!0;try{return ky(n,e,t)}finally{Bh=!1,(ua!==null||ca!==null)&&(By(),Oy())}}function Yl(n,e){var t=n.stateNode;if(t===null)return null;var i=th(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ae(231,e,typeof t));return t}var fp=!1;if(kr)try{var Za={};Object.defineProperty(Za,"passive",{get:function(){fp=!0}}),window.addEventListener("test",Za,Za),window.removeEventListener("test",Za,Za)}catch{fp=!1}function xE(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Rl=!1,af=null,lf=!1,hp=null,yE={onError:function(n){Rl=!0,af=n}};function SE(n,e,t,i,r,s,o,a,l){Rl=!1,af=null,xE.apply(yE,arguments)}function ME(n,e,t,i,r,s,o,a,l){if(SE.apply(this,arguments),Rl){if(Rl){var u=af;Rl=!1,af=null}else throw Error(ae(198));lf||(lf=!0,hp=u)}}function So(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Hy(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function v_(n){if(So(n)!==n)throw Error(ae(188))}function wE(n){var e=n.alternate;if(!e){if(e=So(n),e===null)throw Error(ae(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return v_(r),n;if(s===i)return v_(r),e;s=s.sibling}throw Error(ae(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ae(189))}}if(t.alternate!==i)throw Error(ae(190))}if(t.tag!==3)throw Error(ae(188));return t.stateNode.current===t?n:e}function Gy(n){return n=wE(n),n!==null?Vy(n):null}function Vy(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Vy(n);if(e!==null)return e;n=n.sibling}return null}var Wy=_i.unstable_scheduleCallback,x_=_i.unstable_cancelCallback,EE=_i.unstable_shouldYield,TE=_i.unstable_requestPaint,Kt=_i.unstable_now,AE=_i.unstable_getCurrentPriorityLevel,a0=_i.unstable_ImmediatePriority,Xy=_i.unstable_UserBlockingPriority,uf=_i.unstable_NormalPriority,bE=_i.unstable_LowPriority,Yy=_i.unstable_IdlePriority,Jf=null,dr=null;function RE(n){if(dr&&typeof dr.onCommitFiberRoot=="function")try{dr.onCommitFiberRoot(Jf,n,void 0,(n.current.flags&128)===128)}catch{}}var $i=Math.clz32?Math.clz32:LE,CE=Math.log,PE=Math.LN2;function LE(n){return n>>>=0,n===0?32:31-(CE(n)/PE|0)|0}var Bu=64,zu=4194304;function yl(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function cf(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=yl(a):(s&=o,s!==0&&(i=yl(s)))}else o=t&~r,o!==0?i=yl(o):s!==0&&(i=yl(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-$i(e),r=1<<t,i|=n[t],e&=~r;return i}function DE(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function NE(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-$i(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=DE(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function dp(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function qy(){var n=Bu;return Bu<<=1,!(Bu&4194240)&&(Bu=64),n}function zh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function bu(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-$i(e),n[e]=t}function IE(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-$i(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function l0(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-$i(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var yt=0;function $y(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Ky,u0,Zy,Jy,jy,pp=!1,Hu=[],ms=null,gs=null,_s=null,ql=new Map,$l=new Map,os=[],UE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function y_(n,e){switch(n){case"focusin":case"focusout":ms=null;break;case"dragenter":case"dragleave":gs=null;break;case"mouseover":case"mouseout":_s=null;break;case"pointerover":case"pointerout":ql.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":$l.delete(e.pointerId)}}function Ja(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Cu(e),e!==null&&u0(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function FE(n,e,t,i,r){switch(e){case"focusin":return ms=Ja(ms,n,e,t,i,r),!0;case"dragenter":return gs=Ja(gs,n,e,t,i,r),!0;case"mouseover":return _s=Ja(_s,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ql.set(s,Ja(ql.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,$l.set(s,Ja($l.get(s)||null,n,e,t,i,r)),!0}return!1}function Qy(n){var e=Js(n.target);if(e!==null){var t=So(e);if(t!==null){if(e=t.tag,e===13){if(e=Hy(t),e!==null){n.blockedOn=e,jy(n.priority,function(){Zy(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Fc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=mp(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);up=i,t.target.dispatchEvent(i),up=null}else return e=Cu(t),e!==null&&u0(e),n.blockedOn=t,!1;e.shift()}return!0}function S_(n,e,t){Fc(n)&&t.delete(e)}function OE(){pp=!1,ms!==null&&Fc(ms)&&(ms=null),gs!==null&&Fc(gs)&&(gs=null),_s!==null&&Fc(_s)&&(_s=null),ql.forEach(S_),$l.forEach(S_)}function ja(n,e){n.blockedOn===e&&(n.blockedOn=null,pp||(pp=!0,_i.unstable_scheduleCallback(_i.unstable_NormalPriority,OE)))}function Kl(n){function e(r){return ja(r,n)}if(0<Hu.length){ja(Hu[0],n);for(var t=1;t<Hu.length;t++){var i=Hu[t];i.blockedOn===n&&(i.blockedOn=null)}}for(ms!==null&&ja(ms,n),gs!==null&&ja(gs,n),_s!==null&&ja(_s,n),ql.forEach(e),$l.forEach(e),t=0;t<os.length;t++)i=os[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<os.length&&(t=os[0],t.blockedOn===null);)Qy(t),t.blockedOn===null&&os.shift()}var fa=qr.ReactCurrentBatchConfig,ff=!0;function kE(n,e,t,i){var r=yt,s=fa.transition;fa.transition=null;try{yt=1,c0(n,e,t,i)}finally{yt=r,fa.transition=s}}function BE(n,e,t,i){var r=yt,s=fa.transition;fa.transition=null;try{yt=4,c0(n,e,t,i)}finally{yt=r,fa.transition=s}}function c0(n,e,t,i){if(ff){var r=mp(n,e,t,i);if(r===null)Zh(n,e,i,hf,t),y_(n,i);else if(FE(r,n,e,t,i))i.stopPropagation();else if(y_(n,i),e&4&&-1<UE.indexOf(n)){for(;r!==null;){var s=Cu(r);if(s!==null&&Ky(s),s=mp(n,e,t,i),s===null&&Zh(n,e,i,hf,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Zh(n,e,i,null,t)}}var hf=null;function mp(n,e,t,i){if(hf=null,n=o0(i),n=Js(n),n!==null)if(e=So(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Hy(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return hf=n,null}function e1(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(AE()){case a0:return 1;case Xy:return 4;case uf:case bE:return 16;case Yy:return 536870912;default:return 16}default:return 16}}var us=null,f0=null,Oc=null;function t1(){if(Oc)return Oc;var n,e=f0,t=e.length,i,r="value"in us?us.value:us.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Oc=r.slice(n,1<i?1-i:void 0)}function kc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Gu(){return!0}function M_(){return!1}function Si(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Gu:M_,this.isPropagationStopped=M_,this}return Gt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Gu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Gu)},persist:function(){},isPersistent:Gu}),e}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},h0=Si(za),Ru=Gt({},za,{view:0,detail:0}),zE=Si(Ru),Hh,Gh,Qa,jf=Gt({},Ru,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:d0,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Qa&&(Qa&&n.type==="mousemove"?(Hh=n.screenX-Qa.screenX,Gh=n.screenY-Qa.screenY):Gh=Hh=0,Qa=n),Hh)},movementY:function(n){return"movementY"in n?n.movementY:Gh}}),w_=Si(jf),HE=Gt({},jf,{dataTransfer:0}),GE=Si(HE),VE=Gt({},Ru,{relatedTarget:0}),Vh=Si(VE),WE=Gt({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),XE=Si(WE),YE=Gt({},za,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),qE=Si(YE),$E=Gt({},za,{data:0}),E_=Si($E),KE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ZE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},JE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jE(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=JE[n])?!!e[n]:!1}function d0(){return jE}var QE=Gt({},Ru,{key:function(n){if(n.key){var e=KE[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=kc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?ZE[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:d0,charCode:function(n){return n.type==="keypress"?kc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?kc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),eT=Si(QE),tT=Gt({},jf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),T_=Si(tT),nT=Gt({},Ru,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:d0}),iT=Si(nT),rT=Gt({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),sT=Si(rT),oT=Gt({},jf,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),aT=Si(oT),lT=[9,13,27,32],p0=kr&&"CompositionEvent"in window,Cl=null;kr&&"documentMode"in document&&(Cl=document.documentMode);var uT=kr&&"TextEvent"in window&&!Cl,n1=kr&&(!p0||Cl&&8<Cl&&11>=Cl),A_=" ",b_=!1;function i1(n,e){switch(n){case"keyup":return lT.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function r1(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Zo=!1;function cT(n,e){switch(n){case"compositionend":return r1(e);case"keypress":return e.which!==32?null:(b_=!0,A_);case"textInput":return n=e.data,n===A_&&b_?null:n;default:return null}}function fT(n,e){if(Zo)return n==="compositionend"||!p0&&i1(n,e)?(n=t1(),Oc=f0=us=null,Zo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return n1&&e.locale!=="ko"?null:e.data;default:return null}}var hT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function R_(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!hT[n.type]:e==="textarea"}function s1(n,e,t,i){Fy(i),e=df(e,"onChange"),0<e.length&&(t=new h0("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Pl=null,Zl=null;function dT(n){g1(n,0)}function Qf(n){var e=Qo(n);if(Cy(e))return n}function pT(n,e){if(n==="change")return e}var o1=!1;if(kr){var Wh;if(kr){var Xh="oninput"in document;if(!Xh){var C_=document.createElement("div");C_.setAttribute("oninput","return;"),Xh=typeof C_.oninput=="function"}Wh=Xh}else Wh=!1;o1=Wh&&(!document.documentMode||9<document.documentMode)}function P_(){Pl&&(Pl.detachEvent("onpropertychange",a1),Zl=Pl=null)}function a1(n){if(n.propertyName==="value"&&Qf(Zl)){var e=[];s1(e,Zl,n,o0(n)),zy(dT,e)}}function mT(n,e,t){n==="focusin"?(P_(),Pl=e,Zl=t,Pl.attachEvent("onpropertychange",a1)):n==="focusout"&&P_()}function gT(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Qf(Zl)}function _T(n,e){if(n==="click")return Qf(e)}function vT(n,e){if(n==="input"||n==="change")return Qf(e)}function xT(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ji=typeof Object.is=="function"?Object.is:xT;function Jl(n,e){if(Ji(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Jd.call(e,r)||!Ji(n[r],e[r]))return!1}return!0}function L_(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function D_(n,e){var t=L_(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=L_(t)}}function l1(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?l1(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function u1(){for(var n=window,e=of();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=of(n.document)}return e}function m0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function yT(n){var e=u1(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&l1(t.ownerDocument.documentElement,t)){if(i!==null&&m0(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=D_(t,s);var o=D_(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ST=kr&&"documentMode"in document&&11>=document.documentMode,Jo=null,gp=null,Ll=null,_p=!1;function N_(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;_p||Jo==null||Jo!==of(i)||(i=Jo,"selectionStart"in i&&m0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ll&&Jl(Ll,i)||(Ll=i,i=df(gp,"onSelect"),0<i.length&&(e=new h0("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Jo)))}function Vu(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var jo={animationend:Vu("Animation","AnimationEnd"),animationiteration:Vu("Animation","AnimationIteration"),animationstart:Vu("Animation","AnimationStart"),transitionend:Vu("Transition","TransitionEnd")},Yh={},c1={};kr&&(c1=document.createElement("div").style,"AnimationEvent"in window||(delete jo.animationend.animation,delete jo.animationiteration.animation,delete jo.animationstart.animation),"TransitionEvent"in window||delete jo.transitionend.transition);function eh(n){if(Yh[n])return Yh[n];if(!jo[n])return n;var e=jo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in c1)return Yh[n]=e[t];return n}var f1=eh("animationend"),h1=eh("animationiteration"),d1=eh("animationstart"),p1=eh("transitionend"),m1=new Map,I_="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ns(n,e){m1.set(n,e),yo(e,[n])}for(var qh=0;qh<I_.length;qh++){var $h=I_[qh],MT=$h.toLowerCase(),wT=$h[0].toUpperCase()+$h.slice(1);Ns(MT,"on"+wT)}Ns(f1,"onAnimationEnd");Ns(h1,"onAnimationIteration");Ns(d1,"onAnimationStart");Ns("dblclick","onDoubleClick");Ns("focusin","onFocus");Ns("focusout","onBlur");Ns(p1,"onTransitionEnd");va("onMouseEnter",["mouseout","mouseover"]);va("onMouseLeave",["mouseout","mouseover"]);va("onPointerEnter",["pointerout","pointerover"]);va("onPointerLeave",["pointerout","pointerover"]);yo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));yo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));yo("onBeforeInput",["compositionend","keypress","textInput","paste"]);yo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));yo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));yo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ET=new Set("cancel close invalid load scroll toggle".split(" ").concat(Sl));function U_(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,ME(i,e,void 0,n),n.currentTarget=null}function g1(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;U_(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;U_(r,a,u),s=l}}}if(lf)throw n=hp,lf=!1,hp=null,n}function Pt(n,e){var t=e[Mp];t===void 0&&(t=e[Mp]=new Set);var i=n+"__bubble";t.has(i)||(_1(e,n,2,!1),t.add(i))}function Kh(n,e,t){var i=0;e&&(i|=4),_1(t,n,i,e)}var Wu="_reactListening"+Math.random().toString(36).slice(2);function jl(n){if(!n[Wu]){n[Wu]=!0,Ey.forEach(function(t){t!=="selectionchange"&&(ET.has(t)||Kh(t,!1,n),Kh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Wu]||(e[Wu]=!0,Kh("selectionchange",!1,e))}}function _1(n,e,t,i){switch(e1(e)){case 1:var r=kE;break;case 4:r=BE;break;default:r=c0}t=r.bind(null,e,t,n),r=void 0,!fp||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Zh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Js(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}zy(function(){var u=s,c=o0(t),h=[];e:{var f=m1.get(n);if(f!==void 0){var p=h0,m=n;switch(n){case"keypress":if(kc(t)===0)break e;case"keydown":case"keyup":p=eT;break;case"focusin":m="focus",p=Vh;break;case"focusout":m="blur",p=Vh;break;case"beforeblur":case"afterblur":p=Vh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=w_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=GE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=iT;break;case f1:case h1:case d1:p=XE;break;case p1:p=sT;break;case"scroll":p=zE;break;case"wheel":p=aT;break;case"copy":case"cut":case"paste":p=qE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=T_}var x=(e&4)!==0,_=!x&&n==="scroll",d=x?f!==null?f+"Capture":null:f;x=[];for(var v=u,S;v!==null;){S=v;var w=S.stateNode;if(S.tag===5&&w!==null&&(S=w,d!==null&&(w=Yl(v,d),w!=null&&x.push(Ql(v,w,S)))),_)break;v=v.return}0<x.length&&(f=new p(f,m,null,t,c),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==up&&(m=t.relatedTarget||t.fromElement)&&(Js(m)||m[Br]))break e;if((p||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?Js(m):null,m!==null&&(_=So(m),m!==_||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(x=w_,w="onMouseLeave",d="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(x=T_,w="onPointerLeave",d="onPointerEnter",v="pointer"),_=p==null?f:Qo(p),S=m==null?f:Qo(m),f=new x(w,v+"leave",p,t,c),f.target=_,f.relatedTarget=S,w=null,Js(c)===u&&(x=new x(d,v+"enter",m,t,c),x.target=S,x.relatedTarget=_,w=x),_=w,p&&m)t:{for(x=p,d=m,v=0,S=x;S;S=bo(S))v++;for(S=0,w=d;w;w=bo(w))S++;for(;0<v-S;)x=bo(x),v--;for(;0<S-v;)d=bo(d),S--;for(;v--;){if(x===d||d!==null&&x===d.alternate)break t;x=bo(x),d=bo(d)}x=null}else x=null;p!==null&&F_(h,f,p,x,!1),m!==null&&_!==null&&F_(h,_,m,x,!0)}}e:{if(f=u?Qo(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var E=pT;else if(R_(f))if(o1)E=vT;else{E=gT;var y=mT}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=_T);if(E&&(E=E(n,u))){s1(h,E,t,c);break e}y&&y(n,f,u),n==="focusout"&&(y=f._wrapperState)&&y.controlled&&f.type==="number"&&rp(f,"number",f.value)}switch(y=u?Qo(u):window,n){case"focusin":(R_(y)||y.contentEditable==="true")&&(Jo=y,gp=u,Ll=null);break;case"focusout":Ll=gp=Jo=null;break;case"mousedown":_p=!0;break;case"contextmenu":case"mouseup":case"dragend":_p=!1,N_(h,t,c);break;case"selectionchange":if(ST)break;case"keydown":case"keyup":N_(h,t,c)}var g;if(p0)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Zo?i1(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(n1&&t.locale!=="ko"&&(Zo||M!=="onCompositionStart"?M==="onCompositionEnd"&&Zo&&(g=t1()):(us=c,f0="value"in us?us.value:us.textContent,Zo=!0)),y=df(u,M),0<y.length&&(M=new E_(M,n,null,t,c),h.push({event:M,listeners:y}),g?M.data=g:(g=r1(t),g!==null&&(M.data=g)))),(g=uT?cT(n,t):fT(n,t))&&(u=df(u,"onBeforeInput"),0<u.length&&(c=new E_("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=g))}g1(h,e)})}function Ql(n,e,t){return{instance:n,listener:e,currentTarget:t}}function df(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Yl(n,t),s!=null&&i.unshift(Ql(n,s,r)),s=Yl(n,e),s!=null&&i.push(Ql(n,s,r))),n=n.return}return i}function bo(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function F_(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Yl(t,s),l!=null&&o.unshift(Ql(t,l,a))):r||(l=Yl(t,s),l!=null&&o.push(Ql(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var TT=/\r\n?/g,AT=/\u0000|\uFFFD/g;function O_(n){return(typeof n=="string"?n:""+n).replace(TT,`
`).replace(AT,"")}function Xu(n,e,t){if(e=O_(e),O_(n)!==e&&t)throw Error(ae(425))}function pf(){}var vp=null,xp=null;function yp(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Sp=typeof setTimeout=="function"?setTimeout:void 0,bT=typeof clearTimeout=="function"?clearTimeout:void 0,k_=typeof Promise=="function"?Promise:void 0,RT=typeof queueMicrotask=="function"?queueMicrotask:typeof k_<"u"?function(n){return k_.resolve(null).then(n).catch(CT)}:Sp;function CT(n){setTimeout(function(){throw n})}function Jh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Kl(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Kl(e)}function vs(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function B_(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ha=Math.random().toString(36).slice(2),lr="__reactFiber$"+Ha,eu="__reactProps$"+Ha,Br="__reactContainer$"+Ha,Mp="__reactEvents$"+Ha,PT="__reactListeners$"+Ha,LT="__reactHandles$"+Ha;function Js(n){var e=n[lr];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Br]||t[lr]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=B_(n);n!==null;){if(t=n[lr])return t;n=B_(n)}return e}n=t,t=n.parentNode}return null}function Cu(n){return n=n[lr]||n[Br],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Qo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ae(33))}function th(n){return n[eu]||null}var wp=[],ea=-1;function Is(n){return{current:n}}function Lt(n){0>ea||(n.current=wp[ea],wp[ea]=null,ea--)}function bt(n,e){ea++,wp[ea]=n.current,n.current=e}var As={},Ln=Is(As),Xn=Is(!1),uo=As;function xa(n,e){var t=n.type.contextTypes;if(!t)return As;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Yn(n){return n=n.childContextTypes,n!=null}function mf(){Lt(Xn),Lt(Ln)}function z_(n,e,t){if(Ln.current!==As)throw Error(ae(168));bt(Ln,e),bt(Xn,t)}function v1(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ae(108,mE(n)||"Unknown",r));return Gt({},t,i)}function gf(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||As,uo=Ln.current,bt(Ln,n),bt(Xn,Xn.current),!0}function H_(n,e,t){var i=n.stateNode;if(!i)throw Error(ae(169));t?(n=v1(n,e,uo),i.__reactInternalMemoizedMergedChildContext=n,Lt(Xn),Lt(Ln),bt(Ln,n)):Lt(Xn),bt(Xn,t)}var Tr=null,nh=!1,jh=!1;function x1(n){Tr===null?Tr=[n]:Tr.push(n)}function DT(n){nh=!0,x1(n)}function Us(){if(!jh&&Tr!==null){jh=!0;var n=0,e=yt;try{var t=Tr;for(yt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Tr=null,nh=!1}catch(r){throw Tr!==null&&(Tr=Tr.slice(n+1)),Wy(a0,Us),r}finally{yt=e,jh=!1}}return null}var ta=[],na=0,_f=null,vf=0,Ti=[],Ai=0,co=null,Pr=1,Lr="";function qs(n,e){ta[na++]=vf,ta[na++]=_f,_f=n,vf=e}function y1(n,e,t){Ti[Ai++]=Pr,Ti[Ai++]=Lr,Ti[Ai++]=co,co=n;var i=Pr;n=Lr;var r=32-$i(i)-1;i&=~(1<<r),t+=1;var s=32-$i(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Pr=1<<32-$i(e)+r|t<<r|i,Lr=s+n}else Pr=1<<s|t<<r|i,Lr=n}function g0(n){n.return!==null&&(qs(n,1),y1(n,1,0))}function _0(n){for(;n===_f;)_f=ta[--na],ta[na]=null,vf=ta[--na],ta[na]=null;for(;n===co;)co=Ti[--Ai],Ti[Ai]=null,Lr=Ti[--Ai],Ti[Ai]=null,Pr=Ti[--Ai],Ti[Ai]=null}var pi=null,fi=null,Nt=!1,Wi=null;function S1(n,e){var t=Ri(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function G_(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,pi=n,fi=vs(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,pi=n,fi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=co!==null?{id:Pr,overflow:Lr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ri(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,pi=n,fi=null,!0):!1;default:return!1}}function Ep(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Tp(n){if(Nt){var e=fi;if(e){var t=e;if(!G_(n,e)){if(Ep(n))throw Error(ae(418));e=vs(t.nextSibling);var i=pi;e&&G_(n,e)?S1(i,t):(n.flags=n.flags&-4097|2,Nt=!1,pi=n)}}else{if(Ep(n))throw Error(ae(418));n.flags=n.flags&-4097|2,Nt=!1,pi=n}}}function V_(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;pi=n}function Yu(n){if(n!==pi)return!1;if(!Nt)return V_(n),Nt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!yp(n.type,n.memoizedProps)),e&&(e=fi)){if(Ep(n))throw M1(),Error(ae(418));for(;e;)S1(n,e),e=vs(e.nextSibling)}if(V_(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ae(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){fi=vs(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}fi=null}}else fi=pi?vs(n.stateNode.nextSibling):null;return!0}function M1(){for(var n=fi;n;)n=vs(n.nextSibling)}function ya(){fi=pi=null,Nt=!1}function v0(n){Wi===null?Wi=[n]:Wi.push(n)}var NT=qr.ReactCurrentBatchConfig;function el(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ae(309));var i=t.stateNode}if(!i)throw Error(ae(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ae(284));if(!t._owner)throw Error(ae(290,n))}return n}function qu(n,e){throw n=Object.prototype.toString.call(e),Error(ae(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function W_(n){var e=n._init;return e(n._payload)}function w1(n){function e(d,v){if(n){var S=d.deletions;S===null?(d.deletions=[v],d.flags|=16):S.push(v)}}function t(d,v){if(!n)return null;for(;v!==null;)e(d,v),v=v.sibling;return null}function i(d,v){for(d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function r(d,v){return d=Ms(d,v),d.index=0,d.sibling=null,d}function s(d,v,S){return d.index=S,n?(S=d.alternate,S!==null?(S=S.index,S<v?(d.flags|=2,v):S):(d.flags|=2,v)):(d.flags|=1048576,v)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,v,S,w){return v===null||v.tag!==6?(v=sd(S,d.mode,w),v.return=d,v):(v=r(v,S),v.return=d,v)}function l(d,v,S,w){var E=S.type;return E===Ko?c(d,v,S.props.children,w,S.key):v!==null&&(v.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===rs&&W_(E)===v.type)?(w=r(v,S.props),w.ref=el(d,v,S),w.return=d,w):(w=Xc(S.type,S.key,S.props,null,d.mode,w),w.ref=el(d,v,S),w.return=d,w)}function u(d,v,S,w){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=od(S,d.mode,w),v.return=d,v):(v=r(v,S.children||[]),v.return=d,v)}function c(d,v,S,w,E){return v===null||v.tag!==7?(v=no(S,d.mode,w,E),v.return=d,v):(v=r(v,S),v.return=d,v)}function h(d,v,S){if(typeof v=="string"&&v!==""||typeof v=="number")return v=sd(""+v,d.mode,S),v.return=d,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Fu:return S=Xc(v.type,v.key,v.props,null,d.mode,S),S.ref=el(d,null,v),S.return=d,S;case $o:return v=od(v,d.mode,S),v.return=d,v;case rs:var w=v._init;return h(d,w(v._payload),S)}if(xl(v)||Ka(v))return v=no(v,d.mode,S,null),v.return=d,v;qu(d,v)}return null}function f(d,v,S,w){var E=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return E!==null?null:a(d,v,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Fu:return S.key===E?l(d,v,S,w):null;case $o:return S.key===E?u(d,v,S,w):null;case rs:return E=S._init,f(d,v,E(S._payload),w)}if(xl(S)||Ka(S))return E!==null?null:c(d,v,S,w,null);qu(d,S)}return null}function p(d,v,S,w,E){if(typeof w=="string"&&w!==""||typeof w=="number")return d=d.get(S)||null,a(v,d,""+w,E);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Fu:return d=d.get(w.key===null?S:w.key)||null,l(v,d,w,E);case $o:return d=d.get(w.key===null?S:w.key)||null,u(v,d,w,E);case rs:var y=w._init;return p(d,v,S,y(w._payload),E)}if(xl(w)||Ka(w))return d=d.get(S)||null,c(v,d,w,E,null);qu(v,w)}return null}function m(d,v,S,w){for(var E=null,y=null,g=v,M=v=0,R=null;g!==null&&M<S.length;M++){g.index>M?(R=g,g=null):R=g.sibling;var T=f(d,g,S[M],w);if(T===null){g===null&&(g=R);break}n&&g&&T.alternate===null&&e(d,g),v=s(T,v,M),y===null?E=T:y.sibling=T,y=T,g=R}if(M===S.length)return t(d,g),Nt&&qs(d,M),E;if(g===null){for(;M<S.length;M++)g=h(d,S[M],w),g!==null&&(v=s(g,v,M),y===null?E=g:y.sibling=g,y=g);return Nt&&qs(d,M),E}for(g=i(d,g);M<S.length;M++)R=p(g,d,M,S[M],w),R!==null&&(n&&R.alternate!==null&&g.delete(R.key===null?M:R.key),v=s(R,v,M),y===null?E=R:y.sibling=R,y=R);return n&&g.forEach(function(C){return e(d,C)}),Nt&&qs(d,M),E}function x(d,v,S,w){var E=Ka(S);if(typeof E!="function")throw Error(ae(150));if(S=E.call(S),S==null)throw Error(ae(151));for(var y=E=null,g=v,M=v=0,R=null,T=S.next();g!==null&&!T.done;M++,T=S.next()){g.index>M?(R=g,g=null):R=g.sibling;var C=f(d,g,T.value,w);if(C===null){g===null&&(g=R);break}n&&g&&C.alternate===null&&e(d,g),v=s(C,v,M),y===null?E=C:y.sibling=C,y=C,g=R}if(T.done)return t(d,g),Nt&&qs(d,M),E;if(g===null){for(;!T.done;M++,T=S.next())T=h(d,T.value,w),T!==null&&(v=s(T,v,M),y===null?E=T:y.sibling=T,y=T);return Nt&&qs(d,M),E}for(g=i(d,g);!T.done;M++,T=S.next())T=p(g,d,M,T.value,w),T!==null&&(n&&T.alternate!==null&&g.delete(T.key===null?M:T.key),v=s(T,v,M),y===null?E=T:y.sibling=T,y=T);return n&&g.forEach(function(N){return e(d,N)}),Nt&&qs(d,M),E}function _(d,v,S,w){if(typeof S=="object"&&S!==null&&S.type===Ko&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Fu:e:{for(var E=S.key,y=v;y!==null;){if(y.key===E){if(E=S.type,E===Ko){if(y.tag===7){t(d,y.sibling),v=r(y,S.props.children),v.return=d,d=v;break e}}else if(y.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===rs&&W_(E)===y.type){t(d,y.sibling),v=r(y,S.props),v.ref=el(d,y,S),v.return=d,d=v;break e}t(d,y);break}else e(d,y);y=y.sibling}S.type===Ko?(v=no(S.props.children,d.mode,w,S.key),v.return=d,d=v):(w=Xc(S.type,S.key,S.props,null,d.mode,w),w.ref=el(d,v,S),w.return=d,d=w)}return o(d);case $o:e:{for(y=S.key;v!==null;){if(v.key===y)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){t(d,v.sibling),v=r(v,S.children||[]),v.return=d,d=v;break e}else{t(d,v);break}else e(d,v);v=v.sibling}v=od(S,d.mode,w),v.return=d,d=v}return o(d);case rs:return y=S._init,_(d,v,y(S._payload),w)}if(xl(S))return m(d,v,S,w);if(Ka(S))return x(d,v,S,w);qu(d,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,v!==null&&v.tag===6?(t(d,v.sibling),v=r(v,S),v.return=d,d=v):(t(d,v),v=sd(S,d.mode,w),v.return=d,d=v),o(d)):t(d,v)}return _}var Sa=w1(!0),E1=w1(!1),xf=Is(null),yf=null,ia=null,x0=null;function y0(){x0=ia=yf=null}function S0(n){var e=xf.current;Lt(xf),n._currentValue=e}function Ap(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function ha(n,e){yf=n,x0=ia=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Vn=!0),n.firstContext=null)}function Di(n){var e=n._currentValue;if(x0!==n)if(n={context:n,memoizedValue:e,next:null},ia===null){if(yf===null)throw Error(ae(308));ia=n,yf.dependencies={lanes:0,firstContext:n}}else ia=ia.next=n;return e}var js=null;function M0(n){js===null?js=[n]:js.push(n)}function T1(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,M0(e)):(t.next=r.next,r.next=t),e.interleaved=t,zr(n,i)}function zr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var ss=!1;function w0(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function A1(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ur(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function xs(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,mt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,zr(n,t)}return r=i.interleaved,r===null?(e.next=e,M0(i)):(e.next=r.next,r.next=e),i.interleaved=e,zr(n,t)}function Bc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,l0(n,t)}}function X_(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Sf(n,e,t,i){var r=n.updateQueue;ss=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,x=a;switch(f=e,p=t,x.tag){case 1:if(m=x.payload,typeof m=="function"){h=m.call(p,h,f);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=x.payload,f=typeof m=="function"?m.call(p,h,f):m,f==null)break e;h=Gt({},h,f);break e;case 2:ss=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=h):c=c.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ho|=o,n.lanes=o,n.memoizedState=h}}function Y_(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ae(191,r));r.call(i)}}}var Pu={},pr=Is(Pu),tu=Is(Pu),nu=Is(Pu);function Qs(n){if(n===Pu)throw Error(ae(174));return n}function E0(n,e){switch(bt(nu,e),bt(tu,n),bt(pr,Pu),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:op(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=op(e,n)}Lt(pr),bt(pr,e)}function Ma(){Lt(pr),Lt(tu),Lt(nu)}function b1(n){Qs(nu.current);var e=Qs(pr.current),t=op(e,n.type);e!==t&&(bt(tu,n),bt(pr,t))}function T0(n){tu.current===n&&(Lt(pr),Lt(tu))}var Ot=Is(0);function Mf(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Qh=[];function A0(){for(var n=0;n<Qh.length;n++)Qh[n]._workInProgressVersionPrimary=null;Qh.length=0}var zc=qr.ReactCurrentDispatcher,ed=qr.ReactCurrentBatchConfig,fo=0,Ht=null,sn=null,cn=null,wf=!1,Dl=!1,iu=0,IT=0;function Sn(){throw Error(ae(321))}function b0(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ji(n[t],e[t]))return!1;return!0}function R0(n,e,t,i,r,s){if(fo=s,Ht=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,zc.current=n===null||n.memoizedState===null?kT:BT,n=t(i,r),Dl){s=0;do{if(Dl=!1,iu=0,25<=s)throw Error(ae(301));s+=1,cn=sn=null,e.updateQueue=null,zc.current=zT,n=t(i,r)}while(Dl)}if(zc.current=Ef,e=sn!==null&&sn.next!==null,fo=0,cn=sn=Ht=null,wf=!1,e)throw Error(ae(300));return n}function C0(){var n=iu!==0;return iu=0,n}function sr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Ht.memoizedState=cn=n:cn=cn.next=n,cn}function Ni(){if(sn===null){var n=Ht.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var e=cn===null?Ht.memoizedState:cn.next;if(e!==null)cn=e,sn=n;else{if(n===null)throw Error(ae(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},cn===null?Ht.memoizedState=cn=n:cn=cn.next=n}return cn}function ru(n,e){return typeof e=="function"?e(n):e}function td(n){var e=Ni(),t=e.queue;if(t===null)throw Error(ae(311));t.lastRenderedReducer=n;var i=sn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((fo&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ht.lanes|=c,ho|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ji(i,e.memoizedState)||(Vn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ht.lanes|=s,ho|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function nd(n){var e=Ni(),t=e.queue;if(t===null)throw Error(ae(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ji(s,e.memoizedState)||(Vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function R1(){}function C1(n,e){var t=Ht,i=Ni(),r=e(),s=!Ji(i.memoizedState,r);if(s&&(i.memoizedState=r,Vn=!0),i=i.queue,P0(D1.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||cn!==null&&cn.memoizedState.tag&1){if(t.flags|=2048,su(9,L1.bind(null,t,i,r,e),void 0,null),fn===null)throw Error(ae(349));fo&30||P1(t,e,r)}return r}function P1(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ht.updateQueue,e===null?(e={lastEffect:null,stores:null},Ht.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function L1(n,e,t,i){e.value=t,e.getSnapshot=i,N1(e)&&I1(n)}function D1(n,e,t){return t(function(){N1(e)&&I1(n)})}function N1(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ji(n,t)}catch{return!0}}function I1(n){var e=zr(n,1);e!==null&&Ki(e,n,1,-1)}function q_(n){var e=sr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ru,lastRenderedState:n},e.queue=n,n=n.dispatch=OT.bind(null,Ht,n),[e.memoizedState,n]}function su(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ht.updateQueue,e===null?(e={lastEffect:null,stores:null},Ht.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function U1(){return Ni().memoizedState}function Hc(n,e,t,i){var r=sr();Ht.flags|=n,r.memoizedState=su(1|e,t,void 0,i===void 0?null:i)}function ih(n,e,t,i){var r=Ni();i=i===void 0?null:i;var s=void 0;if(sn!==null){var o=sn.memoizedState;if(s=o.destroy,i!==null&&b0(i,o.deps)){r.memoizedState=su(e,t,s,i);return}}Ht.flags|=n,r.memoizedState=su(1|e,t,s,i)}function $_(n,e){return Hc(8390656,8,n,e)}function P0(n,e){return ih(2048,8,n,e)}function F1(n,e){return ih(4,2,n,e)}function O1(n,e){return ih(4,4,n,e)}function k1(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function B1(n,e,t){return t=t!=null?t.concat([n]):null,ih(4,4,k1.bind(null,e,n),t)}function L0(){}function z1(n,e){var t=Ni();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&b0(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function H1(n,e){var t=Ni();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&b0(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function G1(n,e,t){return fo&21?(Ji(t,e)||(t=qy(),Ht.lanes|=t,ho|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Vn=!0),n.memoizedState=t)}function UT(n,e){var t=yt;yt=t!==0&&4>t?t:4,n(!0);var i=ed.transition;ed.transition={};try{n(!1),e()}finally{yt=t,ed.transition=i}}function V1(){return Ni().memoizedState}function FT(n,e,t){var i=Ss(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},W1(n))X1(e,t);else if(t=T1(n,e,t,i),t!==null){var r=On();Ki(t,n,i,r),Y1(t,e,i)}}function OT(n,e,t){var i=Ss(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(W1(n))X1(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ji(a,o)){var l=e.interleaved;l===null?(r.next=r,M0(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=T1(n,e,r,i),t!==null&&(r=On(),Ki(t,n,i,r),Y1(t,e,i))}}function W1(n){var e=n.alternate;return n===Ht||e!==null&&e===Ht}function X1(n,e){Dl=wf=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Y1(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,l0(n,t)}}var Ef={readContext:Di,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},kT={readContext:Di,useCallback:function(n,e){return sr().memoizedState=[n,e===void 0?null:e],n},useContext:Di,useEffect:$_,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Hc(4194308,4,k1.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Hc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Hc(4,2,n,e)},useMemo:function(n,e){var t=sr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=sr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=FT.bind(null,Ht,n),[i.memoizedState,n]},useRef:function(n){var e=sr();return n={current:n},e.memoizedState=n},useState:q_,useDebugValue:L0,useDeferredValue:function(n){return sr().memoizedState=n},useTransition:function(){var n=q_(!1),e=n[0];return n=UT.bind(null,n[1]),sr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ht,r=sr();if(Nt){if(t===void 0)throw Error(ae(407));t=t()}else{if(t=e(),fn===null)throw Error(ae(349));fo&30||P1(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,$_(D1.bind(null,i,s,n),[n]),i.flags|=2048,su(9,L1.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=sr(),e=fn.identifierPrefix;if(Nt){var t=Lr,i=Pr;t=(i&~(1<<32-$i(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=iu++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=IT++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},BT={readContext:Di,useCallback:z1,useContext:Di,useEffect:P0,useImperativeHandle:B1,useInsertionEffect:F1,useLayoutEffect:O1,useMemo:H1,useReducer:td,useRef:U1,useState:function(){return td(ru)},useDebugValue:L0,useDeferredValue:function(n){var e=Ni();return G1(e,sn.memoizedState,n)},useTransition:function(){var n=td(ru)[0],e=Ni().memoizedState;return[n,e]},useMutableSource:R1,useSyncExternalStore:C1,useId:V1,unstable_isNewReconciler:!1},zT={readContext:Di,useCallback:z1,useContext:Di,useEffect:P0,useImperativeHandle:B1,useInsertionEffect:F1,useLayoutEffect:O1,useMemo:H1,useReducer:nd,useRef:U1,useState:function(){return nd(ru)},useDebugValue:L0,useDeferredValue:function(n){var e=Ni();return sn===null?e.memoizedState=n:G1(e,sn.memoizedState,n)},useTransition:function(){var n=nd(ru)[0],e=Ni().memoizedState;return[n,e]},useMutableSource:R1,useSyncExternalStore:C1,useId:V1,unstable_isNewReconciler:!1};function Gi(n,e){if(n&&n.defaultProps){e=Gt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function bp(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Gt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var rh={isMounted:function(n){return(n=n._reactInternals)?So(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=On(),r=Ss(n),s=Ur(i,r);s.payload=e,t!=null&&(s.callback=t),e=xs(n,s,r),e!==null&&(Ki(e,n,r,i),Bc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=On(),r=Ss(n),s=Ur(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=xs(n,s,r),e!==null&&(Ki(e,n,r,i),Bc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=On(),i=Ss(n),r=Ur(t,i);r.tag=2,e!=null&&(r.callback=e),e=xs(n,r,i),e!==null&&(Ki(e,n,i,t),Bc(e,n,i))}};function K_(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Jl(t,i)||!Jl(r,s):!0}function q1(n,e,t){var i=!1,r=As,s=e.contextType;return typeof s=="object"&&s!==null?s=Di(s):(r=Yn(e)?uo:Ln.current,i=e.contextTypes,s=(i=i!=null)?xa(n,r):As),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=rh,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Z_(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&rh.enqueueReplaceState(e,e.state,null)}function Rp(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},w0(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Di(s):(s=Yn(e)?uo:Ln.current,r.context=xa(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(bp(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&rh.enqueueReplaceState(r,r.state,null),Sf(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function wa(n,e){try{var t="",i=e;do t+=pE(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function id(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Cp(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var HT=typeof WeakMap=="function"?WeakMap:Map;function $1(n,e,t){t=Ur(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Af||(Af=!0,Bp=i),Cp(n,e)},t}function K1(n,e,t){t=Ur(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Cp(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Cp(n,e),typeof i!="function"&&(ys===null?ys=new Set([this]):ys.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function J_(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new HT;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=t2.bind(null,n,e,t),e.then(n,n))}function j_(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Q_(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=Ur(-1,1),e.tag=2,xs(t,e,1))),t.lanes|=1),n)}var GT=qr.ReactCurrentOwner,Vn=!1;function Un(n,e,t,i){e.child=n===null?E1(e,null,t,i):Sa(e,n.child,t,i)}function ev(n,e,t,i,r){t=t.render;var s=e.ref;return ha(e,r),i=R0(n,e,t,i,s,r),t=C0(),n!==null&&!Vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Hr(n,e,r)):(Nt&&t&&g0(e),e.flags|=1,Un(n,e,i,r),e.child)}function tv(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!B0(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Z1(n,e,s,i,r)):(n=Xc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Jl,t(o,i)&&n.ref===e.ref)return Hr(n,e,r)}return e.flags|=1,n=Ms(s,i),n.ref=e.ref,n.return=e,e.child=n}function Z1(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Jl(s,i)&&n.ref===e.ref)if(Vn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Vn=!0);else return e.lanes=n.lanes,Hr(n,e,r)}return Pp(n,e,t,i,r)}function J1(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},bt(sa,si),si|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,bt(sa,si),si|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,bt(sa,si),si|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,bt(sa,si),si|=i;return Un(n,e,r,t),e.child}function j1(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Pp(n,e,t,i,r){var s=Yn(t)?uo:Ln.current;return s=xa(e,s),ha(e,r),t=R0(n,e,t,i,s,r),i=C0(),n!==null&&!Vn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Hr(n,e,r)):(Nt&&i&&g0(e),e.flags|=1,Un(n,e,t,r),e.child)}function nv(n,e,t,i,r){if(Yn(t)){var s=!0;gf(e)}else s=!1;if(ha(e,r),e.stateNode===null)Gc(n,e),q1(e,t,i),Rp(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=Di(u):(u=Yn(t)?uo:Ln.current,u=xa(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Z_(e,o,i,u),ss=!1;var f=e.memoizedState;o.state=f,Sf(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Xn.current||ss?(typeof c=="function"&&(bp(e,t,c,i),l=e.memoizedState),(a=ss||K_(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,A1(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Gi(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Di(l):(l=Yn(t)?uo:Ln.current,l=xa(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&Z_(e,o,i,l),ss=!1,f=e.memoizedState,o.state=f,Sf(e,i,o,r);var m=e.memoizedState;a!==h||f!==m||Xn.current||ss?(typeof p=="function"&&(bp(e,t,p,i),m=e.memoizedState),(u=ss||K_(e,t,u,i,f,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Lp(n,e,t,i,s,r)}function Lp(n,e,t,i,r,s){j1(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&H_(e,t,!1),Hr(n,e,s);i=e.stateNode,GT.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Sa(e,n.child,null,s),e.child=Sa(e,null,a,s)):Un(n,e,a,s),e.memoizedState=i.state,r&&H_(e,t,!0),e.child}function Q1(n){var e=n.stateNode;e.pendingContext?z_(n,e.pendingContext,e.pendingContext!==e.context):e.context&&z_(n,e.context,!1),E0(n,e.containerInfo)}function iv(n,e,t,i,r){return ya(),v0(r),e.flags|=256,Un(n,e,t,i),e.child}var Dp={dehydrated:null,treeContext:null,retryLane:0};function Np(n){return{baseLanes:n,cachePool:null,transitions:null}}function eS(n,e,t){var i=e.pendingProps,r=Ot.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),bt(Ot,r&1),n===null)return Tp(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=ah(o,i,0,null),n=no(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Np(t),e.memoizedState=Dp,n):D0(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return VT(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Ms(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Ms(a,s):(s=no(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Np(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Dp,i}return s=n.child,n=s.sibling,i=Ms(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function D0(n,e){return e=ah({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function $u(n,e,t,i){return i!==null&&v0(i),Sa(e,n.child,null,t),n=D0(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function VT(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=id(Error(ae(422))),$u(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=ah({mode:"visible",children:i.children},r,0,null),s=no(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Sa(e,n.child,null,o),e.child.memoizedState=Np(o),e.memoizedState=Dp,s);if(!(e.mode&1))return $u(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ae(419)),i=id(s,i,void 0),$u(n,e,o,i)}if(a=(o&n.childLanes)!==0,Vn||a){if(i=fn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,zr(n,r),Ki(i,n,r,-1))}return k0(),i=id(Error(ae(421))),$u(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=n2.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,fi=vs(r.nextSibling),pi=e,Nt=!0,Wi=null,n!==null&&(Ti[Ai++]=Pr,Ti[Ai++]=Lr,Ti[Ai++]=co,Pr=n.id,Lr=n.overflow,co=e),e=D0(e,i.children),e.flags|=4096,e)}function rv(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Ap(n.return,e,t)}function rd(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function tS(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Un(n,e,i.children,t),i=Ot.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&rv(n,t,e);else if(n.tag===19)rv(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(bt(Ot,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Mf(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),rd(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Mf(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}rd(e,!0,t,null,s);break;case"together":rd(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Gc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Hr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ho|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ae(153));if(e.child!==null){for(n=e.child,t=Ms(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Ms(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function WT(n,e,t){switch(e.tag){case 3:Q1(e),ya();break;case 5:b1(e);break;case 1:Yn(e.type)&&gf(e);break;case 4:E0(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;bt(xf,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(bt(Ot,Ot.current&1),e.flags|=128,null):t&e.child.childLanes?eS(n,e,t):(bt(Ot,Ot.current&1),n=Hr(n,e,t),n!==null?n.sibling:null);bt(Ot,Ot.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return tS(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),bt(Ot,Ot.current),i)break;return null;case 22:case 23:return e.lanes=0,J1(n,e,t)}return Hr(n,e,t)}var nS,Ip,iS,rS;nS=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ip=function(){};iS=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Qs(pr.current);var s=null;switch(t){case"input":r=np(n,r),i=np(n,i),s=[];break;case"select":r=Gt({},r,{value:void 0}),i=Gt({},i,{value:void 0}),s=[];break;case"textarea":r=sp(n,r),i=sp(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=pf)}ap(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Wl.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Wl.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Pt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};rS=function(n,e,t,i){t!==i&&(e.flags|=4)};function tl(n,e){if(!Nt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Mn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function XT(n,e,t){var i=e.pendingProps;switch(_0(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(e),null;case 1:return Yn(e.type)&&mf(),Mn(e),null;case 3:return i=e.stateNode,Ma(),Lt(Xn),Lt(Ln),A0(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Yu(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Wi!==null&&(Gp(Wi),Wi=null))),Ip(n,e),Mn(e),null;case 5:T0(e);var r=Qs(nu.current);if(t=e.type,n!==null&&e.stateNode!=null)iS(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ae(166));return Mn(e),null}if(n=Qs(pr.current),Yu(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[lr]=e,i[eu]=s,n=(e.mode&1)!==0,t){case"dialog":Pt("cancel",i),Pt("close",i);break;case"iframe":case"object":case"embed":Pt("load",i);break;case"video":case"audio":for(r=0;r<Sl.length;r++)Pt(Sl[r],i);break;case"source":Pt("error",i);break;case"img":case"image":case"link":Pt("error",i),Pt("load",i);break;case"details":Pt("toggle",i);break;case"input":d_(i,s),Pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Pt("invalid",i);break;case"textarea":m_(i,s),Pt("invalid",i)}ap(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Xu(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Xu(i.textContent,a,n),r=["children",""+a]):Wl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Pt("scroll",i)}switch(t){case"input":Ou(i),p_(i,s,!0);break;case"textarea":Ou(i),g_(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=pf)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Dy(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[lr]=e,n[eu]=i,nS(n,e,!1,!1),e.stateNode=n;e:{switch(o=lp(t,i),t){case"dialog":Pt("cancel",n),Pt("close",n),r=i;break;case"iframe":case"object":case"embed":Pt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Sl.length;r++)Pt(Sl[r],n);r=i;break;case"source":Pt("error",n),r=i;break;case"img":case"image":case"link":Pt("error",n),Pt("load",n),r=i;break;case"details":Pt("toggle",n),r=i;break;case"input":d_(n,i),r=np(n,i),Pt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Gt({},i,{value:void 0}),Pt("invalid",n);break;case"textarea":m_(n,i),r=sp(n,i),Pt("invalid",n);break;default:r=i}ap(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Uy(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Ny(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Xl(n,l):typeof l=="number"&&Xl(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Wl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Pt("scroll",n):l!=null&&n0(n,s,l,o))}switch(t){case"input":Ou(n),p_(n,i,!1);break;case"textarea":Ou(n),g_(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Ts(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?la(n,!!i.multiple,s,!1):i.defaultValue!=null&&la(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=pf)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Mn(e),null;case 6:if(n&&e.stateNode!=null)rS(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ae(166));if(t=Qs(nu.current),Qs(pr.current),Yu(e)){if(i=e.stateNode,t=e.memoizedProps,i[lr]=e,(s=i.nodeValue!==t)&&(n=pi,n!==null))switch(n.tag){case 3:Xu(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Xu(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[lr]=e,e.stateNode=i}return Mn(e),null;case 13:if(Lt(Ot),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Nt&&fi!==null&&e.mode&1&&!(e.flags&128))M1(),ya(),e.flags|=98560,s=!1;else if(s=Yu(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ae(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ae(317));s[lr]=e}else ya(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Mn(e),s=!1}else Wi!==null&&(Gp(Wi),Wi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ot.current&1?on===0&&(on=3):k0())),e.updateQueue!==null&&(e.flags|=4),Mn(e),null);case 4:return Ma(),Ip(n,e),n===null&&jl(e.stateNode.containerInfo),Mn(e),null;case 10:return S0(e.type._context),Mn(e),null;case 17:return Yn(e.type)&&mf(),Mn(e),null;case 19:if(Lt(Ot),s=e.memoizedState,s===null)return Mn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)tl(s,!1);else{if(on!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Mf(n),o!==null){for(e.flags|=128,tl(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return bt(Ot,Ot.current&1|2),e.child}n=n.sibling}s.tail!==null&&Kt()>Ea&&(e.flags|=128,i=!0,tl(s,!1),e.lanes=4194304)}else{if(!i)if(n=Mf(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),tl(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Nt)return Mn(e),null}else 2*Kt()-s.renderingStartTime>Ea&&t!==1073741824&&(e.flags|=128,i=!0,tl(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Kt(),e.sibling=null,t=Ot.current,bt(Ot,i?t&1|2:t&1),e):(Mn(e),null);case 22:case 23:return O0(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?si&1073741824&&(Mn(e),e.subtreeFlags&6&&(e.flags|=8192)):Mn(e),null;case 24:return null;case 25:return null}throw Error(ae(156,e.tag))}function YT(n,e){switch(_0(e),e.tag){case 1:return Yn(e.type)&&mf(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ma(),Lt(Xn),Lt(Ln),A0(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return T0(e),null;case 13:if(Lt(Ot),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ae(340));ya()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Lt(Ot),null;case 4:return Ma(),null;case 10:return S0(e.type._context),null;case 22:case 23:return O0(),null;case 24:return null;default:return null}}var Ku=!1,Tn=!1,qT=typeof WeakSet=="function"?WeakSet:Set,Re=null;function ra(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Xt(n,e,i)}else t.current=null}function Up(n,e,t){try{t()}catch(i){Xt(n,e,i)}}var sv=!1;function $T(n,e){if(vp=ff,n=u1(),m0(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var p;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(xp={focusedElem:n,selectionRange:t},ff=!1,Re=e;Re!==null;)if(e=Re,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Re=n;else for(;Re!==null;){e=Re;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var x=m.memoizedProps,_=m.memoizedState,d=e.stateNode,v=d.getSnapshotBeforeUpdate(e.elementType===e.type?x:Gi(e.type,x),_);d.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ae(163))}}catch(w){Xt(e,e.return,w)}if(n=e.sibling,n!==null){n.return=e.return,Re=n;break}Re=e.return}return m=sv,sv=!1,m}function Nl(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Up(e,t,s)}r=r.next}while(r!==i)}}function sh(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Fp(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function sS(n){var e=n.alternate;e!==null&&(n.alternate=null,sS(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[lr],delete e[eu],delete e[Mp],delete e[PT],delete e[LT])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function oS(n){return n.tag===5||n.tag===3||n.tag===4}function ov(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||oS(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Op(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=pf));else if(i!==4&&(n=n.child,n!==null))for(Op(n,e,t),n=n.sibling;n!==null;)Op(n,e,t),n=n.sibling}function kp(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(kp(n,e,t),n=n.sibling;n!==null;)kp(n,e,t),n=n.sibling}var pn=null,Vi=!1;function jr(n,e,t){for(t=t.child;t!==null;)aS(n,e,t),t=t.sibling}function aS(n,e,t){if(dr&&typeof dr.onCommitFiberUnmount=="function")try{dr.onCommitFiberUnmount(Jf,t)}catch{}switch(t.tag){case 5:Tn||ra(t,e);case 6:var i=pn,r=Vi;pn=null,jr(n,e,t),pn=i,Vi=r,pn!==null&&(Vi?(n=pn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):pn.removeChild(t.stateNode));break;case 18:pn!==null&&(Vi?(n=pn,t=t.stateNode,n.nodeType===8?Jh(n.parentNode,t):n.nodeType===1&&Jh(n,t),Kl(n)):Jh(pn,t.stateNode));break;case 4:i=pn,r=Vi,pn=t.stateNode.containerInfo,Vi=!0,jr(n,e,t),pn=i,Vi=r;break;case 0:case 11:case 14:case 15:if(!Tn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Up(t,e,o),r=r.next}while(r!==i)}jr(n,e,t);break;case 1:if(!Tn&&(ra(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Xt(t,e,a)}jr(n,e,t);break;case 21:jr(n,e,t);break;case 22:t.mode&1?(Tn=(i=Tn)||t.memoizedState!==null,jr(n,e,t),Tn=i):jr(n,e,t);break;default:jr(n,e,t)}}function av(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new qT),e.forEach(function(i){var r=i2.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Fi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:pn=a.stateNode,Vi=!1;break e;case 3:pn=a.stateNode.containerInfo,Vi=!0;break e;case 4:pn=a.stateNode.containerInfo,Vi=!0;break e}a=a.return}if(pn===null)throw Error(ae(160));aS(s,o,r),pn=null,Vi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Xt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)lS(e,n),e=e.sibling}function lS(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Fi(e,n),er(n),i&4){try{Nl(3,n,n.return),sh(3,n)}catch(x){Xt(n,n.return,x)}try{Nl(5,n,n.return)}catch(x){Xt(n,n.return,x)}}break;case 1:Fi(e,n),er(n),i&512&&t!==null&&ra(t,t.return);break;case 5:if(Fi(e,n),er(n),i&512&&t!==null&&ra(t,t.return),n.flags&32){var r=n.stateNode;try{Xl(r,"")}catch(x){Xt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Py(r,s),lp(a,o);var u=lp(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?Uy(r,h):c==="dangerouslySetInnerHTML"?Ny(r,h):c==="children"?Xl(r,h):n0(r,c,h,u)}switch(a){case"input":ip(r,s);break;case"textarea":Ly(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?la(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?la(r,!!s.multiple,s.defaultValue,!0):la(r,!!s.multiple,s.multiple?[]:"",!1))}r[eu]=s}catch(x){Xt(n,n.return,x)}}break;case 6:if(Fi(e,n),er(n),i&4){if(n.stateNode===null)throw Error(ae(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Xt(n,n.return,x)}}break;case 3:if(Fi(e,n),er(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Kl(e.containerInfo)}catch(x){Xt(n,n.return,x)}break;case 4:Fi(e,n),er(n);break;case 13:Fi(e,n),er(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(U0=Kt())),i&4&&av(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Tn=(u=Tn)||c,Fi(e,n),Tn=u):Fi(e,n),er(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Re=n,c=n.child;c!==null;){for(h=Re=c;Re!==null;){switch(f=Re,p=f.child,f.tag){case 0:case 11:case 14:case 15:Nl(4,f,f.return);break;case 1:ra(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(x){Xt(i,t,x)}}break;case 5:ra(f,f.return);break;case 22:if(f.memoizedState!==null){uv(h);continue}}p!==null?(p.return=f,Re=p):uv(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Iy("display",o))}catch(x){Xt(n,n.return,x)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(x){Xt(n,n.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Fi(e,n),er(n),i&4&&av(n);break;case 21:break;default:Fi(e,n),er(n)}}function er(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(oS(t)){var i=t;break e}t=t.return}throw Error(ae(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Xl(r,""),i.flags&=-33);var s=ov(n);kp(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=ov(n);Op(n,a,o);break;default:throw Error(ae(161))}}catch(l){Xt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function KT(n,e,t){Re=n,uS(n)}function uS(n,e,t){for(var i=(n.mode&1)!==0;Re!==null;){var r=Re,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ku;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Tn;a=Ku;var u=Tn;if(Ku=o,(Tn=l)&&!u)for(Re=r;Re!==null;)o=Re,l=o.child,o.tag===22&&o.memoizedState!==null?cv(r):l!==null?(l.return=o,Re=l):cv(r);for(;s!==null;)Re=s,uS(s),s=s.sibling;Re=r,Ku=a,Tn=u}lv(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Re=s):lv(n)}}function lv(n){for(;Re!==null;){var e=Re;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Tn||sh(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Tn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Gi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Y_(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Y_(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Kl(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ae(163))}Tn||e.flags&512&&Fp(e)}catch(f){Xt(e,e.return,f)}}if(e===n){Re=null;break}if(t=e.sibling,t!==null){t.return=e.return,Re=t;break}Re=e.return}}function uv(n){for(;Re!==null;){var e=Re;if(e===n){Re=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Re=t;break}Re=e.return}}function cv(n){for(;Re!==null;){var e=Re;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{sh(4,e)}catch(l){Xt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Xt(e,r,l)}}var s=e.return;try{Fp(e)}catch(l){Xt(e,s,l)}break;case 5:var o=e.return;try{Fp(e)}catch(l){Xt(e,o,l)}}}catch(l){Xt(e,e.return,l)}if(e===n){Re=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Re=a;break}Re=e.return}}var ZT=Math.ceil,Tf=qr.ReactCurrentDispatcher,N0=qr.ReactCurrentOwner,Li=qr.ReactCurrentBatchConfig,mt=0,fn=null,en=null,gn=0,si=0,sa=Is(0),on=0,ou=null,ho=0,oh=0,I0=0,Il=null,zn=null,U0=0,Ea=1/0,wr=null,Af=!1,Bp=null,ys=null,Zu=!1,cs=null,bf=0,Ul=0,zp=null,Vc=-1,Wc=0;function On(){return mt&6?Kt():Vc!==-1?Vc:Vc=Kt()}function Ss(n){return n.mode&1?mt&2&&gn!==0?gn&-gn:NT.transition!==null?(Wc===0&&(Wc=qy()),Wc):(n=yt,n!==0||(n=window.event,n=n===void 0?16:e1(n.type)),n):1}function Ki(n,e,t,i){if(50<Ul)throw Ul=0,zp=null,Error(ae(185));bu(n,t,i),(!(mt&2)||n!==fn)&&(n===fn&&(!(mt&2)&&(oh|=t),on===4&&as(n,gn)),qn(n,i),t===1&&mt===0&&!(e.mode&1)&&(Ea=Kt()+500,nh&&Us()))}function qn(n,e){var t=n.callbackNode;NE(n,e);var i=cf(n,n===fn?gn:0);if(i===0)t!==null&&x_(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&x_(t),e===1)n.tag===0?DT(fv.bind(null,n)):x1(fv.bind(null,n)),RT(function(){!(mt&6)&&Us()}),t=null;else{switch($y(i)){case 1:t=a0;break;case 4:t=Xy;break;case 16:t=uf;break;case 536870912:t=Yy;break;default:t=uf}t=_S(t,cS.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function cS(n,e){if(Vc=-1,Wc=0,mt&6)throw Error(ae(327));var t=n.callbackNode;if(da()&&n.callbackNode!==t)return null;var i=cf(n,n===fn?gn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Rf(n,i);else{e=i;var r=mt;mt|=2;var s=hS();(fn!==n||gn!==e)&&(wr=null,Ea=Kt()+500,to(n,e));do try{QT();break}catch(a){fS(n,a)}while(!0);y0(),Tf.current=s,mt=r,en!==null?e=0:(fn=null,gn=0,e=on)}if(e!==0){if(e===2&&(r=dp(n),r!==0&&(i=r,e=Hp(n,r))),e===1)throw t=ou,to(n,0),as(n,i),qn(n,Kt()),t;if(e===6)as(n,i);else{if(r=n.current.alternate,!(i&30)&&!JT(r)&&(e=Rf(n,i),e===2&&(s=dp(n),s!==0&&(i=s,e=Hp(n,s))),e===1))throw t=ou,to(n,0),as(n,i),qn(n,Kt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ae(345));case 2:$s(n,zn,wr);break;case 3:if(as(n,i),(i&130023424)===i&&(e=U0+500-Kt(),10<e)){if(cf(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){On(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Sp($s.bind(null,n,zn,wr),e);break}$s(n,zn,wr);break;case 4:if(as(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-$i(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*ZT(i/1960))-i,10<i){n.timeoutHandle=Sp($s.bind(null,n,zn,wr),i);break}$s(n,zn,wr);break;case 5:$s(n,zn,wr);break;default:throw Error(ae(329))}}}return qn(n,Kt()),n.callbackNode===t?cS.bind(null,n):null}function Hp(n,e){var t=Il;return n.current.memoizedState.isDehydrated&&(to(n,e).flags|=256),n=Rf(n,e),n!==2&&(e=zn,zn=t,e!==null&&Gp(e)),n}function Gp(n){zn===null?zn=n:zn.push.apply(zn,n)}function JT(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ji(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function as(n,e){for(e&=~I0,e&=~oh,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-$i(e),i=1<<t;n[t]=-1,e&=~i}}function fv(n){if(mt&6)throw Error(ae(327));da();var e=cf(n,0);if(!(e&1))return qn(n,Kt()),null;var t=Rf(n,e);if(n.tag!==0&&t===2){var i=dp(n);i!==0&&(e=i,t=Hp(n,i))}if(t===1)throw t=ou,to(n,0),as(n,e),qn(n,Kt()),t;if(t===6)throw Error(ae(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,$s(n,zn,wr),qn(n,Kt()),null}function F0(n,e){var t=mt;mt|=1;try{return n(e)}finally{mt=t,mt===0&&(Ea=Kt()+500,nh&&Us())}}function po(n){cs!==null&&cs.tag===0&&!(mt&6)&&da();var e=mt;mt|=1;var t=Li.transition,i=yt;try{if(Li.transition=null,yt=1,n)return n()}finally{yt=i,Li.transition=t,mt=e,!(mt&6)&&Us()}}function O0(){si=sa.current,Lt(sa)}function to(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,bT(t)),en!==null)for(t=en.return;t!==null;){var i=t;switch(_0(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&mf();break;case 3:Ma(),Lt(Xn),Lt(Ln),A0();break;case 5:T0(i);break;case 4:Ma();break;case 13:Lt(Ot);break;case 19:Lt(Ot);break;case 10:S0(i.type._context);break;case 22:case 23:O0()}t=t.return}if(fn=n,en=n=Ms(n.current,null),gn=si=e,on=0,ou=null,I0=oh=ho=0,zn=Il=null,js!==null){for(e=0;e<js.length;e++)if(t=js[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}js=null}return n}function fS(n,e){do{var t=en;try{if(y0(),zc.current=Ef,wf){for(var i=Ht.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}wf=!1}if(fo=0,cn=sn=Ht=null,Dl=!1,iu=0,N0.current=null,t===null||t.return===null){on=1,ou=e,en=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=gn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=j_(o);if(p!==null){p.flags&=-257,Q_(p,o,a,s,e),p.mode&1&&J_(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var x=new Set;x.add(l),e.updateQueue=x}else m.add(l);break e}else{if(!(e&1)){J_(s,u,e),k0();break e}l=Error(ae(426))}}else if(Nt&&a.mode&1){var _=j_(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),Q_(_,o,a,s,e),v0(wa(l,a));break e}}s=l=wa(l,a),on!==4&&(on=2),Il===null?Il=[s]:Il.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=$1(s,l,e);X_(s,d);break e;case 1:a=l;var v=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(ys===null||!ys.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var w=K1(s,a,e);X_(s,w);break e}}s=s.return}while(s!==null)}pS(t)}catch(E){e=E,en===t&&t!==null&&(en=t=t.return);continue}break}while(!0)}function hS(){var n=Tf.current;return Tf.current=Ef,n===null?Ef:n}function k0(){(on===0||on===3||on===2)&&(on=4),fn===null||!(ho&268435455)&&!(oh&268435455)||as(fn,gn)}function Rf(n,e){var t=mt;mt|=2;var i=hS();(fn!==n||gn!==e)&&(wr=null,to(n,e));do try{jT();break}catch(r){fS(n,r)}while(!0);if(y0(),mt=t,Tf.current=i,en!==null)throw Error(ae(261));return fn=null,gn=0,on}function jT(){for(;en!==null;)dS(en)}function QT(){for(;en!==null&&!EE();)dS(en)}function dS(n){var e=gS(n.alternate,n,si);n.memoizedProps=n.pendingProps,e===null?pS(n):en=e,N0.current=null}function pS(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=YT(t,e),t!==null){t.flags&=32767,en=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{on=6,en=null;return}}else if(t=XT(t,e,si),t!==null){en=t;return}if(e=e.sibling,e!==null){en=e;return}en=e=n}while(e!==null);on===0&&(on=5)}function $s(n,e,t){var i=yt,r=Li.transition;try{Li.transition=null,yt=1,e2(n,e,t,i)}finally{Li.transition=r,yt=i}return null}function e2(n,e,t,i){do da();while(cs!==null);if(mt&6)throw Error(ae(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ae(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(IE(n,s),n===fn&&(en=fn=null,gn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Zu||(Zu=!0,_S(uf,function(){return da(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Li.transition,Li.transition=null;var o=yt;yt=1;var a=mt;mt|=4,N0.current=null,$T(n,t),lS(t,n),yT(xp),ff=!!vp,xp=vp=null,n.current=t,KT(t),TE(),mt=a,yt=o,Li.transition=s}else n.current=t;if(Zu&&(Zu=!1,cs=n,bf=r),s=n.pendingLanes,s===0&&(ys=null),RE(t.stateNode),qn(n,Kt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Af)throw Af=!1,n=Bp,Bp=null,n;return bf&1&&n.tag!==0&&da(),s=n.pendingLanes,s&1?n===zp?Ul++:(Ul=0,zp=n):Ul=0,Us(),null}function da(){if(cs!==null){var n=$y(bf),e=Li.transition,t=yt;try{if(Li.transition=null,yt=16>n?16:n,cs===null)var i=!1;else{if(n=cs,cs=null,bf=0,mt&6)throw Error(ae(331));var r=mt;for(mt|=4,Re=n.current;Re!==null;){var s=Re,o=s.child;if(Re.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Re=u;Re!==null;){var c=Re;switch(c.tag){case 0:case 11:case 15:Nl(8,c,s)}var h=c.child;if(h!==null)h.return=c,Re=h;else for(;Re!==null;){c=Re;var f=c.sibling,p=c.return;if(sS(c),c===u){Re=null;break}if(f!==null){f.return=p,Re=f;break}Re=p}}}var m=s.alternate;if(m!==null){var x=m.child;if(x!==null){m.child=null;do{var _=x.sibling;x.sibling=null,x=_}while(x!==null)}}Re=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Re=o;else e:for(;Re!==null;){if(s=Re,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Nl(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Re=d;break e}Re=s.return}}var v=n.current;for(Re=v;Re!==null;){o=Re;var S=o.child;if(o.subtreeFlags&2064&&S!==null)S.return=o,Re=S;else e:for(o=v;Re!==null;){if(a=Re,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:sh(9,a)}}catch(E){Xt(a,a.return,E)}if(a===o){Re=null;break e}var w=a.sibling;if(w!==null){w.return=a.return,Re=w;break e}Re=a.return}}if(mt=r,Us(),dr&&typeof dr.onPostCommitFiberRoot=="function")try{dr.onPostCommitFiberRoot(Jf,n)}catch{}i=!0}return i}finally{yt=t,Li.transition=e}}return!1}function hv(n,e,t){e=wa(t,e),e=$1(n,e,1),n=xs(n,e,1),e=On(),n!==null&&(bu(n,1,e),qn(n,e))}function Xt(n,e,t){if(n.tag===3)hv(n,n,t);else for(;e!==null;){if(e.tag===3){hv(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ys===null||!ys.has(i))){n=wa(t,n),n=K1(e,n,1),e=xs(e,n,1),n=On(),e!==null&&(bu(e,1,n),qn(e,n));break}}e=e.return}}function t2(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=On(),n.pingedLanes|=n.suspendedLanes&t,fn===n&&(gn&t)===t&&(on===4||on===3&&(gn&130023424)===gn&&500>Kt()-U0?to(n,0):I0|=t),qn(n,e)}function mS(n,e){e===0&&(n.mode&1?(e=zu,zu<<=1,!(zu&130023424)&&(zu=4194304)):e=1);var t=On();n=zr(n,e),n!==null&&(bu(n,e,t),qn(n,t))}function n2(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),mS(n,t)}function i2(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ae(314))}i!==null&&i.delete(e),mS(n,t)}var gS;gS=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Xn.current)Vn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Vn=!1,WT(n,e,t);Vn=!!(n.flags&131072)}else Vn=!1,Nt&&e.flags&1048576&&y1(e,vf,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Gc(n,e),n=e.pendingProps;var r=xa(e,Ln.current);ha(e,t),r=R0(null,e,i,n,r,t);var s=C0();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Yn(i)?(s=!0,gf(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,w0(e),r.updater=rh,e.stateNode=r,r._reactInternals=e,Rp(e,i,n,t),e=Lp(null,e,i,!0,s,t)):(e.tag=0,Nt&&s&&g0(e),Un(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Gc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=s2(i),n=Gi(i,n),r){case 0:e=Pp(null,e,i,n,t);break e;case 1:e=nv(null,e,i,n,t);break e;case 11:e=ev(null,e,i,n,t);break e;case 14:e=tv(null,e,i,Gi(i.type,n),t);break e}throw Error(ae(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Gi(i,r),Pp(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Gi(i,r),nv(n,e,i,r,t);case 3:e:{if(Q1(e),n===null)throw Error(ae(387));i=e.pendingProps,s=e.memoizedState,r=s.element,A1(n,e),Sf(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=wa(Error(ae(423)),e),e=iv(n,e,i,t,r);break e}else if(i!==r){r=wa(Error(ae(424)),e),e=iv(n,e,i,t,r);break e}else for(fi=vs(e.stateNode.containerInfo.firstChild),pi=e,Nt=!0,Wi=null,t=E1(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(ya(),i===r){e=Hr(n,e,t);break e}Un(n,e,i,t)}e=e.child}return e;case 5:return b1(e),n===null&&Tp(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,yp(i,r)?o=null:s!==null&&yp(i,s)&&(e.flags|=32),j1(n,e),Un(n,e,o,t),e.child;case 6:return n===null&&Tp(e),null;case 13:return eS(n,e,t);case 4:return E0(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Sa(e,null,i,t):Un(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Gi(i,r),ev(n,e,i,r,t);case 7:return Un(n,e,e.pendingProps,t),e.child;case 8:return Un(n,e,e.pendingProps.children,t),e.child;case 12:return Un(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,bt(xf,i._currentValue),i._currentValue=o,s!==null)if(Ji(s.value,o)){if(s.children===r.children&&!Xn.current){e=Hr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ur(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Ap(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ae(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Ap(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Un(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ha(e,t),r=Di(r),i=i(r),e.flags|=1,Un(n,e,i,t),e.child;case 14:return i=e.type,r=Gi(i,e.pendingProps),r=Gi(i.type,r),tv(n,e,i,r,t);case 15:return Z1(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Gi(i,r),Gc(n,e),e.tag=1,Yn(i)?(n=!0,gf(e)):n=!1,ha(e,t),q1(e,i,r),Rp(e,i,r,t),Lp(null,e,i,!0,n,t);case 19:return tS(n,e,t);case 22:return J1(n,e,t)}throw Error(ae(156,e.tag))};function _S(n,e){return Wy(n,e)}function r2(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ri(n,e,t,i){return new r2(n,e,t,i)}function B0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function s2(n){if(typeof n=="function")return B0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===r0)return 11;if(n===s0)return 14}return 2}function Ms(n,e){var t=n.alternate;return t===null?(t=Ri(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Xc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")B0(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Ko:return no(t.children,r,s,e);case i0:o=8,r|=8;break;case jd:return n=Ri(12,t,e,r|2),n.elementType=jd,n.lanes=s,n;case Qd:return n=Ri(13,t,e,r),n.elementType=Qd,n.lanes=s,n;case ep:return n=Ri(19,t,e,r),n.elementType=ep,n.lanes=s,n;case by:return ah(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ty:o=10;break e;case Ay:o=9;break e;case r0:o=11;break e;case s0:o=14;break e;case rs:o=16,i=null;break e}throw Error(ae(130,n==null?n:typeof n,""))}return e=Ri(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function no(n,e,t,i){return n=Ri(7,n,i,e),n.lanes=t,n}function ah(n,e,t,i){return n=Ri(22,n,i,e),n.elementType=by,n.lanes=t,n.stateNode={isHidden:!1},n}function sd(n,e,t){return n=Ri(6,n,null,e),n.lanes=t,n}function od(n,e,t){return e=Ri(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function o2(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=zh(0),this.expirationTimes=zh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function z0(n,e,t,i,r,s,o,a,l){return n=new o2(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ri(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},w0(s),n}function a2(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$o,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function vS(n){if(!n)return As;n=n._reactInternals;e:{if(So(n)!==n||n.tag!==1)throw Error(ae(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Yn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ae(171))}if(n.tag===1){var t=n.type;if(Yn(t))return v1(n,t,e)}return e}function xS(n,e,t,i,r,s,o,a,l){return n=z0(t,i,!0,n,r,s,o,a,l),n.context=vS(null),t=n.current,i=On(),r=Ss(t),s=Ur(i,r),s.callback=e??null,xs(t,s,r),n.current.lanes=r,bu(n,r,i),qn(n,i),n}function lh(n,e,t,i){var r=e.current,s=On(),o=Ss(r);return t=vS(t),e.context===null?e.context=t:e.pendingContext=t,e=Ur(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=xs(r,e,o),n!==null&&(Ki(n,r,o,s),Bc(n,r,o)),o}function Cf(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function dv(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function H0(n,e){dv(n,e),(n=n.alternate)&&dv(n,e)}function l2(){return null}var yS=typeof reportError=="function"?reportError:function(n){console.error(n)};function G0(n){this._internalRoot=n}uh.prototype.render=G0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ae(409));lh(n,e,null,null)};uh.prototype.unmount=G0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;po(function(){lh(null,n,null,null)}),e[Br]=null}};function uh(n){this._internalRoot=n}uh.prototype.unstable_scheduleHydration=function(n){if(n){var e=Jy();n={blockedOn:null,target:n,priority:e};for(var t=0;t<os.length&&e!==0&&e<os[t].priority;t++);os.splice(t,0,n),t===0&&Qy(n)}};function V0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ch(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function pv(){}function u2(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Cf(o);s.call(u)}}var o=xS(e,i,n,0,null,!1,!1,"",pv);return n._reactRootContainer=o,n[Br]=o.current,jl(n.nodeType===8?n.parentNode:n),po(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Cf(l);a.call(u)}}var l=z0(n,0,!1,null,null,!1,!1,"",pv);return n._reactRootContainer=l,n[Br]=l.current,jl(n.nodeType===8?n.parentNode:n),po(function(){lh(e,l,t,i)}),l}function fh(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Cf(o);a.call(l)}}lh(e,o,n,r)}else o=u2(t,e,n,r,i);return Cf(o)}Ky=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=yl(e.pendingLanes);t!==0&&(l0(e,t|1),qn(e,Kt()),!(mt&6)&&(Ea=Kt()+500,Us()))}break;case 13:po(function(){var i=zr(n,1);if(i!==null){var r=On();Ki(i,n,1,r)}}),H0(n,1)}};u0=function(n){if(n.tag===13){var e=zr(n,134217728);if(e!==null){var t=On();Ki(e,n,134217728,t)}H0(n,134217728)}};Zy=function(n){if(n.tag===13){var e=Ss(n),t=zr(n,e);if(t!==null){var i=On();Ki(t,n,e,i)}H0(n,e)}};Jy=function(){return yt};jy=function(n,e){var t=yt;try{return yt=n,e()}finally{yt=t}};cp=function(n,e,t){switch(e){case"input":if(ip(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=th(i);if(!r)throw Error(ae(90));Cy(i),ip(i,r)}}}break;case"textarea":Ly(n,t);break;case"select":e=t.value,e!=null&&la(n,!!t.multiple,e,!1)}};ky=F0;By=po;var c2={usingClientEntryPoint:!1,Events:[Cu,Qo,th,Fy,Oy,F0]},nl={findFiberByHostInstance:Js,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},f2={bundleType:nl.bundleType,version:nl.version,rendererPackageName:nl.rendererPackageName,rendererConfig:nl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:qr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Gy(n),n===null?null:n.stateNode},findFiberByHostInstance:nl.findFiberByHostInstance||l2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ju.isDisabled&&Ju.supportsFiber)try{Jf=Ju.inject(f2),dr=Ju}catch{}}yi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=c2;yi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!V0(e))throw Error(ae(200));return a2(n,e,null,t)};yi.createRoot=function(n,e){if(!V0(n))throw Error(ae(299));var t=!1,i="",r=yS;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=z0(n,1,!1,null,null,t,!1,i,r),n[Br]=e.current,jl(n.nodeType===8?n.parentNode:n),new G0(e)};yi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ae(188)):(n=Object.keys(n).join(","),Error(ae(268,n)));return n=Gy(e),n=n===null?null:n.stateNode,n};yi.flushSync=function(n){return po(n)};yi.hydrate=function(n,e,t){if(!ch(e))throw Error(ae(200));return fh(null,n,e,!0,t)};yi.hydrateRoot=function(n,e,t){if(!V0(n))throw Error(ae(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=yS;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=xS(e,null,n,1,t??null,r,!1,s,o),n[Br]=e.current,jl(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new uh(e)};yi.render=function(n,e,t){if(!ch(e))throw Error(ae(200));return fh(null,n,e,!1,t)};yi.unmountComponentAtNode=function(n){if(!ch(n))throw Error(ae(40));return n._reactRootContainer?(po(function(){fh(null,null,n,!1,function(){n._reactRootContainer=null,n[Br]=null})}),!0):!1};yi.unstable_batchedUpdates=F0;yi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!ch(t))throw Error(ae(200));if(n==null||n._reactInternals===void 0)throw Error(ae(38));return fh(n,e,t,!1,i)};yi.version="18.3.1-next-f1338f8080-20240426";function SS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(SS)}catch(n){console.error(n)}}SS(),Sy.exports=yi;var h2=Sy.exports,MS,mv=h2;MS=mv.createRoot,mv.hydrateRoot;/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d2=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),wS=(...n)=>n.filter((e,t,i)=>!!e&&i.indexOf(e)===t).join(" ");/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var p2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m2=Ie.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:o,...a},l)=>Ie.createElement("svg",{ref:l,...p2,width:e,height:e,stroke:n,strokeWidth:i?Number(t)*24/Number(e):t,className:wS("lucide",r),...a},[...o.map(([u,c])=>Ie.createElement(u,c)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ji=(n,e)=>{const t=Ie.forwardRef(({className:i,...r},s)=>Ie.createElement(m2,{ref:s,iconNode:e,className:wS(`lucide-${d2(n)}`,i),...r}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g2=ji("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _2=ji("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v2=ji("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x2=ji("Images",[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18",key:"nf6bnh"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2",key:"12espp"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y2=ji("ListMusic",[["path",{d:"M21 15V6",key:"h1cx4g"}],["path",{d:"M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",key:"8saifv"}],["path",{d:"M12 12H3",key:"18klou"}],["path",{d:"M16 6H3",key:"1wxfjs"}],["path",{d:"M12 18H3",key:"11ftsu"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S2=ji("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M2=ji("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w2=ji("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E2=ji("SkipBack",[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T2=ji("SkipForward",[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]]);/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=ji("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const W0="188",A2=0,gv=1,b2=2,Yc=1,R2=2,Ml=3,mo=0,$n=1,Hn=2,io=0,Fl=1,bs=2,_v=3,vv=4,C2=5,qo=100,P2=101,L2=102,D2=103,N2=104,I2=200,U2=201,F2=202,O2=203,TS=204,AS=205,k2=206,B2=207,z2=208,H2=209,G2=210,V2=211,W2=212,X2=213,Y2=214,Vp=0,Wp=1,Xp=2,au=3,Yp=4,qp=5,$p=6,Kp=7,bS=0,q2=1,$2=2,Fr=0,X0=1,Y0=2,q0=3,hh=4,$0=5,K0=6,Z0=7,RS=300,Rs=301,go=302,qc=303,$c=304,Pf=1e3,Dr=1001,Zp=1002,Yt=1003,ad=1004,xv=1005,Wn=1006,K2=1007,Ta=1008,li=1009,CS=1010,PS=1011,lu=1012,J0=1013,mr=1014,ui=1015,Rn=1016,j0=1017,Q0=1018,Aa=1020,LS=35902,DS=35899,NS=1021,IS=1022,cr=1023,Gr=1026,Rr=1027,eg=1028,tg=1029,_o=1030,ng=1031,ig=1033,Kc=33776,Zc=33777,Jc=33778,jc=33779,Jp=35840,jp=35841,Qp=35842,em=35843,tm=36196,nm=37492,im=37496,rm=37488,sm=37489,Lf=37490,om=37491,am=37808,lm=37809,um=37810,cm=37811,fm=37812,hm=37813,dm=37814,pm=37815,mm=37816,gm=37817,_m=37818,vm=37819,xm=37820,ym=37821,Sm=36492,Mm=36494,wm=36495,Em=36283,Tm=36284,Df=36285,Am=36286,Z2=3200,bm=0,J2=1,ls="",mn="srgb",Nf="srgb-linear",If="linear",xt="srgb",ld=7680,j2=519,Q2=512,eA=513,tA=514,US=515,nA=516,iA=517,FS=518,OS=519,kS=35044,yv="300 es",Yi=2e3,uu=2001;function rA(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sA(){const n=cu("canvas");return n.style.display="block",n}const Sv={};function Uf(...n){const e="THREE."+n.shift();console.log(e,...n)}function BS(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=BS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ft(...n){n=BS(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qi(...n){const e=n.join(" ");e in Sv||(Sv[e]=!0,qe(...n))}function oA(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const aA={[Vp]:Vp,[Xp]:$p,[Yp]:Yp,[au]:qp,[Wp]:Wp,[$p]:Xp,[Kp]:Kp,[qp]:au};class Mo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mv=1234567;const Ol=Math.PI/180,fu=180/Math.PI;function $r(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function rg(n,e){return(n%e+e)%e}function lA(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function uA(n,e,t){return n!==e?(t-n)/(e-n):0}function kl(n,e,t){return(1-t)*n+t*e}function cA(n,e,t,i){return kl(n,e,1-Math.exp(-t*i))}function fA(n,e=1){return e-Math.abs(rg(n,e*2)-e)}function hA(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function dA(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pA(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mA(n,e){return n+Math.random()*(e-n)}function gA(n){return n*(.5-Math.random())}function _A(n){n!==void 0&&(Mv=n);let e=Mv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vA(n){return n*Ol}function xA(n){return n*fu}function yA(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function SA(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ff(n){return Math.pow(2,Math.floor(Math.log2(n)))}function MA(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),u=s((e+i)/2),c=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*c,l*h,l*f,a*u);break;case"YZY":n.set(l*f,a*c,l*h,a*u);break;case"ZXZ":n.set(l*h,l*f,a*c,a*u);break;case"XZX":n.set(a*c,l*m,l*p,a*u);break;case"YXY":n.set(l*p,a*c,l*m,a*u);break;case"ZYZ":n.set(l*m,l*p,a*c,a*u);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function dh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function og(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const vo={DEG2RAD:Ol,RAD2DEG:fu,generateUUID:$r,clamp:Je,euclideanModulo:rg,mapLinear:lA,inverseLerp:uA,lerp:kl,damp:cA,pingpong:fA,smoothstep:hA,smootherstep:dA,randInt:pA,randFloat:mA,randFloatSpread:gA,seededRandom:_A,degToRad:vA,radToDeg:xA,isPowerOfTwo:yA,ceilPowerOfTwo:SA,floorPowerOfTwo:Ff,setQuaternionFromProperEuler:MA,normalize:og,denormalize:sg},Xg=class Xg{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xg.prototype.isVector2=!0;let te=Xg;class Ga{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],m=s[o+2],x=s[o+3];if(h!==x||l!==f||u!==p||c!==m){let _=l*f+u*p+c*m+h*x;_<0&&(f=-f,p=-p,m=-m,x=-x,_=-_);let d=1-a;if(_<.9995){const v=Math.acos(_),S=Math.sin(v);d=Math.sin(d*v)/S,a=Math.sin(a*v)/S,l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+x*a}else{l=l*d+f*a,u=u*d+p*a,c=c*d+m*a,h=h*d+x*a;const v=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=v,u*=v,c*=v,h*=v}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+c*h+l*p-u*f,e[t+1]=l*m+c*f+u*h-a*p,e[t+2]=u*m+c*p+a*f-l*h,e[t+3]=c*m-a*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"YXZ":this._x=f*c*h+u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"ZXY":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h-f*p*m;break;case"ZYX":this._x=f*c*h-u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h+f*p*m;break;case"YZX":this._x=f*c*h+u*p*m,this._y=u*p*h+f*c*m,this._z=u*c*m-f*p*h,this._w=u*c*h-f*p*m;break;case"XZY":this._x=f*c*h-u*p*m,this._y=u*p*h-f*c*m,this._z=u*c*m+f*p*h,this._w=u*c*h+f*p*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Yg=class Yg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wv.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ud.copy(this).projectOnVector(e),this.sub(ud)}reflect(e){return this.sub(ud.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yg.prototype.isVector3=!0;let F=Yg;const ud=new F,wv=new Ga,qg=class qg{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],p=i[5],m=i[8],x=r[0],_=r[3],d=r[6],v=r[1],S=r[4],w=r[7],E=r[2],y=r[5],g=r[8];return s[0]=o*x+a*v+l*E,s[3]=o*_+a*S+l*y,s[6]=o*d+a*w+l*g,s[1]=u*x+c*v+h*E,s[4]=u*_+c*S+h*y,s[7]=u*d+c*w+h*g,s[2]=f*x+p*v+m*E,s[5]=f*_+p*S+m*y,s[8]=f*d+p*w+m*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,p=u*s-o*l,m=t*h+i*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=h*x,e[1]=(r*u-c*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(c*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-u*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cd.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cd.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qg.prototype.isMatrix3=!0;let $e=qg;const cd=new $e,Ev=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tv=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wA(){const n={enabled:!0,workingColorSpace:Nf,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(r.r=pa(r.r),r.g=pa(r.g),r.b=pa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ls?If:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nf]:{primaries:e,whitePoint:i,transfer:If,toXYZ:Ev,fromXYZ:Tv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Ev,fromXYZ:Tv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}const at=wA();function Or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ro;class EA{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ro===void 0&&(Ro=cu("canvas")),Ro.width=e.width,Ro.height=e.height;const r=Ro.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Or(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Or(t[i]/255)*255):t[i]=Or(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let TA=0;class ag{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:TA++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(fd(r[o].image)):s.push(fd(r[o]))}else s=fd(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function fd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?EA.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let AA=0;const hd=new F;class hn extends Mo{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,i=Dr,r=Dr,s=Wn,o=Ta,a=cr,l=li,u=hn.DEFAULT_ANISOTROPY,c=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:AA++}),this.uuid=$r(),this.name="",this.source=new ag(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hd).x}get height(){return this.source.getSize(hd).y}get depth(){return this.source.getSize(hd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==RS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pf:e.x=e.x-Math.floor(e.x);break;case Dr:e.x=e.x<0?0:1;break;case Zp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pf:e.y=e.y-Math.floor(e.y);break;case Dr:e.y=e.y<0?0:1;break;case Zp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=RS;hn.DEFAULT_ANISOTROPY=1;const $g=class $g{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Je(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],p=l[5],m=l[9],x=l[2],_=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-_)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+_)<.1&&Math.abs(u+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(u+1)/2,w=(p+1)/2,E=(d+1)/2,y=(c+f)/4,g=(h+x)/4,M=(m+_)/4;return S>w&&S>E?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=y/i,s=g/i):w>E?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=y/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=g/s,r=M/s),this.set(i,r,s,t),this}let v=Math.sqrt((_-m)*(_-m)+(h-x)*(h-x)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(_-m)/v,this.y=(h-x)/v,this.z=(f-c)/v,this.w=Math.acos((u+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$g.prototype.isVector4=!0;let St=$g;class bA extends Mo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new hn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){const a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ag(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends bA{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class zS extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class RA extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Kf=class Kf{constructor(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,_)}set(e,t,i,r,s,o,a,l,u,c,h,f,p,m,x,_){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=c,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kf().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Co.setFromMatrixColumn(e,0).length(),s=1/Co.setFromMatrixColumn(e,1).length(),o=1/Co.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,p=o*h,m=a*c,x=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=p+m*u,t[5]=f-x*u,t[9]=-a*l,t[2]=x-f*u,t[6]=m+p*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,p=l*h,m=u*c,x=u*h;t[0]=f+x*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=p*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,p=l*h,m=u*c,x=u*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*c,t[9]=x-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,p=o*h,m=a*c,x=a*h;t[0]=l*c,t[4]=m*u-p,t[8]=f*u+x,t[1]=l*h,t[5]=x*u+f,t[9]=p*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*u,m=a*l,x=a*u;t[0]=l*c,t[4]=x-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*h+m,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,p=o*u,m=a*l,x=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+x,t[5]=o*c,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*c,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(CA,e,PA)}lookAt(e,t,i){const r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Qr.crossVectors(i,ii),Qr.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Qr.crossVectors(i,ii)),Qr.normalize(),ju.crossVectors(ii,Qr),r[0]=Qr.x,r[4]=ju.x,r[8]=ii.x,r[1]=Qr.y,r[5]=ju.y,r[9]=ii.y,r[2]=Qr.z,r[6]=ju.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],p=i[13],m=i[2],x=i[6],_=i[10],d=i[14],v=i[3],S=i[7],w=i[11],E=i[15],y=r[0],g=r[4],M=r[8],R=r[12],T=r[1],C=r[5],N=r[9],D=r[13],I=r[2],P=r[6],B=r[10],U=r[14],k=r[3],G=r[7],X=r[11],ee=r[15];return s[0]=o*y+a*T+l*I+u*k,s[4]=o*g+a*C+l*P+u*G,s[8]=o*M+a*N+l*B+u*X,s[12]=o*R+a*D+l*U+u*ee,s[1]=c*y+h*T+f*I+p*k,s[5]=c*g+h*C+f*P+p*G,s[9]=c*M+h*N+f*B+p*X,s[13]=c*R+h*D+f*U+p*ee,s[2]=m*y+x*T+_*I+d*k,s[6]=m*g+x*C+_*P+d*G,s[10]=m*M+x*N+_*B+d*X,s[14]=m*R+x*D+_*U+d*ee,s[3]=v*y+S*T+w*I+E*k,s[7]=v*g+S*C+w*P+E*G,s[11]=v*M+S*N+w*B+E*X,s[15]=v*R+S*D+w*U+E*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],p=e[14],m=e[3],x=e[7],_=e[11],d=e[15],v=l*p-u*f,S=a*p-u*h,w=a*f-l*h,E=o*p-u*c,y=o*f-l*c,g=o*h-a*c;return t*(x*v-_*S+d*w)-i*(m*v-_*E+d*y)+r*(m*S-x*E+d*g)-s*(m*w-x*y+_*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],p=e[11],m=e[12],x=e[13],_=e[14],d=e[15],v=t*a-i*o,S=t*l-r*o,w=t*u-s*o,E=i*l-r*a,y=i*u-s*a,g=r*u-s*l,M=c*x-h*m,R=c*_-f*m,T=c*d-p*m,C=h*_-f*x,N=h*d-p*x,D=f*d-p*_,I=v*D-S*N+w*C+E*T-y*R+g*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/I;return e[0]=(a*D-l*N+u*C)*P,e[1]=(r*N-i*D-s*C)*P,e[2]=(x*g-_*y+d*E)*P,e[3]=(f*y-h*g-p*E)*P,e[4]=(l*T-o*D-u*R)*P,e[5]=(t*D-r*T+s*R)*P,e[6]=(_*w-m*g-d*S)*P,e[7]=(c*g-f*w+p*S)*P,e[8]=(o*N-a*T+u*M)*P,e[9]=(i*T-t*N-s*M)*P,e[10]=(m*y-x*w+d*v)*P,e[11]=(h*w-c*y-p*v)*P,e[12]=(a*R-o*C-l*M)*P,e[13]=(t*C-i*R+r*M)*P,e[14]=(x*S-m*E-_*v)*P,e[15]=(c*E-h*S+f*v)*P,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,p=s*c,m=s*h,x=o*c,_=o*h,d=a*h,v=l*u,S=l*c,w=l*h,E=i.x,y=i.y,g=i.z;return r[0]=(1-(x+d))*E,r[1]=(p+w)*E,r[2]=(m-S)*E,r[3]=0,r[4]=(p-w)*y,r[5]=(1-(f+d))*y,r[6]=(_+v)*y,r[7]=0,r[8]=(m+S)*g,r[9]=(_-v)*g,r[10]=(1-(f+x))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Co.set(r[0],r[1],r[2]).length();const a=Co.set(r[4],r[5],r[6]).length(),l=Co.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Oi.copy(this);const u=1/o,c=1/a,h=1/l;return Oi.elements[0]*=u,Oi.elements[1]*=u,Oi.elements[2]*=u,Oi.elements[4]*=c,Oi.elements[5]*=c,Oi.elements[6]*=c,Oi.elements[8]*=h,Oi.elements[9]*=h,Oi.elements[10]*=h,t.setFromRotationMatrix(Oi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Yi,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Yi)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===uu)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Yi,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Yi)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===uu)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Kf.prototype.isMatrix4=!0;let ut=Kf;const Co=new F,Oi=new ut,CA=new F(0,0,0),PA=new F(1,1,1),Qr=new F,ju=new F,ii=new F,Av=new ut,bv=new Ga;class Cs{constructor(e=0,t=0,i=0,r=Cs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Av.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Av,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bv.setFromEuler(this),this.setFromQuaternion(bv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cs.DEFAULT_ORDER="XYZ";class lg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let LA=0;const Rv=new F,Po=new Ga,vr=new ut,Qu=new F,il=new F,DA=new F,NA=new Ga,Cv=new F(1,0,0),Pv=new F(0,1,0),Lv=new F(0,0,1),Dv={type:"added"},IA={type:"removed"},Lo={type:"childadded",child:null},dd={type:"childremoved",child:null};let pd=!0,md=!0;class tn extends Mo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:LA++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new F,t=new Cs,i=new Ga,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new $e}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=pd,this.matrixWorldAutoUpdate=md,this.matrixWorldNeedsUpdate=!1,this.layers=new lg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.multiply(Po),this}rotateOnWorldAxis(e,t){return Po.setFromAxisAngle(e,t),this.quaternion.premultiply(Po),this}rotateX(e){return this.rotateOnAxis(Cv,e)}rotateY(e){return this.rotateOnAxis(Pv,e)}rotateZ(e){return this.rotateOnAxis(Lv,e)}translateOnAxis(e,t){return Rv.copy(e).applyQuaternion(this.quaternion),this.position.add(Rv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cv,e)}translateY(e){return this.translateOnAxis(Pv,e)}translateZ(e){return this.translateOnAxis(Lv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qu.copy(e):Qu.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(il,Qu,this.up):vr.lookAt(Qu,il,this.up),this.quaternion.setFromRotationMatrix(vr),r&&(vr.extractRotation(r.matrixWorld),Po.setFromRotationMatrix(vr),this.quaternion.premultiply(Po.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dv),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(IA),dd.child=e,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dv),Lo.child=e,this.dispatchEvent(Lo),Lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,e,DA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,NA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md=e}}tn.DEFAULT_UP=new F(0,1,0);class vt extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const UA={type:"move"};class gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const _=t.getJointPose(x,i),d=this._getHandJoint(u,x);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,m=.005;u.inputState.pinching&&f>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(UA)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const HS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},zs={h:0,s:0,l:0};function _d(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ae{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=rg(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_d(o,s,e+1/3),this.g=_d(o,s,e),this.b=_d(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){const i=HS[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}copyLinearToSRGB(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return at.workingToColorSpace(En.copy(this),e),Math.round(Je(En.r*255,0,255))*65536+Math.round(Je(En.g*255,0,255))*256+Math.round(Je(En.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(En.copy(this),t);const i=En.r,r=En.g,s=En.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=mn){at.workingToColorSpace(En.copy(this),e);const t=En.r,i=En.g,r=En.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(zs),ki.s===0&&(ki.h=zs.h),zs.s===0&&(zs.h=ki.h);const i=kl(ki.h,zs.h,t),r=kl(ki.s,zs.s,t),s=kl(ki.l,zs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Ae;Ae.NAMES=HS;class GS extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Bi=new F,xr=new F,vd=new F,yr=new F,Do=new F,No=new F,Nv=new F,xd=new F,yd=new F,Sd=new F,Md=new St,wd=new St,Ed=new St;class Cr{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bi.subVectors(e,t),r.cross(Bi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Bi.subVectors(r,t),xr.subVectors(i,t),vd.subVectors(e,t);const o=Bi.dot(Bi),a=Bi.dot(xr),l=Bi.dot(vd),u=xr.dot(xr),c=xr.dot(vd),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(u*l-a*c)*f,m=(o*c-a*l)*f;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,yr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yr.x),l.addScaledVector(o,yr.y),l.addScaledVector(a,yr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Md.setScalar(0),wd.setScalar(0),Ed.setScalar(0),Md.fromBufferAttribute(e,t),wd.fromBufferAttribute(e,i),Ed.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Md,s.x),o.addScaledVector(wd,s.y),o.addScaledVector(Ed,s.z),o}static isFrontFacing(e,t,i,r){return Bi.subVectors(i,t),xr.subVectors(e,t),Bi.cross(xr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Bi.cross(xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Cr.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Cr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Do.subVectors(r,i),No.subVectors(s,i),xd.subVectors(e,i);const l=Do.dot(xd),u=No.dot(xd);if(l<=0&&u<=0)return t.copy(i);yd.subVectors(e,r);const c=Do.dot(yd),h=No.dot(yd);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Do,o);Sd.subVectors(e,s);const p=Do.dot(Sd),m=No.dot(Sd);if(m>=0&&p<=m)return t.copy(s);const x=p*u-l*m;if(x<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(No,a);const _=c*m-p*h;if(_<=0&&h-c>=0&&p-m>=0)return Nv.subVectors(s,r),a=(h-c)/(h-c+(p-m)),t.copy(r).addScaledVector(Nv,a);const d=1/(_+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(Do,o).addScaledVector(No,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wo{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ec.copy(i.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rl),tc.subVectors(this.max,rl),Io.subVectors(e.a,rl),Uo.subVectors(e.b,rl),Fo.subVectors(e.c,rl),!Td(FA,Io,Uo,Fo,tc)))return!1;es.subVectors(Uo,Io),ts.subVectors(Fo,Uo),Hs.subVectors(Io,Fo);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Hs.z,Hs.y,es.z,0,-es.x,ts.z,0,-ts.x,Hs.z,0,-Hs.x,-es.y,es.x,0,-ts.y,ts.x,0,-Hs.y,Hs.x,0];return Td(t,Io,Uo,Fo,tc)?(nc.crossVectors(es,ts),t=[nc.x,nc.y,nc.z],Td(t,Io,Uo,Fo,tc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Sr=[new F,new F,new F,new F,new F,new F,new F,new F],zi=new F,ec=new wo,Io=new F,Uo=new F,Fo=new F,es=new F,ts=new F,Hs=new F,rl=new F,tc=new F,nc=new F,Gs=new F,FA=[1,0,0,0,1,0,0,0,1];function Td(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Gs.fromArray(n,s);const a=r.x*Math.abs(Gs.x)+r.y*Math.abs(Gs.y)+r.z*Math.abs(Gs.z),l=e.dot(Gs),u=t.dot(Gs),c=i.dot(Gs);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const jt=new F,ic=new te;let OA=0;class Zi extends Mo{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kS,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sg(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):og(e,this.array)}}class VS extends Zi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class WS extends Zi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ht extends Zi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const kA=new wo,sl=new F,Ad=new F;class Va{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):kA.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sl.subVectors(e,this.center);const t=sl.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(sl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sl.copy(e.center).add(Ad)),this.expandByPoint(sl.copy(e.center).sub(Ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let BA=0;const Mi=new ut,bd=new tn,Oo=new F,ri=new wo,ol=new wo,tr=new F,rc=new F,sc=new F;class nn extends Mo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BA++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rA(e)?WS:VS)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return bd.lookAt(e),bd.updateMatrix(),this.applyMatrix4(bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(rc.addVectors(this.boundingBox.min,ri.min),sc.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(rc),this.boundingBox.expandByPoint(sc)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Va);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ol.setFromBufferAttribute(a),this.morphTargetsRelative?(rc.addVectors(ri.min,ol.min),sc.addVectors(ri.max,ol.max),ri.expandByPoint(rc),ri.expandByPoint(sc)):(ri.expandByPoint(ol.min),ri.expandByPoint(ol.max))}ri.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)tr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tr));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)tr.fromBufferAttribute(a,u),l&&(Oo.fromBufferAttribute(e,u),tr.add(Oo)),r=Math.max(r,i.distanceToSquared(tr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Zi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new F,l[R]=new F;const c=new F,h=new F,f=new F,p=new te,m=new te,x=new te,_=new F,d=new F;function v(R,T,C){u[R]=u[T]=u[C]=1,c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,T),x.fromBufferAttribute(s,C),h.sub(c),f.sub(c),m.sub(p),x.sub(p);const N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(N),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(N),a[R].add(_),a[T].add(_),a[C].add(_),l[R].add(d),l[T].add(d),l[C].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,T=S.length;R<T;++R){const C=S[R],N=C.start,D=C.count;for(let I=N,P=Math.min(e.count,N+D);I<P;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const w=new F,E=new F,y=new F,g=new F;function M(R){y.fromBufferAttribute(r,R),g.copy(y);const T=a[R];w.copy(T),w.sub(y.multiplyScalar(y.dot(T))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),E.crossVectors(g,T);const N=E.dot(l[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,N)}for(let R=0,T=i.count;R<T;++R)u[R]&&M(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new F,s=new F,o=new F,a=new F,l=new F,u=new F,c=new F,h=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){const m=e.getX(f+0),x=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,_),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,_),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tr.fromBufferAttribute(e,t),tr.normalize(),e.setXYZ(t,tr.x,tr.y,tr.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let p=0,m=0;for(let x=0,_=l.length;x<_;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*c;for(let d=0;d<c;d++)f[m++]=u[p++]}return new Zi(f,c,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const p=u[h];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zA{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kS,this.updateRanges=[],this.version=0,this.uuid=$r()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Iv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Iv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Iv(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=$r()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Nn=new F;class Of{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?dh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Uf("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Zi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Of(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Uf("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sg(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):og(e,this.data.array)}}const Rd=new F,HA=new F,GA=new $e;class Ar{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Rd.subVectors(i,t).cross(HA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Rd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||GA.getNormalMatrix(e),r=this.coplanarPoint(Rd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let VA=0;class Eo extends Mo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:VA++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=Fl,this.side=mo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=TS,this.blendDst=AS,this.blendEquation=qo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=au,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=j2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ld,this.stencilZFail=ld,this.stencilZPass=ld,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ar().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class XS extends Eo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ko;const al=new F,Bo=new F,zo=new F,Ho=new te,ll=new te,YS=new ut,oc=new F,ul=new F,ac=new F,Uv=new te,Cd=new te,Fv=new te;class WA extends tn{constructor(e=new XS){if(super(),this.isSprite=!0,this.type="Sprite",ko===void 0){ko=new nn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zA(t,5);ko.setIndex([0,1,2,0,2,3]),ko.setAttribute("position",new Of(i,3,0,!1)),ko.setAttribute("uv",new Of(i,2,3,!1))}this.geometry=ko,this.material=e,this.center=new te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bo.setFromMatrixScale(this.matrixWorld),YS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bo.multiplyScalar(-zo.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;lc(oc.set(-.5,-.5,0),zo,o,Bo,r,s),lc(ul.set(.5,-.5,0),zo,o,Bo,r,s),lc(ac.set(.5,.5,0),zo,o,Bo,r,s),Uv.set(0,0),Cd.set(1,0),Fv.set(1,1);let a=e.ray.intersectTriangle(oc,ul,ac,!1,al);if(a===null&&(lc(ul.set(-.5,.5,0),zo,o,Bo,r,s),Cd.set(0,1),a=e.ray.intersectTriangle(oc,ac,ul,!1,al),a===null))return;const l=e.ray.origin.distanceTo(al);l<e.near||l>e.far||t.push({distance:l,point:al.clone(),uv:Cr.getInterpolation(al,oc,ul,ac,Uv,Cd,Fv,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function lc(n,e,t,i,r,s){Ho.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ll.x=s*Ho.x-r*Ho.y,ll.y=r*Ho.x+s*Ho.y):ll.copy(Ho),n.copy(e),n.x+=ll.x,n.y+=ll.y,n.applyMatrix4(YS)}const Mr=new F,Pd=new F,uc=new F,cc=new F;class ug{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mr.copy(this.origin).addScaledVector(this.direction,t),Mr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pd.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(Pd);const s=e.distanceTo(t)*.5,o=-this.direction.dot(uc),a=cc.dot(this.direction),l=-cc.dot(uc),u=cc.lengthSq(),c=Math.abs(1-o*o);let h,f,p,m;if(c>0)if(h=o*l-a,f=o*a-l,m=s*c,h>=0)if(f>=-m)if(f<=m){const x=1/c;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Pd).addScaledVector(uc,f),p}intersectSphere(e,t){if(e.radius<0)return null;Mr.subVectors(e.center,this.origin);const i=Mr.dot(this.direction),r=Mr.dot(Mr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,x=t.y-o.y,_=t.z-o.z,d=i.x-o.x,v=i.y-o.y,S=i.z-o.z,w=Math.abs(l),E=Math.abs(u),y=Math.abs(c);let g,M,R,T,C,N,D,I,P,B,U,k;if(w>=E&&w>=y?(R=l,N=h,P=m,k=d,l>=0?(g=u,M=c,T=f,C=p,D=x,I=_,B=v,U=S):(g=c,M=u,T=p,C=f,D=_,I=x,B=S,U=v)):E>=y?(R=u,N=f,P=x,k=v,u>=0?(g=c,M=l,T=p,C=h,D=_,I=m,B=S,U=d):(g=l,M=c,T=h,C=p,D=m,I=_,B=d,U=S)):(R=c,N=p,P=_,k=S,c>=0?(g=l,M=u,T=h,C=f,D=m,I=x,B=d,U=v):(g=u,M=l,T=f,C=h,D=x,I=m,B=v,U=d)),R===0)return null;const G=g/R,X=M/R,ee=1/R,se=T-G*N,Be=C-X*N,q=D-G*P,le=I-X*P,Ee=B-G*k,Fe=U-X*k,ye=Ee*le-Fe*q,ze=se*Fe-Be*Ee,Rt=q*Be-le*se;if(r){if(ye<0||ze<0||Rt<0)return null}else if((ye<0||ze<0||Rt<0)&&(ye>0||ze>0||Rt>0))return null;const He=ye+ze+Rt;if(He===0)return null;const et=ee*(ye*N+ze*P+Rt*k);return(He>0?et<0:et>0)?null:this.at(et/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kr extends Eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=bS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ov=new ut,Vs=new ug,fc=new Va,kv=new F,hc=new F,dc=new F,pc=new F,Bv=new F,zv=new F,Hv=new F,mc=new te,gc=new te,_c=new te,Ld=new St,vc=new St,Gv=new F,xc=new F;class Ve extends tn{constructor(e=new nn,t=new Kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(o&&l){vc.setScalar(0);for(let u=0,c=o.length;u<c;u++){const h=l[u];h!==0&&(Ld.fromBufferAttribute(o[u],t),a?vc.addScaledVector(Ld,h):vc.addScaledVector(Ld.sub(i),h))}i.add(vc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fc.copy(i.boundingSphere),fc.applyMatrix4(s),Vs.copy(e.ray).recast(e.near),!(fc.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(fc,kv)===null||Vs.origin.distanceToSquared(kv)>(e.far-e.near)**2))&&(Ov.copy(s).invert(),Vs.copy(e.ray).applyMatrix4(Ov),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const _=f[m],d=o[_.materialIndex],v=Math.max(_.start,p.start),S=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let w=v,E=S;w<E;w+=3){const y=a.getX(w),g=a.getX(w+1),M=a.getX(w+2);r=yc(this,d,e,i,u,c,h,y,g,M),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let _=m,d=x;_<d;_+=3){const v=a.getX(_),S=a.getX(_+1),w=a.getX(_+2);r=yc(this,o,e,i,u,c,h,v,S,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const _=f[m],d=o[_.materialIndex],v=Math.max(_.start,p.start),S=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let w=v,E=S;w<E;w+=3){const y=w,g=w+1,M=w+2;r=yc(this,d,e,i,u,c,h,y,g,M),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let _=m,d=x;_<d;_+=3){const v=_,S=_+1,w=_+2;r=yc(this,o,e,i,u,c,h,v,S,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function XA(n,e,t,i,r,s,o,a){let l;if(e.side===$n?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===mo,a),l===null)return null;xc.copy(a),xc.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(xc);return u<t.near||u>t.far?null:{distance:u,point:xc.clone(),object:n}}function yc(n,e,t,i,r,s,o,a,l,u){n.getVertexAttribute("position",a,hc),n.getVertexAttribute("position",l,dc),n.getVertexAttribute("position",u,pc);const c=XA(n,e,t,i,hc,dc,pc,Gv);if(c){const h=new F;Cr.getBarycoord(Gv,hc,dc,pc,h),r&&(n.getVertexAttribute("uv",a,mc),n.getVertexAttribute("uv",l,gc),n.getVertexAttribute("uv",u,_c),c.uv=new te().addScaledVector(mc,h.x).addScaledVector(gc,h.y).addScaledVector(_c,h.z)),s&&(n.getVertexAttribute("uv1",a,mc),n.getVertexAttribute("uv1",l,gc),n.getVertexAttribute("uv1",u,_c),c.uv1=new te().addScaledVector(mc,h.x).addScaledVector(gc,h.y).addScaledVector(_c,h.z)),o&&(n.getVertexAttribute("normal",a,Bv),n.getVertexAttribute("normal",l,zv),n.getVertexAttribute("normal",u,Hv),c.normal=new F().addScaledVector(Bv,h.x).addScaledVector(zv,h.y).addScaledVector(Hv,h.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new F,materialIndex:0};Cr.getNormal(hc,dc,pc,f.normal),c.face=f,c.barycoord=h}return c}class qS extends hn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=Yt,c=Yt,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vv extends Zi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Go=new ut,Wv=new ut,Sc=[],Xv=new wo,YA=new ut,cl=new Ve,fl=new Va;class Vr extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vv(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,YA)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Go),Xv.copy(e.boundingBox).applyMatrix4(Go),this.boundingBox.union(Xv)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Va),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Go),fl.copy(e.boundingSphere).applyMatrix4(Go),this.boundingSphere.union(fl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(i),e.ray.intersectsSphere(fl)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Go),Wv.multiplyMatrices(i,Go),cl.matrixWorld=Wv,cl.raycast(e,Sc);for(let o=0,a=Sc.length;o<a;o++){const l=Sc[o];l.instanceId=s,l.object=this,t.push(l)}Sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qS(new Float32Array(r*this.count),r,this.count,eg,ui));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Ws=new Va,qA=new te(.5,.5),Mc=new F;class hu{constructor(e=new Ar,t=new Ar,i=new Ar,r=new Ar,s=new Ar,o=new Ar){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],x=s[9],_=s[10],d=s[11],v=s[12],S=s[13],w=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,d-m,E-v).normalize(),r[1].setComponents(u+o,p+c,d+m,E+v).normalize(),r[2].setComponents(u+a,p+h,d+x,E+S).normalize(),r[3].setComponents(u-a,p-h,d-x,E-S).normalize(),i)r[4].setComponents(l,f,_,w).normalize(),r[5].setComponents(u-l,p-f,d-_,E-w).normalize();else if(r[4].setComponents(u-l,p-f,d-_,E-w).normalize(),t===Yi)r[5].setComponents(u+l,p+f,d+_,E+w).normalize();else if(t===uu)r[5].setComponents(l,f,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);const t=qA.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Mc.x=r.normal.x>0?e.max.x:e.min.x,Mc.y=r.normal.y>0?e.max.y:e.min.y,Mc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yv=new ut;class cg{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Yv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new hu),i[r].setFromProjectionMatrix(Yv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hu),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new cg().copy(this)}}class $S extends Eo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qv=new ut,Rm=new ug,wc=new Va,Ec=new F;class $A extends tn{constructor(e=new nn,t=new $S){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(r),wc.radius+=s,e.ray.intersectsSphere(wc)===!1)return;qv.copy(r).invert(),Rm.copy(e.ray).applyMatrix4(qv);const a=s/r.getMaxScaleOnAxis(),l=a*a,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,x=p;m<x;m++){const _=u.getX(m);Ec.fromBufferAttribute(h,_),$v(Ec,_,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,x=p;m<x;m++)Ec.fromBufferAttribute(h,m),$v(Ec,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function $v(n,e,t,i,r,s,o){const a=Rm.distanceSqToPoint(n);if(a<t){const l=new F;Rm.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class KS extends hn{constructor(e=[],t=Rs,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ph extends hn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ba extends hn{constructor(e,t,i=mr,r,s,o,a=Yt,l=Yt,u,c=Gr,h=1){if(c!==Gr&&c!==Rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ag(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ZS extends ba{constructor(e,t=mr,i=Rs,r,s,o=Yt,a=Yt,l,u=Gr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class JS extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wa extends nn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2));function m(x,_,d,v,S,w,E,y,g,M,R){const T=w/g,C=E/M,N=w/2,D=E/2,I=y/2,P=g+1,B=M+1;let U=0,k=0;const G=new F;for(let X=0;X<B;X++){const ee=X*C-D;for(let se=0;se<P;se++){const Be=se*T-N;G[x]=Be*v,G[_]=ee*S,G[d]=I,u.push(G.x,G.y,G.z),G[x]=0,G[_]=0,G[d]=y>0?1:-1,c.push(G.x,G.y,G.z),h.push(se/g),h.push(1-X/M),U+=1}}for(let X=0;X<M;X++)for(let ee=0;ee<g;ee++){const se=f+ee+P*X,Be=f+ee+P*(X+1),q=f+(ee+1)+P*(X+1),le=f+(ee+1)+P*X;l.push(se,Be,le),l.push(Be,q,le),k+=6}a.addGroup(p,k,R),p+=k,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class mh extends nn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new F,c=new te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const p=i+h/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ti extends nn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],f=[],p=[];let m=0;const x=[],_=i/2;let d=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(p,2));function v(){const w=new F,E=new F;let y=0;const g=(t-e)/i;for(let M=0;M<=s;M++){const R=[],T=M/s,C=T*(t-e)+e;for(let N=0;N<=r;N++){const D=N/r,I=D*l+a,P=Math.sin(I),B=Math.cos(I);E.x=C*P,E.y=-T*i+_,E.z=C*B,h.push(E.x,E.y,E.z),w.set(P,g,B).normalize(),f.push(w.x,w.y,w.z),p.push(D,1-T),R.push(m++)}x.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){const T=x[R][M],C=x[R+1][M],N=x[R+1][M+1],D=x[R][M+1];(e>0||R!==0)&&(c.push(T,C,D),y+=3),(t>0||R!==s-1)&&(c.push(C,N,D),y+=3)}u.addGroup(d,y,0),d+=y}function S(w){const E=m,y=new te,g=new F;let M=0;const R=w===!0?e:t,T=w===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,_*T,0),f.push(0,T,0),p.push(.5,.5),m++;const C=m;for(let N=0;N<=r;N++){const I=N/r*l+a,P=Math.cos(I),B=Math.sin(I);g.x=R*B,g.y=_*T,g.z=R*P,h.push(g.x,g.y,g.z),f.push(0,T,0),y.x=P*.5+.5,y.y=B*.5*T+.5,p.push(y.x,y.y),m++}for(let N=0;N<r;N++){const D=E+N,I=C+N;w===!0?c.push(I,I+1,D):c.push(I+1,I,D),M+=3}u.addGroup(d,M,w===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _r{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,p=(o-c)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new te:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new F,r=[],s=[],o=[],a=new F,l=new ut;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new F)}s[0]=new F,o[0]=new F;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Je(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Je(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class fg extends _r{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new te){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=u-this.aY;l=f*c-p*h+this.aX,u=f*h+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class KA extends fg{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hg(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,h){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+h)+(l-a)/h;f*=c,p*=c,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Kv=new F,Zv=new F,Dd=new hg,Nd=new hg,Id=new hg;class Ra extends _r{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Zv.subVectors(r[0],r[1]).add(r[0]),u=Zv);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Kv.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Kv),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(c),p);x<1e-4&&(x=1),m<1e-4&&(m=x),_<1e-4&&(_=x),Dd.initNonuniformCatmullRom(u.x,h.x,f.x,c.x,m,x,_),Nd.initNonuniformCatmullRom(u.y,h.y,f.y,c.y,m,x,_),Id.initNonuniformCatmullRom(u.z,h.z,f.z,c.z,m,x,_)}else this.curveType==="catmullrom"&&(Dd.initCatmullRom(u.x,h.x,f.x,c.x,this.tension),Nd.initCatmullRom(u.y,h.y,f.y,c.y,this.tension),Id.initCatmullRom(u.z,h.z,f.z,c.z,this.tension));return i.set(Dd.calc(l),Nd.calc(l),Id.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jv(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function ZA(n,e){const t=1-n;return t*t*e}function JA(n,e){return 2*(1-n)*n*e}function jA(n,e){return n*n*e}function Bl(n,e,t,i){return ZA(n,e)+JA(n,t)+jA(n,i)}function QA(n,e){const t=1-n;return t*t*t*e}function eb(n,e){const t=1-n;return 3*t*t*n*e}function tb(n,e){return 3*(1-n)*n*n*e}function nb(n,e){return n*n*n*e}function zl(n,e,t,i,r){return QA(n,e)+eb(n,t)+tb(n,i)+nb(n,r)}class jS extends _r{constructor(e=new te,t=new te,i=new te,r=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new te){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(zl(e,r.x,s.x,o.x,a.x),zl(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ib extends _r{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(zl(e,r.x,s.x,o.x,a.x),zl(e,r.y,s.y,o.y,a.y),zl(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class QS extends _r{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cm extends _r{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eM extends _r{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Bl(e,r.x,s.x,o.x),Bl(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dg extends _r{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Bl(e,r.x,s.x,o.x),Bl(e,r.y,s.y,o.y),Bl(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pg extends _r{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Jv(a,l.x,u.x,c.x,h.x),Jv(a,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new te().fromArray(r))}return this}}var kf=Object.freeze({__proto__:null,ArcCurve:KA,CatmullRomCurve3:Ra,CubicBezierCurve:jS,CubicBezierCurve3:ib,EllipseCurve:fg,LineCurve:QS,LineCurve3:Cm,QuadraticBezierCurve:eM,QuadraticBezierCurve3:dg,SplineCurve:pg});class tM extends _r{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kf[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new kf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class jv extends tM{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new QS(this.currentPoint.clone(),new te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new eM(this.currentPoint.clone(),new te(e,t),new te(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new jS(this.currentPoint.clone(),new te(e,t),new te(i,r),new te(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new pg(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new fg(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Lu extends jv{constructor(e){super(e),this.uuid=$r(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new jv().fromJSON(r))}return this}}function rb(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=nM(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=ub(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,h=l;for(let f=t;f<r;f+=t){const p=n[f],m=n[f+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>h&&(h=m)}u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return du(s,o,t,a,l,u,0),o}function nM(n,e,t,i,r){let s;if(r===yb(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Qv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Qv(o/i|0,n[o],n[o+1],s);return s&&Ca(s,s.next)&&(mu(s),s=s.next),s}function xo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ca(t,t.next)||Bt(t.prev,t,t.next)===0)){if(mu(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function du(n,e,t,i,r,s,o){if(!n)return;!o&&s&&pb(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?ob(n,i,r,s):sb(n)){e.push(l.i,n.i,u.i),mu(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=ab(xo(n),e),du(n,e,t,i,r,s,2)):o===2&&lb(n,e,t,i,r,s):du(xo(n),e,t,i,r,s,1);break}}}function sb(n){const e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=f&&m.y>=h&&m.y<=p&&wl(r,a,s,l,o,u,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ob(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Bt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,h=s.y,f=o.y,p=Math.min(a,l,u),m=Math.min(c,h,f),x=Math.max(a,l,u),_=Math.max(c,h,f),d=Pm(p,m,e,t,i),v=Pm(x,_,e,t,i);let S=n.prevZ,w=n.nextZ;for(;S&&S.z>=d&&w&&w.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=m&&S.y<=_&&S!==r&&S!==o&&wl(a,c,l,h,u,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0||(S=S.prevZ,w.x>=p&&w.x<=x&&w.y>=m&&w.y<=_&&w!==r&&w!==o&&wl(a,c,l,h,u,f,w.x,w.y)&&Bt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;S&&S.z>=d;){if(S.x>=p&&S.x<=x&&S.y>=m&&S.y<=_&&S!==r&&S!==o&&wl(a,c,l,h,u,f,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;w&&w.z<=v;){if(w.x>=p&&w.x<=x&&w.y>=m&&w.y<=_&&w!==r&&w!==o&&wl(a,c,l,h,u,f,w.x,w.y)&&Bt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function ab(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ca(i,r)&&rM(i,t,t.next,r)&&pu(i,r)&&pu(r,i)&&(e.push(i.i,t.i,r.i),mu(t),mu(t.next),t=n=r),t=t.next}while(t!==n);return xo(t)}function lb(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_b(o,a)){let l=sM(o,a);o=xo(o,o.next),l=xo(l,l.next),du(o,e,t,i,r,s,0),du(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function ub(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=nM(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(gb(u))}r.sort(cb);for(let s=0;s<r.length;s++)t=fb(r[s],t);return t}function cb(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function fb(n,e){const t=hb(n,e);if(!t)return e;const i=sM(t,n);return xo(i,i.next),xo(t,t.next)}function hb(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Ca(n,t))return t;do{if(Ca(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&iM(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);pu(t,n)&&(h<c||h===c&&(t.x>o.x||t.x===o.x&&db(o,t)))&&(o=t,c=h)}t=t.next}while(t!==a);return o}function db(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function pb(n,e,t,i){let r=n;do r.z===0&&(r.z=Pm(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,mb(r)}function mb(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Pm(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function gb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function iM(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function wl(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&iM(n,e,t,i,r,s,o,a)}function _b(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!vb(n,e)&&(pu(n,e)&&pu(e,n)&&xb(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||Ca(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ca(n,e){return n.x===e.x&&n.y===e.y}function rM(n,e,t,i){const r=Ac(Bt(n,e,t)),s=Ac(Bt(n,e,i)),o=Ac(Bt(t,i,n)),a=Ac(Bt(t,i,e));return!!(r!==s&&o!==a||r===0&&Tc(n,t,e)||s===0&&Tc(n,i,e)||o===0&&Tc(t,n,i)||a===0&&Tc(t,e,i))}function Tc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ac(n){return n>0?1:n<0?-1:0}function vb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&rM(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function pu(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function xb(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sM(n,e){const t=Lm(n.i,n.x,n.y),i=Lm(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Qv(n,e,t,i){const r=Lm(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function mu(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yb(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Sb{static triangulate(e,t,i=2){return rb(e,t,i)}}class Nr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Nr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];ex(e),tx(i,e);let o=e.length;t.forEach(ex);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,tx(i,t[l]);const a=Sb.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function ex(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function tx(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class gu extends nn{constructor(e=new Lu([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new ht(r,3)),this.setAttribute("uv",new ht(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Mb;let S,w=!1,E,y,g,M;if(d){S=d.getSpacedPoints(c),w=!0,f=!1;const Q=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(c,Q),y=new F,g=new F,M=new F}f||(_=0,p=0,m=0,x=0);const R=a.extractPoints(u);let T=R.shape;const C=R.holes;!Nr.isClockWise(T)&&(T=T.reverse());for(let Q=0,de=C.length;Q<de;Q++){const ce=C[Q];Nr.isClockWise(ce)&&(C[Q]=ce.reverse())}function D(Q){const ce=10000000000000001e-36;let be=Q[0];for(let ve=1;ve<=Q.length;ve++){const Ke=ve%Q.length,Oe=Q[Ke],tt=Oe.x-be.x,st=Oe.y-be.y,gt=tt*tt+st*st,H=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(be.x),Math.abs(be.y)),Zt=ce*H*H;if(gt<=Zt){Q.splice(Ke,1),ve--;continue}be=Oe}}D(T),C.forEach(D);const I=C.length,P=T;for(let Q=0;Q<I;Q++){const de=C[Q];T=T.concat(de)}function B(Q,de,ce){return de||ft("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(de,ce)}const U=T.length;function k(Q,de,ce){let be,ve,Ke;const Oe=Q.x-de.x,tt=Q.y-de.y,st=ce.x-Q.x,gt=ce.y-Q.y,H=Oe*Oe+tt*tt,Zt=Oe*gt-tt*st;if(Math.abs(Zt)>Number.EPSILON){const nt=Math.sqrt(H),Mt=Math.sqrt(st*st+gt*gt),fe=de.x-tt/nt,Vt=de.y+Oe/nt,Ge=ce.x-gt/Mt,Ye=ce.y+st/Mt,L=((Ge-fe)*gt-(Ye-Vt)*st)/(Oe*gt-tt*st);be=fe+Oe*L-Q.x,ve=Vt+tt*L-Q.y;const A=be*be+ve*ve;if(A<=2)return new te(be,ve);Ke=Math.sqrt(A/2)}else{let nt=!1;Oe>Number.EPSILON?st>Number.EPSILON&&(nt=!0):Oe<-Number.EPSILON?st<-Number.EPSILON&&(nt=!0):Math.sign(tt)===Math.sign(gt)&&(nt=!0),nt?(be=-tt,ve=Oe,Ke=Math.sqrt(H)):(be=Oe,ve=tt,Ke=Math.sqrt(H/2))}return new te(be/Ke,ve/Ke)}const G=[];for(let Q=0,de=P.length,ce=de-1,be=Q+1;Q<de;Q++,ce++,be++)ce===de&&(ce=0),be===de&&(be=0),G[Q]=k(P[Q],P[ce],P[be]);const X=[];let ee,se=G.concat();for(let Q=0,de=I;Q<de;Q++){const ce=C[Q];ee=[];for(let be=0,ve=ce.length,Ke=ve-1,Oe=be+1;be<ve;be++,Ke++,Oe++)Ke===ve&&(Ke=0),Oe===ve&&(Oe=0),ee[be]=k(ce[be],ce[Ke],ce[Oe]);X.push(ee),se=se.concat(ee)}let Be;if(_===0)Be=Nr.triangulateShape(P,C);else{const Q=[],de=[];for(let ce=0;ce<_;ce++){const be=ce/_,ve=p*Math.cos(be*Math.PI/2),Ke=m*Math.sin(be*Math.PI/2)+x;for(let Oe=0,tt=P.length;Oe<tt;Oe++){const st=B(P[Oe],G[Oe],Ke);ze(st.x,st.y,-ve),be===0&&Q.push(st)}for(let Oe=0,tt=I;Oe<tt;Oe++){const st=C[Oe];ee=X[Oe];const gt=[];for(let H=0,Zt=st.length;H<Zt;H++){const nt=B(st[H],ee[H],Ke);ze(nt.x,nt.y,-ve),be===0&&gt.push(nt)}be===0&&de.push(gt)}}Be=Nr.triangulateShape(Q,de)}const q=Be.length,le=m+x;for(let Q=0;Q<U;Q++){const de=f?B(T[Q],se[Q],le):T[Q];w?(g.copy(E.normals[0]).multiplyScalar(de.x),y.copy(E.binormals[0]).multiplyScalar(de.y),M.copy(S[0]).add(g).add(y),ze(M.x,M.y,M.z)):ze(de.x,de.y,0)}for(let Q=1;Q<=c;Q++)for(let de=0;de<U;de++){const ce=f?B(T[de],se[de],le):T[de];w?(g.copy(E.normals[Q]).multiplyScalar(ce.x),y.copy(E.binormals[Q]).multiplyScalar(ce.y),M.copy(S[Q]).add(g).add(y),ze(M.x,M.y,M.z)):ze(ce.x,ce.y,h/c*Q)}for(let Q=_-1;Q>=0;Q--){const de=Q/_,ce=p*Math.cos(de*Math.PI/2),be=m*Math.sin(de*Math.PI/2)+x;for(let ve=0,Ke=P.length;ve<Ke;ve++){const Oe=B(P[ve],G[ve],be);ze(Oe.x,Oe.y,h+ce)}for(let ve=0,Ke=C.length;ve<Ke;ve++){const Oe=C[ve];ee=X[ve];for(let tt=0,st=Oe.length;tt<st;tt++){const gt=B(Oe[tt],ee[tt],be);w?ze(gt.x,gt.y+S[c-1].y,S[c-1].x+ce):ze(gt.x,gt.y,h+ce)}}}Ee(),Fe();function Ee(){const Q=r.length/3;if(f){let de=0,ce=U*de;for(let be=0;be<q;be++){const ve=Be[be];Rt(ve[2]+ce,ve[1]+ce,ve[0]+ce)}de=c+_*2,ce=U*de;for(let be=0;be<q;be++){const ve=Be[be];Rt(ve[0]+ce,ve[1]+ce,ve[2]+ce)}}else{for(let de=0;de<q;de++){const ce=Be[de];Rt(ce[2],ce[1],ce[0])}for(let de=0;de<q;de++){const ce=Be[de];Rt(ce[0]+U*c,ce[1]+U*c,ce[2]+U*c)}}i.addGroup(Q,r.length/3-Q,0)}function Fe(){const Q=r.length/3;let de=0;ye(P,de),de+=P.length;for(let ce=0,be=C.length;ce<be;ce++){const ve=C[ce];ye(ve,de),de+=ve.length}i.addGroup(Q,r.length/3-Q,1)}function ye(Q,de){let ce=Q.length;for(;--ce>=0;){const be=ce;let ve=ce-1;ve<0&&(ve=Q.length-1);for(let Ke=0,Oe=c+_*2;Ke<Oe;Ke++){const tt=U*Ke,st=U*(Ke+1),gt=de+be+tt,H=de+ve+tt,Zt=de+ve+st,nt=de+be+st;He(gt,H,Zt,nt)}}}function ze(Q,de,ce){l.push(Q),l.push(de),l.push(ce)}function Rt(Q,de,ce){et(Q),et(de),et(ce);const be=r.length/3,ve=v.generateTopUV(i,r,be-3,be-2,be-1);ct(ve[0]),ct(ve[1]),ct(ve[2])}function He(Q,de,ce,be){et(Q),et(de),et(be),et(de),et(ce),et(be);const ve=r.length/3,Ke=v.generateSideWallUV(i,r,ve-6,ve-3,ve-2,ve-1);ct(Ke[0]),ct(Ke[1]),ct(Ke[3]),ct(Ke[1]),ct(Ke[2]),ct(Ke[3])}function et(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function ct(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return wb(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new kf[r.type]().fromJSON(r)),new gu(i,e.options)}}const Mb={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new te(s,o),new te(a,l),new te(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],h=e[i*3+2],f=e[r*3],p=e[r*3+1],m=e[r*3+2],x=e[s*3],_=e[s*3+1],d=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new te(o,1-l),new te(u,1-h),new te(f,1-m),new te(x,1-d)]:[new te(a,1-l),new te(c,1-h),new te(p,1-m),new te(_,1-d)]}};function wb(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class mg extends nn{constructor(e=[new te(0,-.5),new te(.5,0),new te(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Je(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,h=new F,f=new te,p=new F,m=new F,x=new F;let _=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:_=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-_,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:_=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-_,p.z=d*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let v=0;v<=t;v++){const S=i+v*c*r,w=Math.sin(S),E=Math.cos(S);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*w,h.y=e[y].y,h.z=e[y].x*E,o.push(h.x,h.y,h.z),f.x=v/t,f.y=y/(e.length-1),a.push(f.x,f.y);const g=l[3*y+0]*w,M=l[3*y+1],R=l[3*y+0]*E;u.push(g,M,R)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){const w=S+v*e.length,E=w,y=w+e.length,g=w+e.length+1,M=w+1;s.push(E,y,M),s.push(g,M,y)}this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mg(e.points,e.segments,e.phiStart,e.phiLength)}}class Ut extends nn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,p=[],m=[],x=[],_=[];for(let d=0;d<c;d++){const v=d*f-o;for(let S=0;S<u;S++){const w=S*h-s;m.push(w,-v,0),x.push(0,0,1),_.push(S/a),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){const S=v+u*d,w=v+u*(d+1),E=v+1+u*(d+1),y=v+1+u*d;p.push(S,w,y),p.push(w,E,y)}this.setIndex(p),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.width,e.height,e.widthSegments,e.heightSegments)}}class gg extends nn{constructor(e=new Lu([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(s,3)),this.setAttribute("uv",new ht(o,2));function u(c){const h=r.length/3,f=c.extractPoints(t);let p=f.shape;const m=f.holes;Nr.isClockWise(p)===!1&&(p=p.reverse());for(let _=0,d=m.length;_<d;_++){const v=m[_];Nr.isClockWise(v)===!0&&(m[_]=v.reverse())}const x=Nr.triangulateShape(p,m);for(let _=0,d=m.length;_<d;_++){const v=m[_];p=p.concat(v)}for(let _=0,d=p.length;_<d;_++){const v=p[_];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let _=0,d=x.length;_<d;_++){const v=x[_],S=v[0]+h,w=v[1]+h,E=v[2]+h;i.push(S,w,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Eb(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new gg(i,e.curveSegments)}}function Eb(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Wr extends nn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new F,f=new F,p=[],m=[],x=[],_=[];for(let d=0;d<=i;d++){const v=[],S=d/i,w=o+S*a,E=e*Math.cos(w),y=Math.sqrt(e*e-E*E);let g=0;d===0&&o===0?g=.5/t:d===i&&l===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){const R=M/t,T=r+R*s;h.x=-y*Math.cos(T),h.y=E,h.z=y*Math.sin(T),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),_.push(R+g,1-S),v.push(u++)}c.push(v)}for(let d=0;d<i;d++)for(let v=0;v<t;v++){const S=c[d][v+1],w=c[d][v],E=c[d+1][v],y=c[d+1][v+1];(d!==0||o>0)&&p.push(S,w,y),(d!==i-1||l<Math.PI)&&p.push(w,E,y)}this.setIndex(p),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _g extends nn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],h=[],f=new F,p=new F,m=new F;for(let x=0;x<=i;x++){const _=o+x/i*a;for(let d=0;d<=r;d++){const v=d/r*s;p.x=(e+t*Math.cos(_))*Math.cos(v),p.y=(e+t*Math.cos(_))*Math.sin(v),p.z=t*Math.sin(_),u.push(p.x,p.y,p.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(p,f).normalize(),c.push(m.x,m.y,m.z),h.push(d/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let _=1;_<=r;_++){const d=(r+1)*x+_-1,v=(r+1)*(x-1)+_-1,S=(r+1)*(x-1)+_,w=(r+1)*x+_;l.push(d,v,w),l.push(v,S,w)}this.setIndex(l),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _g(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class To extends nn{constructor(e=new dg(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new F,l=new F,u=new te;let c=new F;const h=[],f=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(p,2));function x(){for(let S=0;S<t;S++)_(S);_(s===!1?t:0),v(),d()}function _(S){c=e.getPointAt(S/t,c);const w=o.normals[S],E=o.binormals[S];for(let y=0;y<=r;y++){const g=y/r*Math.PI*2,M=Math.sin(g),R=-Math.cos(g);l.x=R*w.x+M*E.x,l.y=R*w.y+M*E.y,l.z=R*w.z+M*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let S=1;S<=t;S++)for(let w=1;w<=r;w++){const E=(r+1)*(S-1)+(w-1),y=(r+1)*S+(w-1),g=(r+1)*S+w,M=(r+1)*(S-1)+w;m.push(E,y,M),m.push(y,g,M)}}function v(){for(let S=0;S<=t;S++)for(let w=0;w<=r;w++)u.x=S/t,u.y=w/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new To(new kf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Pa(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(nx(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(nx(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function In(n){const e={};for(let t=0;t<n.length;t++){const i=Pa(n[t]);for(const r in i)e[r]=i[r]}return e}function nx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tb(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function oM(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const La={clone:Pa,merge:In};var Ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dt extends Eo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ab,this.fragmentShader=bb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pa(e.uniforms),this.uniformsGroups=Tb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(r.value);break;case"v2":this.uniforms[i].value=new te().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new St().fromArray(r.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class aM extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kn extends Eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bm,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rb extends Kn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Cb extends Eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pb extends Eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ud={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ix(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ix(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ix(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Lb{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,s===!1&&r.onStart!==void 0&&r.onStart(c,o,a),s=!0},this.itemEnd=function(c){o++,r.onProgress!==void 0&&r.onProgress(c,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){const h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,f=u.length;h<f;h+=2){const p=u[h],m=u[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Db=new Lb;class vg{constructor(e){this.manager=e!==void 0?e:Db,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}vg.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vo=new WeakMap;class Nb extends vg{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ud.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Vo.get(o);h===void 0&&(h=[],Vo.set(o,h)),h.push({onLoad:t,onError:r})}return o}const a=cu("img");function l(){c(),t&&t(this);const h=Vo.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onLoad&&p.onLoad(this)}Vo.delete(this),s.manager.itemEnd(e)}function u(h){c(),r&&r(h),Ud.remove(`image:${e}`);const f=Vo.get(this)||[];for(let p=0;p<f.length;p++){const m=f[p];m.onError&&m.onError(h)}Vo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ud.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class lM extends vg{constructor(e){super(e)}load(e,t,i,r){const s=new hn,o=new Nb(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class uM extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class gh extends uM{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Fd=new ut,rx=new F,sx=new F;class Ib{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hu,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;rx.setFromMatrixPosition(e.matrixWorld),t.position.copy(rx),sx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===uu||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const bc=new F,Rc=new Ga,nr=new F;class cM extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bc,Rc,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Rc,nr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(bc,Rc,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Rc,nr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const ns=new F,ox=new te,ax=new te;class bi extends cM{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fu*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,ox,ax),t.subVectors(ax,ox)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ol*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ub extends Ib{constructor(){super(new bi(90,1,.5,500)),this.isPointLightShadow=!0}}class fM extends uM{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ub}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class hM extends cM{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Wo=-90,Xo=1;class xg extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new bi(Wo,Xo,e,t);r.layers=this.layers,this.add(r);const s=new bi(Wo,Xo,e,t);s.layers=this.layers,this.add(s);const o=new bi(Wo,Xo,e,t);o.layers=this.layers,this.add(o);const a=new bi(Wo,Xo,e,t);a.layers=this.layers,this.add(a);const l=new bi(Wo,Xo,e,t);l.layers=this.layers,this.add(l);const u=new bi(Wo,Xo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uu)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Fb extends bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Ob{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=kb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function kb(){this._document.hidden===!1&&this.reset()}const lx=new ut;class Bb{constructor(e,t,i=0,r=1/0){this.ray=new ug(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new lg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ft("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lx),this}intersectObject(e,t=!0,i=[]){return Dm(e,this,i,t),i.sort(ux),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Dm(e[r],this,i,t);return i.sort(ux),i}}function ux(n,e){return n.distance-e.distance}function Dm(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Dm(s[o],e,t,!0)}}const Kg=class Kg{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Kg.prototype.isMatrix2=!0;let cx=Kg;function fx(n,e,t,i){const r=zb(i);switch(t){case NS:return n*e;case eg:return n*e/r.components*r.byteLength;case tg:return n*e/r.components*r.byteLength;case _o:return n*e*2/r.components*r.byteLength;case ng:return n*e*2/r.components*r.byteLength;case IS:return n*e*3/r.components*r.byteLength;case cr:return n*e*4/r.components*r.byteLength;case ig:return n*e*4/r.components*r.byteLength;case Kc:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jc:case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jp:case em:return Math.max(n,16)*Math.max(e,8)/4;case Jp:case Qp:return Math.max(n,8)*Math.max(e,8)/2;case tm:case nm:case rm:case sm:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case im:case Lf:case om:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case am:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lm:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case um:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cm:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fm:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hm:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dm:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pm:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mm:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gm:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _m:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vm:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case xm:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ym:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sm:case Mm:case wm:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Em:case Tm:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Df:case Am:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zb(n){switch(n){case li:case CS:return{byteLength:1,components:1};case lu:case PS:case Rn:return{byteLength:2,components:1};case j0:case Q0:return{byteLength:2,components:4};case mr:case J0:case ui:return{byteLength:4,components:1};case LS:case DS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:W0}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=W0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dM(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Hb(n){const e=new WeakMap;function t(l,u){const c=l.array,h=l.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,c,h),l.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,u,c){const h=u.array,f=u.updateRanges;if(n.bindBuffer(c,l),f.length===0)n.bufferSubData(c,0,h);else{f.sort(r);let p=0;for(let m=1;m<f.length;m++){const x=f[p],_=f[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++p,f[p]=_)}f.length=p+1;for(let m=0,x=f.length;m<x;m++){const _=f[m];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l,u){return l.start-u.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function a(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,t(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,u),c.version=l.version}}return{get:s,remove:o,update:a}}var Gb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Wb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$b=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Kb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Jb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eR=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,tR=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,nR=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,iR=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,aR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fR=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hR=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_R="gl_FragColor = linearToOutputTexel( gl_FragColor );",vR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xR=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,SR=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,MR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wR=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ER=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,AR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,RR=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,CR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,PR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LR=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,DR=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,NR=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,IR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,UR=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OR=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kR=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,BR=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,zR=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,HR=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,GR=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VR=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,WR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,XR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$R=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,KR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,JR=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tC=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iC=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,oC=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,aC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cC=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gC=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_C=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,MC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wC=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,EC=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,TC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,AC=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RC=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,CC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PC=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,LC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DC=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IC=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,UC=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,FC=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,OC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,BC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const HC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,GC=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WC=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qC=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$C=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,KC=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ZC=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,JC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QC=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,n3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,o3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,l3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,u3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,h3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,g3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,y3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Gb,alphahash_pars_fragment:Vb,alphamap_fragment:Wb,alphamap_pars_fragment:Xb,alphatest_fragment:Yb,alphatest_pars_fragment:qb,aomap_fragment:$b,aomap_pars_fragment:Kb,batching_pars_vertex:Zb,batching_vertex:Jb,begin_vertex:jb,beginnormal_vertex:Qb,bsdfs:eR,iridescence_fragment:tR,bumpmap_pars_fragment:nR,clipping_planes_fragment:iR,clipping_planes_pars_fragment:rR,clipping_planes_pars_vertex:sR,clipping_planes_vertex:oR,color_fragment:aR,color_pars_fragment:lR,color_pars_vertex:uR,color_vertex:cR,common:fR,defaultnormal_vertex:hR,displacementmap_pars_vertex:dR,displacementmap_vertex:pR,emissivemap_fragment:mR,emissivemap_pars_fragment:gR,colorspace_fragment:_R,colorspace_pars_fragment:vR,envmap_fragment:xR,envmap_common_pars_fragment:yR,envmap_pars_fragment:SR,envmap_pars_vertex:MR,envmap_physical_pars_fragment:NR,envmap_vertex:wR,fog_vertex:ER,fog_pars_vertex:TR,fog_fragment:AR,fog_pars_fragment:bR,gradientmap_pars_fragment:RR,lightmap_pars_fragment:CR,lights_lambert_fragment:PR,lights_lambert_pars_fragment:LR,lights_pars_begin:DR,lights_toon_fragment:IR,lights_toon_pars_fragment:UR,lights_phong_fragment:FR,lights_phong_pars_fragment:OR,lights_physical_fragment:kR,lights_physical_pars_fragment:BR,lights_fragment_begin:zR,lights_fragment_maps:HR,lights_fragment_end:GR,lightprobes_pars_fragment:VR,logdepthbuf_fragment:WR,logdepthbuf_pars_fragment:XR,logdepthbuf_pars_vertex:YR,logdepthbuf_vertex:qR,map_fragment:$R,map_pars_fragment:KR,map_particle_fragment:ZR,map_particle_pars_fragment:JR,metalnessmap_fragment:jR,metalnessmap_pars_fragment:QR,morphinstance_vertex:eC,morphcolor_vertex:tC,morphnormal_vertex:nC,morphtarget_pars_vertex:iC,morphtarget_vertex:rC,normal_fragment_begin:sC,normal_fragment_maps:oC,normal_pars_fragment:aC,normal_pars_vertex:lC,normal_vertex:uC,normalmap_pars_fragment:cC,clearcoat_normal_fragment_begin:fC,clearcoat_normal_fragment_maps:hC,clearcoat_pars_fragment:dC,iridescence_pars_fragment:pC,opaque_fragment:mC,packing:gC,premultiplied_alpha_fragment:_C,project_vertex:vC,dithering_fragment:xC,dithering_pars_fragment:yC,roughnessmap_fragment:SC,roughnessmap_pars_fragment:MC,shadowmap_pars_fragment:wC,shadowmap_pars_vertex:EC,shadowmap_vertex:TC,shadowmask_pars_fragment:AC,skinbase_vertex:bC,skinning_pars_vertex:RC,skinning_vertex:CC,skinnormal_vertex:PC,specularmap_fragment:LC,specularmap_pars_fragment:DC,tonemapping_fragment:NC,tonemapping_pars_fragment:IC,transmission_fragment:UC,transmission_pars_fragment:FC,uv_pars_fragment:OC,uv_pars_vertex:kC,uv_vertex:BC,worldpos_vertex:zC,background_vert:HC,background_frag:GC,backgroundCube_vert:VC,backgroundCube_frag:WC,cube_vert:XC,cube_frag:YC,depth_vert:qC,depth_frag:$C,distance_vert:KC,distance_frag:ZC,equirect_vert:JC,equirect_frag:jC,linedashed_vert:QC,linedashed_frag:e3,meshbasic_vert:t3,meshbasic_frag:n3,meshlambert_vert:i3,meshlambert_frag:r3,meshmatcap_vert:s3,meshmatcap_frag:o3,meshnormal_vert:a3,meshnormal_frag:l3,meshphong_vert:u3,meshphong_frag:c3,meshphysical_vert:f3,meshphysical_frag:h3,meshtoon_vert:d3,meshtoon_frag:p3,points_vert:m3,points_frag:g3,shadow_vert:_3,shadow_frag:v3,sprite_vert:x3,sprite_frag:y3};class yg extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new KS(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Wa(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:Pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:io});s.uniforms.tEquirect.value=t;const o=new Ve(r,s),a=t.minFilter;return t.minFilter===Ta&&(t.minFilter=Wn),new xg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class pM{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xg(1,10,null),this._boxMesh=new Ve(new Wa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Rs||e.mapping===go?(this._cubemapMaterial===null&&(this._cubemapMaterial=dx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Bf(n,e,t){return new yg(n,{minFilter:Ta,generateMipmaps:e,type:Rn,colorSpace:Nf,depthBuffer:t})}function Xa(n,e,t){return new Dt({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:$n,blending:io,depthTest:!1,depthWrite:!1})}function hx(n){return Xa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dx(n){return Xa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const S3=256,px=256,M3=512;class w3{constructor(e){this._cubeMapGenerator=new pM(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Ff(6/s),16),S3),a=Math.min(2*o,px),l=2/a,u=2/o,c=Math.max(Math.sqrt(Math.max(s*s-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Bf(o,!1,!1),i.texture.minFilter=Wn);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=E3());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,r=e.mapping===Rs||e.mapping===go?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ff(r),px),M3);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bf(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function E3(){return Xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const we={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ar={basic:{uniforms:In([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:In([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:In([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:In([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:In([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:In([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:In([we.points,we.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:In([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:In([we.common,we.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:In([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:In([we.sprite,we.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:In([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:In([we.lights,we.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ar.physical={uniforms:In([ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Cc={r:0,b:0,g:0},T3=new ut,mM=new $e;mM.set(-1,0,0,0,1,0,0,0,1);function A3(n,e,t,i,r,s){const o=new Ae(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null,p=new WeakMap,m=null;function x(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){const g=y.mapping;(g===Rs||g===go||g===qc||g===$c)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=_(E):y=e.get(y)}return y}function _(E){const y=E.background;let g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));const M=E.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==M){const R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new w3(n)),g.renderTarget=m.fromTexture(y,M,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function d(E){let y=!1;const g=x(E);g===null?S(o,a):g&&g.isColor&&(S(g,1),y=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,y){const g=x(y);g&&g.isCubeTexture?(u===void 0&&(u=new Ve(new Wa(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Pa(ar.backgroundCube.uniforms),vertexShader:ar.backgroundCube.vertexShader,fragmentShader:ar.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T3.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(mM),u.material.toneMapped=at.getTransfer(g.colorSpace)!==xt,(c!==g||h!==g.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=g,h=g.version,f=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ve(new Ut(2,2),new Dt({name:"BackgroundMaterial",uniforms:Pa(ar.background.uniforms),vertexShader:ar.background.vertexShader,fragmentShader:ar.background.fragmentShader,side:mo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(g.colorSpace)!==xt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||h!==g.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=g,h=g.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,y){E.getRGB(Cc,oM(n)),t.buffers.color.setClear(Cc.r,Cc.g,Cc.b,y,s)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),a=y,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:d,addToRenderList:v,dispose:w}}function b3(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(C,N,D,I,P){let B=!1;const U=h(C,I,D,N);s!==U&&(s=U,u(s.object)),B=p(C,I,D,P),B&&m(C,I,D,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,w(C,N,D,I),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function u(C){return n.bindVertexArray(C)}function c(C){return n.deleteVertexArray(C)}function h(C,N,D,I){const P=I.wireframe===!0;let B=i[N.id];B===void 0&&(B={},i[N.id]=B);const U=C.isInstancedMesh===!0?C.id:0;let k=B[U];k===void 0&&(k={},B[U]=k);let G=k[D.id];G===void 0&&(G={},k[D.id]=G);let X=G[P];return X===void 0&&(X=f(l()),G[P]=X),X}function f(C){const N=[],D=[],I=[];for(let P=0;P<t;P++)N[P]=0,D[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:I,object:C,attributes:{},index:null}}function p(C,N,D,I){const P=s.attributes,B=N.attributes;let U=0;const k=D.getAttributes();for(const G in k)if(k[G].location>=0){const ee=P[G];let se=B[G];if(se===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(se=C.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;U++}return s.attributesNum!==U||s.index!==I}function m(C,N,D,I){const P={},B=N.attributes;let U=0;const k=D.getAttributes();for(const G in k)if(k[G].location>=0){let ee=B[G];ee===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor));const se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),P[G]=se,U++}s.attributes=P,s.attributesNum=U,s.index=I}function x(){const C=s.newAttributes;for(let N=0,D=C.length;N<D;N++)C[N]=0}function _(C){d(C,0)}function d(C,N){const D=s.newAttributes,I=s.enabledAttributes,P=s.attributeDivisors;D[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),P[C]!==N&&(n.vertexAttribDivisor(C,N),P[C]=N)}function v(){const C=s.newAttributes,N=s.enabledAttributes;for(let D=0,I=N.length;D<I;D++)N[D]!==C[D]&&(n.disableVertexAttribArray(D),N[D]=0)}function S(C,N,D,I,P,B,U){U===!0?n.vertexAttribIPointer(C,N,D,P,B):n.vertexAttribPointer(C,N,D,I,P,B)}function w(C,N,D,I){x();const P=I.attributes,B=D.getAttributes(),U=N.defaultAttributeValues;for(const k in B){const G=B[k];if(G.location>=0){let X=P[k];if(X===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){const ee=X.normalized,se=X.itemSize,Be=e.get(X);if(Be===void 0)continue;const q=Be.buffer,le=Be.type,Ee=Be.bytesPerElement,Fe=le===n.INT||le===n.UNSIGNED_INT||X.gpuType===J0;if(X.isInterleavedBufferAttribute){const ye=X.data,ze=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Rt=X.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let He=0;He<G.locationSize;He++)d(G.location+He,ye.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let He=0;He<G.locationSize;He++)_(G.location+He);n.bindBuffer(n.ARRAY_BUFFER,q);for(let He=0;He<G.locationSize;He++)S(G.location+He,se/G.locationSize,le,ee,ze*Ee,(Rt+se/G.locationSize*He)*Ee,Fe)}else{if(X.isInstancedBufferAttribute){for(let ye=0;ye<G.locationSize;ye++)d(G.location+ye,X.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ye=0;ye<G.locationSize;ye++)_(G.location+ye);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ye=0;ye<G.locationSize;ye++)S(G.location+ye,se/G.locationSize,le,ee,se*Ee,se/G.locationSize*ye*Ee,Fe)}}else if(U!==void 0){const ee=U[k];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(G.location,ee);break;case 3:n.vertexAttrib3fv(G.location,ee);break;case 4:n.vertexAttrib4fv(G.location,ee);break;default:n.vertexAttrib1fv(G.location,ee)}}}}v()}function E(){R();for(const C in i){const N=i[C];for(const D in N){const I=N[D];for(const P in I){const B=I[P];for(const U in B)c(B[U].object),delete B[U];delete I[P]}}delete i[C]}}function y(C){if(i[C.id]===void 0)return;const N=i[C.id];for(const D in N){const I=N[D];for(const P in I){const B=I[P];for(const U in B)c(B[U].object),delete B[U];delete I[P]}}delete i[C.id]}function g(C){for(const N in i){const D=i[N];for(const I in D){const P=D[I];if(P[C.id]===void 0)continue;const B=P[C.id];for(const U in B)c(B[U].object),delete B[U];delete P[C.id]}}}function M(C){for(const N in i){const D=i[N],I=C.isInstancedMesh===!0?C.id:0,P=D[I];if(P!==void 0){for(const B in P){const U=P[B];for(const k in U)c(U[k].object),delete U[k];delete P[B]}delete D[I],Object.keys(D).length===0&&delete i[N]}}}function R(){T(),o=!0,s!==r&&(s=r,u(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:_,disableUnusedAttributes:v}}function R3(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let p=0;p<c;p++)f+=u[p];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function C3(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==cr&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const M=g===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==li&&g!==ui&&!M&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(qe("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:w,maxSamples:E,samples:y}}function P3(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ar,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,p){const m=h.clippingPlanes,x=h.clipIntersection,_=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!_)s?c(null):u();else{const v=s?0:i,S=v*4;let w=d.clippingState||null;l.value=w,w=c(m,f,S,p);for(let E=0;E!==S;++E)w[E]=t[E];d.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,p,m){const x=h!==null?h.length:0;let _=null;if(x!==0){if(_=l.value,m!==!0||_===null){const d=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(_===null||_.length<d)&&(_=new Float32Array(d));for(let S=0,w=p;S!==x;++S,w+=4)o.copy(h[S]).applyMatrix4(v,a),o.normal.toArray(_,w),_[w+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}const mx=256,L3=3,D3=20,gM=256,_M=16,N3=3,I3=new F,U3=new Ae;class _u{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pM(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=I3}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(U3));const _=new xg(i,r,c);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mx,Ff(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===go?this._setSize(e.image.length===0?mx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Bf(e,!1,!1),i=Math.log2(e)-L3;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F3(),this._integrationMaterial=O3());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/_M);for(let o=0;o<=i;o++){const a=_u.lodToRoughness(o,i);if(o>i-N3)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(gM*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function F3(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gM}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function O3(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_M}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function k3(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function B3(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?o(f):s(f)}function s(f){if(f&&f.isTexture){const p=f.mapping;if(p===qc||p===$c)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const x=new yg(m.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,m=p===qc||p===$c,x=p===Rs||p===go;if(m||x){let _=t.get(f);const d=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new _u(n)),_=m?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const v=f.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new _u(n)),_=m?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function a(f,p){return p===qc?f.mapping=Rs:p===$c&&(f.mapping=go),f}function l(f){let p=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function u(f){const p=f.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(f){const p=f.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function z3(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&qi("WebGLRenderer: "+i+" extension not supported."),r}}}function H3(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function c(m){const x=m.attributes;for(const _ in x)e.update(x[_],n.ARRAY_BUFFER)}function h(m){const x=m.index,_=m.attributes.position;let d=0;if(_===void 0)return;const v=x!==null?x.count:_.count-1,S=_.count>=65535?WS:VS,w=new S(Math.ceil(v/3)*6,1),E=w.array;if(x!==null){const g=x.array;d=x.version;for(let M=0,R=0;M<v;M+=3){const T=g[M+0],C=g[M+1],N=g[M+2];E[R++]=T,E[R++]=C,E[R++]=C,E[R++]=N,E[R++]=N,E[R++]=T}}else{d=_.version;for(let g=0,M=0;g<v;g+=3){const R=g+0,T=g+1,C=g+2;E[M++]=R,E[M++]=T,E[M++]=T,E[M++]=C,E[M++]=C,E[M++]=R}}w.version=d;const y=s.get(m);y&&e.remove(y),s.set(m,w)}function f(m){const x=s.get(m);if(x){const _=m.index;_!==null&&x.version<_.version&&h(m)}else h(m);return s.get(m)}function p(){for(const m in r){const x=r[m].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:f,dispose:p}}function G3(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,h*o,p),t.update(f,i,p))}function c(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,p);let x=0;for(let _=0;_<p;_++)x+=f[_];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function V3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function W3(n,e,t){const i=new WeakMap,r=new St;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let T=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var p=T;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let w=0;m===!0&&(w=1),x===!0&&(w=2),_===!0&&(w=3);let E=a.attributes.position.count*w,y=1;E>e.maxTextureSize&&(y=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const g=new Float32Array(E*y*4*h),M=new zS(g,E,y,h);M.type=ui,M.needsUpdate=!0;const R=w*4;for(let C=0;C<h;C++){const N=d[C],D=v[C],I=S[C],P=E*y*4*C;for(let B=0;B<N.count;B++){const U=B*R;m===!0&&(r.fromBufferAttribute(N,B),g[P+U+0]=r.x,g[P+U+1]=r.y,g[P+U+2]=r.z,g[P+U+3]=0),x===!0&&(r.fromBufferAttribute(D,B),g[P+U+4]=r.x,g[P+U+5]=r.y,g[P+U+6]=r.z,g[P+U+7]=0),_===!0&&(r.fromBufferAttribute(I,B),g[P+U+8]=r.x,g[P+U+9]=r.y,g[P+U+10]=r.z,g[P+U+11]=I.itemSize===4?r.w:1)}}f={count:h,texture:M,size:new te(E,y)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<u.length;_++)m+=u[_];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function X3(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const Y3={[X0]:"LINEAR_TONE_MAPPING",[Y0]:"REINHARD_TONE_MAPPING",[q0]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[K0]:"AGX_TONE_MAPPING",[Z0]:"NEUTRAL_TONE_MAPPING",[$0]:"CUSTOM_TONE_MAPPING"};function q3(n,e,t,i,r,s){const o=new Cn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new nn;c.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ht([0,2,0,0,2,0],2));const h=new aM({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ve(c,h),p=new hM(-1,1,1,-1,0,1);let m=null,x=null,_=!1,d,v=null,S=[],w=!1,E=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let M=0;M<S.length;M++){const R=S[M];R.setSize&&R.setSize(y,g)}},this.setEffects=function(y){S=y,w=S.length>0&&S[0].isRenderPass===!0;const g=o.width,M=o.height;S.length>0&&a===null&&(a=new Cn(g,M,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(g,M,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));const R=r===!0&&S.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&u===null&&(u=new ba(g,M),s===!0&&(u.format=Rr,u.type=Aa)),o.dispose(),o.depthTexture=R?u:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<S.length;T++){const C=S[T];C.setSize&&C.setSize(g,M),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(y,g){if(_||y.toneMapping===Fr&&S.length===0)return!1;if(v=g,g!==null){const M=g.width,R=g.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return w===!1&&y.setRenderTarget(o),d=y.toneMapping,y.toneMapping=Fr,!0},this.hasRenderPass=function(){return w},this.end=function(y){y.toneMapping=d,_=!0;const g=performance.now(),M=(g-E)/1e3;E=g;let R=o,T=a;for(let C=0;C<S.length;C++){const N=S[C];N.enabled!==!1&&(N.render(y,T,R,M),N.needsSwap!==!1&&(R=T,T=T===a?l:a))}if(m!==y.outputColorSpace||x!==y.toneMapping){m=y.outputColorSpace,x=y.toneMapping,h.defines={},at.getTransfer(m)===xt&&(h.defines.SRGB_TRANSFER="");const C=Y3[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(v),y.render(f,p),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),h.dispose()}}const vM=new hn,xM=new ba(1,1),yM=new ZS(1),SM=new zS,MM=new RA,wM=new KS,gx=[],_x=[],vx=new Float32Array(16),xx=new Float32Array(9),yx=new Float32Array(4);function Ya(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=gx[r];if(s===void 0&&(s=new Float32Array(r),gx[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _h(n,e){let t=_x[e];t===void 0&&(t=new Int32Array(e),_x[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function Z3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function J3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function j3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;yx.set(i),n.uniformMatrix2fv(this.addr,!1,yx),ln(t,i)}}function Q3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;xx.set(i),n.uniformMatrix3fv(this.addr,!1,xx),ln(t,i)}}function eP(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;vx.set(i),n.uniformMatrix4fv(this.addr,!1,vx),ln(t,i)}}function tP(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function iP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function rP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function sP(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function oP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function aP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function lP(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function vh(n){return n.version===0&&(n.compareFunction=OS,n.needsUpdate=!0),n}function uP(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=vh(xM):s=vM,t.setTexture2D(e||s,r)}function cP(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||MM,r)}function fP(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=vh(yM):s=wM,t.setTextureCube(e||s,r)}function hP(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||SM,r)}function dP(n){switch(n){case 5126:return $3;case 35664:return K3;case 35665:return Z3;case 35666:return J3;case 35674:return j3;case 35675:return Q3;case 35676:return eP;case 5124:case 35670:return tP;case 35667:case 35671:return nP;case 35668:case 35672:return iP;case 35669:case 35673:return rP;case 5125:return sP;case 36294:return oP;case 36295:return aP;case 36296:return lP;case 35678:case 36198:case 36298:case 36306:case 35682:return uP;case 35679:case 36299:case 36307:return cP;case 35680:case 36300:case 36308:case 36293:return fP;case 36289:case 36303:case 36311:case 36292:return hP}}function pP(n,e){n.uniform1fv(this.addr,e)}function mP(n,e){const t=Ya(e,this.size,2);n.uniform2fv(this.addr,t)}function gP(n,e){const t=Ya(e,this.size,3);n.uniform3fv(this.addr,t)}function _P(n,e){const t=Ya(e,this.size,4);n.uniform4fv(this.addr,t)}function vP(n,e){const t=Ya(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xP(n,e){const t=Ya(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yP(n,e){const t=Ya(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function SP(n,e){n.uniform1iv(this.addr,e)}function MP(n,e){n.uniform2iv(this.addr,e)}function wP(n,e){n.uniform3iv(this.addr,e)}function EP(n,e){n.uniform4iv(this.addr,e)}function TP(n,e){n.uniform1uiv(this.addr,e)}function AP(n,e){n.uniform2uiv(this.addr,e)}function bP(n,e){n.uniform3uiv(this.addr,e)}function RP(n,e){n.uniform4uiv(this.addr,e)}function CP(n,e,t){const i=this.cache,r=e.length,s=_h(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=vh(xM):o=vM;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function PP(n,e,t){const i=this.cache,r=e.length,s=_h(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||MM,s[o])}function LP(n,e,t){const i=this.cache,r=e.length,s=_h(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=vh(yM):o=wM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function DP(n,e,t){const i=this.cache,r=e.length,s=_h(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||SM,s[o])}function NP(n){switch(n){case 5126:return pP;case 35664:return mP;case 35665:return gP;case 35666:return _P;case 35674:return vP;case 35675:return xP;case 35676:return yP;case 5124:case 35670:return SP;case 35667:case 35671:return MP;case 35668:case 35672:return wP;case 35669:case 35673:return EP;case 5125:return TP;case 36294:return AP;case 36295:return bP;case 36296:return RP;case 35678:case 36198:case 36298:case 36306:case 35682:return CP;case 35679:case 36299:case 36307:return PP;case 35680:case 36300:case 36308:case 36293:return LP;case 36289:case 36303:case 36311:case 36292:return DP}}class IP{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dP(t.type)}}class UP{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NP(t.type)}}class FP{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Od=/(\w+)(\])?(\[|\.)?/g;function Sx(n,e){n.seq.push(e),n.map[e.id]=e}function OP(n,e,t){const i=n.name,r=i.length;for(Od.lastIndex=0;;){const s=Od.exec(i),o=Od.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Sx(t,u===void 0?new IP(a,n,e):new UP(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new FP(a),Sx(t,h)),t=h}}}class Qc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);OP(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Mx(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const kP=37297;let BP=0;function zP(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const wx=new $e;function HP(n){at._getMatrix(wx,at.workingColorSpace,n);const e=`mat3( ${wx.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case If:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ex(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zP(n.getShaderSource(e),a)}else return s}function GP(n,e){const t=HP(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const VP={[X0]:"Linear",[Y0]:"Reinhard",[q0]:"Cineon",[hh]:"ACESFilmic",[K0]:"AgX",[Z0]:"Neutral",[$0]:"Custom"};function WP(n,e){const t=VP[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pc=new F;function XP(){at.getLuminanceCoefficients(Pc);const n=Pc.x.toFixed(4),e=Pc.y.toFixed(4),t=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YP(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function qP(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $P(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function El(n){return n!==""}function Tx(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ax(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const KP=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nm(n){return n.replace(KP,ZP)}function ZP(n,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nm(t)}const JP=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bx(n){return n.replace(JP,jP)}function jP(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const QP={[Yc]:"SHADOWMAP_TYPE_PCF",[Ml]:"SHADOWMAP_TYPE_VSM"};function eL(n){return QP[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tL={[go]:"ENVMAP_MODE_REFRACTION"};function nL(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tL[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iL={[bS]:"ENVMAP_BLENDING_MULTIPLY",[q2]:"ENVMAP_BLENDING_MIX",[$2]:"ENVMAP_BLENDING_ADD"};function rL(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iL[n.combine]||"ENVMAP_BLENDING_NONE"}function sL(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=eL(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=nL(t),h=rL(t),f=YP(t),p=qP(s),m=r.createProgram();let x,_,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(El).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(El).join(`
`),_.length>0&&(_+=`
`)):(x=[Rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),_=[Rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Fr?WP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,GP("linearToOutputTexel",t.outputColorSpace),XP(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(El).join(`
`)),o=Nm(o),o=Tx(o,t),o=Ax(o,t),a=Nm(a),a=Tx(a,t),a=Ax(a,t),o=bx(o),a=bx(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===yv?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const v=d+x+o,S=d+_+a,w=Mx(r,r.VERTEX_SHADER,v),E=Mx(r,r.FRAGMENT_SHADER,S);r.attachShader(m,w),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function y(T){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(m)||"",N=r.getShaderInfoLog(w)||"",D=r.getShaderInfoLog(E)||"",I=C.trim(),P=N.trim(),B=D.trim();let U=!0,k=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,w,E);else{const G=Ex(r,w,"vertex"),X=Ex(r,E,"fragment");ft("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+G+`
`+X)}else I!==""?qe("WebGLProgram: Program Info Log:",I):(P===""||B==="")&&(k=!1);k&&(T.diagnostics={runnable:U,programLog:I,vertexShader:{log:P,prefix:x},fragmentShader:{log:B,prefix:_}})}r.deleteShader(w),r.deleteShader(E),g=new Qc(r,m),M=$P(r,m)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,kP)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BP++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}let oL=0;class aL{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new lL(e),t.set(e,i)),i}}class lL{constructor(e){this.id=oL++,this.code=e,this.usedTimes=0}}function uL(n){return n===_o||n===Lf||n===Df}function cL(n,e,t,i,r,s){const o=new lg,a=new aL,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,M,R,T,C,N){const D=T.fog,I=C.geometry,P=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=e.get(g.envMap||P,B),k=f[g.type];let G=i.precision;g.precision!==null&&(G=i.getMaxPrecision(g.precision),G!==g.precision&&qe("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));const X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=X!==void 0?X.length:0;let se=0;I.morphAttributes.position!==void 0&&(se=1),I.morphAttributes.normal!==void 0&&(se=2),I.morphAttributes.color!==void 0&&(se=3);let Be,q,le,Ee;if(k){const Me=ar[k];Be=Me.vertexShader,q=Me.fragmentShader}else{Be=g.vertexShader,q=g.fragmentShader;const Me=a.getVertexShaderStage(g),je=a.getFragmentShaderStage(g);a.update(g,Me,je),le=Me.id,Ee=je.id}const Fe=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),ze=C.isInstancedMesh===!0,Rt=C.isBatchedMesh===!0,He=!!g.map,et=!!g.matcap,ct=!!U,Q=ct&&U.isPMREMTexture===!0,de=!!g.aoMap,ce=!!g.lightMap,be=!!g.bumpMap&&g.wireframe===!1,ve=!!g.normalMap,Ke=!!g.displacementMap,Oe=!!g.emissiveMap,tt=!!g.metalnessMap,st=!!g.roughnessMap,gt=g.anisotropy>0,H=g.clearcoat>0,Zt=g.diffuseRoughness>0,nt=g.dispersion>0,Mt=g.retroreflectivity>0,fe=g.iridescence>0,Vt=g.sheen>0,Ge=g.transmission>0,Ye=gt&&!!g.anisotropyMap,L=H&&!!g.clearcoatMap,A=H&&!!g.clearcoatNormalMap,V=H&&!!g.clearcoatRoughnessMap,ne=Zt&&!!g.diffuseRoughnessMap,j=fe&&!!g.iridescenceMap,he=fe&&!!g.iridescenceThicknessMap,me=Vt&&!!g.sheenColorMap,Z=Vt&&!!g.sheenRoughnessMap,J=!!g.specularMap,pe=!!g.specularColorMap,Ce=!!g.specularIntensityMap,O=Ge&&!!g.transmissionMap,K=Ge&&!!g.thicknessMap,ie=!!g.gradientMap,ue=!!g.alphaMap,xe=g.alphaTest>0,Se=!!g.alphaHash,We=!!g.extensions;let re=Fr;g.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(re=n.toneMapping);const Ze=Q?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ue={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:Be,fragmentShader:q,defines:g.defines,customVertexShaderID:le,customFragmentShaderID:Ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:Rt,batchingColor:Rt&&C._colorsTexture!==null,instancing:ze,instancingColor:ze&&C.instanceColor!==null,instancingMorph:ze&&C.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:He,matcap:et,envMap:ct,envMapMode:ct&&U.mapping,envMapPMREM:Q,envMapMaxLod:Q?Ze.length-1:null,envMapSize:Q?Ze[0].width:null,aoMap:de,lightMap:ce,bumpMap:be,normalMap:ve,displacementMap:Ke,emissiveMap:Oe,normalMapObjectSpace:ve&&g.normalMapType===J2,normalMapTangentSpace:ve&&g.normalMapType===bm,packedNormalMap:ve&&g.normalMapType===bm&&uL(g.normalMap.format),metalnessMap:tt,roughnessMap:st,anisotropy:gt,anisotropyMap:Ye,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:V,diffuseRoughness:Zt,diffuseRoughnessMap:ne,dispersion:nt,retroreflection:Mt,iridescence:fe,iridescenceMap:j,iridescenceThicknessMap:he,sheen:Vt,sheenColorMap:me,sheenRoughnessMap:Z,specularMap:J,specularColorMap:pe,specularIntensityMap:Ce,transmission:Ge,transmissionMap:O,thicknessMap:K,gradientMap:ie,opaque:g.transparent===!1&&g.blending===Fl&&g.alphaToCoverage===!1,alphaMap:ue,alphaTest:xe,alphaHash:Se,combine:g.combine,mapUv:He&&p(g.map.channel),aoMapUv:de&&p(g.aoMap.channel),lightMapUv:ce&&p(g.lightMap.channel),bumpMapUv:be&&p(g.bumpMap.channel),normalMapUv:ve&&p(g.normalMap.channel),displacementMapUv:Ke&&p(g.displacementMap.channel),emissiveMapUv:Oe&&p(g.emissiveMap.channel),metalnessMapUv:tt&&p(g.metalnessMap.channel),roughnessMapUv:st&&p(g.roughnessMap.channel),anisotropyMapUv:Ye&&p(g.anisotropyMap.channel),clearcoatMapUv:L&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(g.sheenRoughnessMap.channel),specularMapUv:J&&p(g.specularMap.channel),specularColorMapUv:pe&&p(g.specularColorMap.channel),specularIntensityMapUv:Ce&&p(g.specularIntensityMap.channel),transmissionMapUv:O&&p(g.transmissionMap.channel),thicknessMapUv:K&&p(g.thicknessMap.channel),alphaMapUv:ue&&p(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ve||gt),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(He||ue),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:He&&g.map.isVideoTexture===!0&&at.getTransfer(g.map.colorSpace)===xt,decodeVideoTextureEmissive:Oe&&g.emissiveMap.isVideoTexture===!0&&at.getTransfer(g.emissiveMap.colorSpace)===xt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Hn,flipSided:g.side===$n,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:We&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&g.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(g){const M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(const R in g.defines)M.push(R),M.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(_(M,g),d(M,g)),M.push(g.customProgramCacheKey),M.join()}function _(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function d(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){const M=f[g.type];let R;if(M){const T=ar[M];R=La.clone(T.uniforms)}else R=g.uniforms;return R}function S(g,M){let R=c.get(M);return R!==void 0?++R.usedTimes:(R=new sL(n,M,g,r),u.push(R),c.set(M,R)),R}function w(g){if(--g.usedTimes===0){const M=u.indexOf(g);u[M]=u[u.length-1],u.pop(),c.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:y}}function fL(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function hL(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Cx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Px(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,x,_,d){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:_,group:d},n[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=m,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=_,v.group=d),e++,v}function l(f,p,m,x,_,d,v){v.reversedDepth===!0&&(_=-_);const S=a(f,p,m,x,_,d);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):t.push(S)}function u(f,p,m,x,_,d){const v=a(f,p,m,x,_,d);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function c(f,p){t.length>1&&t.sort(f||hL),i.length>1&&i.sort(p||Cx),r.length>1&&r.sort(p||Cx)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function dL(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Px,n.set(i,[o])):r>=s.length?(o=new Px,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function pL(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ae};break;case"SpotLight":t={position:new F,direction:new F,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function mL(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let gL=0;function _L(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vL(n){const e=new pL,t=mL(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new ut,o=new ut;function a(u){let c=0,h=0,f=0,p=0,m=0,x=0,_=0,d=0,v=0,S=0,w=0,E=0,y=0,g=0,M=0,R=0;u.sort(_L);for(let C=0,N=u.length;C<N;C++){const D=u[C],I=D.color,P=D.intensity,B=D.distance;let U=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===_o?U=D.shadow.map.texture:U=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=I.r*P,h+=I.g*P,f+=I.b*P;else if(D.isSunLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,X=t.get(D);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=U;const ee=G.getViewportCount();for(let se=0;se<ee;se++)i.sunShadowMatrix[x+se]=G.getMatrix(se),i.sunShadowCascade[x+se]=G._cascadeData[se];x+=ee,m++}i.sun[p]=k,p++}else if(D.isDirectionalLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,X=t.get(D);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[_]=X,i.directionalShadowMap[_]=U,i.directionalShadowMatrix[_]=D.shadow.matrix,E++}i.directional[_]=k,_++}else if(D.isSpotLight){const k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(I).multiplyScalar(P),k.distance=B,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[v]=k;const G=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,G.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=G.matrix,D.castShadow){const X=t.get(D);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=U,g++}v++}else if(D.isRectAreaLight){const k=e.get(D);k.color.copy(I).multiplyScalar(P),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=k,S++}else if(D.isPointLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const G=D.shadow,X=t.get(D);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[d]=X,i.pointShadowMap[d]=U,i.pointShadowMatrix[d]=D.shadow.matrix,y++}i.point[d]=k,d++}else if(D.isHemisphereLight){const k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(P),k.groundColor.copy(D.groundColor).multiplyScalar(P),i.hemi[w]=k,w++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const T=i.hash;(T.sunLength!==p||T.directionalLength!==_||T.pointLength!==d||T.spotLength!==v||T.rectAreaLength!==S||T.hemiLength!==w||T.numSunShadows!==m||T.numDirectionalShadows!==E||T.numPointShadows!==y||T.numSpotShadows!==g||T.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=_,i.spot.length=v,i.rectArea.length=S,i.point.length=d,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,T.sunLength=p,T.directionalLength=_,T.pointLength=d,T.spotLength=v,T.rectAreaLength=S,T.hemiLength=w,T.numSunShadows=m,T.numDirectionalShadows=E,T.numPointShadows=y,T.numSpotShadows=g,T.numSpotMaps=M,i.version=gL++)}function l(u,c){let h=0,f=0,p=0,m=0,x=0,_=0;const d=c.matrixWorldInverse;for(let v=0,S=u.length;v<S;v++){const w=u[v];if(w.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(d),h++}else if(w.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),f++}else if(w.isSpotLight){const E=i.spot[m];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),m++}else if(w.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(w.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(d),_++}}}return{setup:a,setupView:l,state:i}}function Lx(n){const e=new vL(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function xL(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Lx(n),e.set(r,[a])):s>=o.length?(a=new Lx(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const yL=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SL=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ML=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],wL=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Dx=new ut,hl=new F,kd=new F;function EL(n,e,t){let i=new hu;const r=new te,s=new te,o=new St,a=new Cb,l=new Pb,u={},c=t.maxTextureSize,h={[mo]:$n,[$n]:mo,[Hn]:Hn},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:yL,fragmentShader:SL}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new nn;m.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ve(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let d=this.type;this.render=function(y,g,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||y.length===0)return;this.type===R2&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yc);const R=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(io),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=d!==this.type;D&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(P=>P.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,P=y.length;I<P;I++){const B=y[I],U=B.shadow;if(U===void 0){qe("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const k=U.getFrameExtents();r.multiply(k),s.copy(U.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/k.x),r.x=s.x*k.x,U.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/k.y),r.y=s.y*k.y,U.mapSize.y=s.y));const G=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ml){if(B.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Cn(r.x,r.y,{format:_o,type:Rn,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new ba(r.x,r.y,ui),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=Gr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Yt,U.map.depthTexture.magFilter=Yt}else B.isPointLight?(U.map=new yg(r.x),U.map.depthTexture=new ZS(r.x,mr)):(U.map=new Cn(r.x,r.y),U.map.depthTexture=new ba(r.x,r.y,mr)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=Gr,this.type===Yc?(U.map.depthTexture.compareFunction=G?FS:US,U.map.depthTexture.minFilter=Wn,U.map.depthTexture.magFilter=Wn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Yt,U.map.depthTexture.magFilter=Yt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const X=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,M);const ee=U.camera.layers.mask&4294967294?U.camera.layers:M.layers;for(let se=0;se<X;se++){const Be=U.getCamera(se);if(B.isPointLight){const q=U.camera,le=U.matrix,Ee=B.distance||q.far;Ee!==q.far&&(q.far=Ee,q.updateProjectionMatrix()),hl.setFromMatrixPosition(B.matrixWorld),q.position.copy(hl),kd.copy(q.position),kd.add(ML[se]),q.up.copy(wL[se]),q.lookAt(kd),q.updateMatrixWorld(),le.makeTranslation(-hl.x,-hl.y,-hl.z),Dx.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Dx,q.coordinateSystem,q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,se),n.clear();else{se===0&&(n.setRenderTarget(U.map),n.clear());const q=U.getViewport(se);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),N.viewport(o)}i=U.getFrustum(se),w(g,M,Be,B,ee,this.type)}U.isPointLightShadow!==!0&&this.type===Ml&&v(U,M),U.needsUpdate=!1}d=this.type,_.needsUpdate=!1,n.setRenderTarget(R,T,C)};function v(y,g){const M=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Cn(r.x,r.y,{format:_o,type:Rn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,M,f,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,M,p,x,null)}function S(y,g,M,R){let T=null;const C=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)T=C;else if(T=M.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const N=T.uuid,D=g.uuid;let I=u[N];I===void 0&&(I={},u[N]=I);let P=I[D];P===void 0&&(P=T.clone(),I[D]=P,g.addEventListener("dispose",E)),T=P}if(T.visible=g.visible,T.wireframe=g.wireframe,R===Ml?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:h[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=n.properties.get(T);N.light=M}return T}function w(y,g,M,R,T,C){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===Ml)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);const I=e.update(y),P=y.material;if(Array.isArray(P)){const B=I.groups;for(let U=0,k=B.length;U<k;U++){const G=B[U],X=P[G.materialIndex];if(X&&X.visible){const ee=S(y,X,R,C);y.onBeforeShadow(n,y,g,M,I,ee,G),n.renderBufferDirect(M,null,I,ee,y,G),y.onAfterShadow(n,y,g,M,I,ee,G)}}}else if(P.visible){const B=S(y,P,R,C);y.onBeforeShadow(n,y,g,M,I,B,null),n.renderBufferDirect(M,null,I,B,y,null),y.onAfterShadow(n,y,g,M,I,B,null)}}const D=y.children;for(let I=0,P=D.length;I<P;I++)w(D[I],g,M,R,T,C)}function E(y){y.target.removeEventListener("dispose",E);for(const M in u){const R=u[M],T=y.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function TL(n,e){function t(){let O=!1;const K=new St;let ie=null;const ue=new St(0,0,0,0);return{setMask:function(xe){ie!==xe&&!O&&(n.colorMask(xe,xe,xe,xe),ie=xe)},setLocked:function(xe){O=xe},setClear:function(xe,Se,We,re,Ze){Ze===!0&&(xe*=re,Se*=re,We*=re),K.set(xe,Se,We,re),ue.equals(K)===!1&&(n.clearColor(xe,Se,We,re),ue.copy(K))},reset:function(){O=!1,ie=null,ue.set(-1,0,0,0)}}}function i(){let O=!1,K=!1,ie=null,ue=null,xe=null;return{setReversed:function(Se){if(K!==Se){const We=e.get("EXT_clip_control");Se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),K=Se;const re=xe;xe=null,this.setClear(re)}},getReversed:function(){return K},setTest:function(Se){Se?ye(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!O&&(n.depthMask(Se),ie=Se)},setFunc:function(Se){if(K&&(Se=aA[Se]),ue!==Se){switch(Se){case Vp:n.depthFunc(n.NEVER);break;case Wp:n.depthFunc(n.ALWAYS);break;case Xp:n.depthFunc(n.LESS);break;case au:n.depthFunc(n.LEQUAL);break;case Yp:n.depthFunc(n.EQUAL);break;case qp:n.depthFunc(n.GEQUAL);break;case $p:n.depthFunc(n.GREATER);break;case Kp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Se}},setLocked:function(Se){O=Se},setClear:function(Se){xe!==Se&&(xe=Se,K&&(Se=1-Se),n.clearDepth(Se))},reset:function(){O=!1,ie=null,ue=null,xe=null,K=!1}}}function r(){let O=!1,K=null,ie=null,ue=null,xe=null,Se=null,We=null,re=null,Ze=null;return{setTest:function(Ue){O||(Ue?ye(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Ue){K!==Ue&&!O&&(n.stencilMask(Ue),K=Ue)},setFunc:function(Ue,Me,je){(ie!==Ue||ue!==Me||xe!==je)&&(n.stencilFunc(Ue,Me,je),ie=Ue,ue=Me,xe=je)},setOp:function(Ue,Me,je){(Se!==Ue||We!==Me||re!==je)&&(n.stencilOp(Ue,Me,je),Se=Ue,We=Me,re=je)},setLocked:function(Ue){O=Ue},setClear:function(Ue){Ze!==Ue&&(n.clearStencil(Ue),Ze=Ue)},reset:function(){O=!1,K=null,ie=null,ue=null,xe=null,Se=null,We=null,re=null,Ze=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},p=new WeakMap,m=[],x=null,_=!1,d=null,v=null,S=null,w=null,E=null,y=null,g=null,M=new Ae(0,0,0),R=0,T=!1,C=null,N=null,D=null,I=null,P=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,k=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=k>=2);let X=null,ee={};const se=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),q=new St().fromArray(se),le=new St().fromArray(Be);function Ee(O,K,ie,ue){const xe=new Uint8Array(4),Se=n.createTexture();n.bindTexture(O,Se),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<ie;We++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(K+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Se}const Fe={};Fe[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(n.DEPTH_TEST),o.setFunc(au),ve(!1),Ke(gv),ye(n.CULL_FACE),ce(io);function ye(O){c[O]!==!0&&(n.enable(O),c[O]=!0)}function ze(O){c[O]!==!1&&(n.disable(O),c[O]=!1)}function Rt(O,K){return O===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[O]===K?!1:(n.bindFramebuffer(O,K),f[O]=K,!0)}function He(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),f[O]||null}function et(O,K){let ie=m,ue=!1;if(O){ie=p.get(K),ie===void 0&&(ie=[],p.set(K,ie));const xe=O.textures;if(ie.length!==xe.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,We=xe.length;Se<We;Se++)ie[Se]=n.COLOR_ATTACHMENT0+Se;ie.length=xe.length,ue=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ie)}function ct(O){return x!==O?(n.useProgram(O),x=O,!0):!1}const Q={[qo]:n.FUNC_ADD,[P2]:n.FUNC_SUBTRACT,[L2]:n.FUNC_REVERSE_SUBTRACT};Q[D2]=n.MIN,Q[N2]=n.MAX;const de={[I2]:n.ZERO,[U2]:n.ONE,[F2]:n.SRC_COLOR,[TS]:n.SRC_ALPHA,[G2]:n.SRC_ALPHA_SATURATE,[z2]:n.DST_COLOR,[k2]:n.DST_ALPHA,[O2]:n.ONE_MINUS_SRC_COLOR,[AS]:n.ONE_MINUS_SRC_ALPHA,[H2]:n.ONE_MINUS_DST_COLOR,[B2]:n.ONE_MINUS_DST_ALPHA,[V2]:n.CONSTANT_COLOR,[W2]:n.ONE_MINUS_CONSTANT_COLOR,[X2]:n.CONSTANT_ALPHA,[Y2]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(O,K,ie,ue,xe,Se,We,re,Ze,Ue){if(O===io){_===!0&&(ze(n.BLEND),_=!1);return}if(_===!1&&(ye(n.BLEND),_=!0),O!==C2){if(O!==d||Ue!==T){if((v!==qo||E!==qo)&&(n.blendEquation(n.FUNC_ADD),v=qo,E=qo),Ue)switch(O){case Fl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFunc(n.ONE,n.ONE);break;case _v:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vv:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ft("WebGLState: Invalid blending: ",O);break}else switch(O){case Fl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _v:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vv:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",O);break}S=null,w=null,y=null,g=null,M.set(0,0,0),R=0,d=O,T=Ue}return}xe=xe||K,Se=Se||ie,We=We||ue,(K!==v||xe!==E)&&(n.blendEquationSeparate(Q[K],Q[xe]),v=K,E=xe),(ie!==S||ue!==w||Se!==y||We!==g)&&(n.blendFuncSeparate(de[ie],de[ue],de[Se],de[We]),S=ie,w=ue,y=Se,g=We),(re.equals(M)===!1||Ze!==R)&&(n.blendColor(re.r,re.g,re.b,Ze),M.copy(re),R=Ze),d=O,T=!1}function be(O,K){O.side===Hn?ze(n.CULL_FACE):ye(n.CULL_FACE);let ie=O.side===$n;K&&(ie=!ie),ve(ie),O.blending===Fl&&O.transparent===!1?ce(io):ce(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const ue=O.stencilWrite;a.setTest(ue),ue&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(O){C!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),C=O)}function Ke(O){O!==A2?(ye(n.CULL_FACE),O!==N&&(O===gv?n.cullFace(n.BACK):O===b2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),N=O}function Oe(O){O!==D&&(U&&n.lineWidth(O),D=O)}function tt(O,K,ie){O?(ye(n.POLYGON_OFFSET_FILL),(I!==K||P!==ie)&&(I=K,P=ie,o.getReversed()&&(K=-K,ie=-ie),n.polygonOffset(K,ie))):ze(n.POLYGON_OFFSET_FILL)}function st(O){O?ye(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function gt(O){O===void 0&&(O=n.TEXTURE0+B-1),X!==O&&(n.activeTexture(O),X=O)}function H(O,K,ie){ie===void 0&&(X===null?ie=n.TEXTURE0+B-1:ie=X);let ue=ee[ie];ue===void 0&&(ue={type:void 0,texture:void 0},ee[ie]=ue),(ue.type!==O||ue.texture!==K)&&(X!==ie&&(n.activeTexture(ie),X=ie),n.bindTexture(O,K||Fe[O]),ue.type=O,ue.texture=K)}function Zt(){const O=ee[X];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function nt(){try{n.compressedTexImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function fe(){try{n.texSubImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function Vt(){try{n.texSubImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function L(){try{n.texStorage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function A(){try{n.texStorage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function V(){try{n.texImage2D(...arguments)}catch(O){ft("WebGLState:",O)}}function ne(){try{n.texImage3D(...arguments)}catch(O){ft("WebGLState:",O)}}function j(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function he(O,K){h[O]!==K&&(n.pixelStorei(O,K),h[O]=K)}function me(O){q.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function Z(O){le.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),le.copy(O))}function J(O,K){let ie=u.get(K);ie===void 0&&(ie=new WeakMap,u.set(K,ie));let ue=ie.get(O);ue===void 0&&(ue=n.getUniformBlockIndex(K,O.name),n.uniformBlockBinding(K,ue,ue),ie.set(O,ue))}function pe(O,K,ie){const xe=u.get(K).get(O);l[xe]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,ie),l[xe]=ie)}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},X=null,ee={},f={},l={},p=new WeakMap,m=[],x=null,_=!1,d=null,v=null,S=null,w=null,E=null,y=null,g=null,M=new Ae(0,0,0),R=0,T=!1,C=null,N=null,D=null,I=null,P=null,q.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:ze,bindFramebuffer:Rt,getBoundFramebuffer:He,drawBuffers:et,useProgram:ct,setBlending:ce,setMaterial:be,setFlipSided:ve,setCullFace:Ke,setLineWidth:Oe,setPolygonOffset:tt,setScissorTest:st,activeTexture:gt,bindTexture:H,unbindTexture:Zt,compressedTexImage2D:nt,compressedTexImage3D:Mt,texImage2D:V,texImage3D:ne,pixelStorei:he,getParameter:j,updateUBOMapping:J,uniformBlockBinding:pe,texStorage2D:L,texStorage3D:A,texSubImage2D:fe,texSubImage3D:Vt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ye,scissor:me,viewport:Z,reset:Ce}}function AL(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new te,c=new WeakMap,h=new Set;let f;const p=new WeakMap,m=new Set,x=new FinalizationRegistry(L=>m.delete(L));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(L,A){return _?new OffscreenCanvas(L,A):cu("canvas")}function v(L,A,V){let ne=1;const j=Ye(L);if((j.width>V||j.height>V)&&(ne=V/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const he=Math.floor(ne*j.width),me=Math.floor(ne*j.height);f===void 0&&(f=d(he,me));const Z=A?d(he,me):f;return Z.width=he,Z.height=me,Z.getContext("2d").drawImage(L,0,0,he,me),qe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+me+")."),Z}else return"data"in L&&qe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function S(L){return L.type===ui&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,A,V,ne,j,he=!1){if(L!==null){if(n[L]!==void 0)return n[L];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me;ne&&(me=e.get("EXT_texture_norm16"),me||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=A;if(A===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8),V===n.UNSIGNED_SHORT&&me&&(Z=me.R16_EXT),V===n.SHORT&&me&&(Z=me.R16_SNORM_EXT)),A===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),A===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8),V===n.UNSIGNED_SHORT&&me&&(Z=me.RG16_EXT),V===n.SHORT&&me&&(Z=me.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),A===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),A===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),A===n.RGB&&(V===n.UNSIGNED_SHORT&&me&&(Z=me.RGB16_EXT),V===n.SHORT&&me&&(Z=me.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),A===n.RGBA){const J=he?If:at.getTransfer(j);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=J===xt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&me&&(Z=me.RGBA16_EXT),V===n.SHORT&&me&&(Z=me.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(L,A){let V;return L?A===null||A===mr||A===Aa?V=n.DEPTH24_STENCIL8:A===ui?V=n.DEPTH32F_STENCIL8:A===lu&&(V=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===mr||A===Aa?V=n.DEPTH_COMPONENT24:A===ui?V=n.DEPTH_COMPONENT32F:A===lu&&(V=n.DEPTH_COMPONENT16),V}function M(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Yt&&L.minFilter!==Wn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function R(L){const A=new WeakRef(L);i.get(L).__ref=A,m.add(A),x.register(L,A,A)}function T(L){const A=i.get(L).__ref;A!==void 0&&(m.delete(A),x.unregister(A))}function C(L){D(L.target)}function N(L){I(L.target)}function D(L){L.removeEventListener("dispose",C),T(L),B(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&h.delete(L)}function I(L){L.removeEventListener("dispose",N),T(L),k(L)}function P(){for(const L of m){const A=L.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):D(A))}m.clear(),h.clear()}function B(L){const A=i.get(L);if(A.__webglInit===void 0)return;const V=L.source,ne=p.get(V);if(ne){const j=ne[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&U(L),Object.keys(ne).length===0&&p.delete(V)}i.remove(L)}function U(L){const A=i.get(L);n.deleteTexture(A.__webglTexture);const V=L.source,ne=p.get(V);delete ne[A.__cacheKey],o.memory.textures--}function k(L){const A=i.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();const V=L.depthTexture;if(V&&V.renderTarget===L&&D(V),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let he=0;he<A.__webglFramebuffer[j].length;he++)n.deleteFramebuffer(A.__webglFramebuffer[j][he]);else n.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)n.deleteFramebuffer(A.__webglFramebuffer[j]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ne=L.textures;for(let j=0,he=ne.length;j<he;j++){const me=i.get(ne[j]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(ne[j])}i.remove(L)}let G=0;function X(){G=0}function ee(){return G}function se(L){G=L}function Be(){const L=G;return L>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,L}function q(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function le(L,A){const V=i.get(L);if(L.isVideoTexture&&Vt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const ne=L.image;if(ne===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(V,L,A);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+A)}function Ee(L,A){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ce(V,L,A);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+A)}function Fe(L,A){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ce(V,L,A);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+A)}function ye(L,A){const V=i.get(L);if(L.version>0&&V.__version!==L.version){be(V,L,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+A)}const ze={[Pf]:n.REPEAT,[Dr]:n.CLAMP_TO_EDGE,[Zp]:n.MIRRORED_REPEAT},Rt={[Yt]:n.NEAREST,[ad]:n.NEAREST_MIPMAP_NEAREST,[xv]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[K2]:n.LINEAR_MIPMAP_NEAREST,[Ta]:n.LINEAR_MIPMAP_LINEAR},He={[Q2]:n.NEVER,[OS]:n.ALWAYS,[eA]:n.LESS,[US]:n.LEQUAL,[tA]:n.EQUAL,[FS]:n.GEQUAL,[nA]:n.GREATER,[iA]:n.NOTEQUAL};function et(L,A){let V=A.magFilter,ne=A.minFilter;if(A.type===ui&&A.format!==Gr&&A.format!==Rr&&e.has("OES_texture_float_linear")===!1&&((V!==Yt||ne!==Yt&&ne!==ad)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Yt,ne=ne!==Yt&&ne!==Wn&&A.mipmaps.length>0?ad:Yt),n.texParameteri(L,n.TEXTURE_WRAP_S,ze[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ze[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ze[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Rt[V]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Rt[ne]),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,He[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Yt||A.minFilter!==xv&&A.minFilter!==Ta||A.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ct(L,A){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C),R(A));const ne=A.source;let j=p.get(ne);j===void 0&&(j={},p.set(ne,j));const he=q(A);if(he!==L.__cacheKey){j[he]===void 0&&(j[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),j[he].usedTimes++;const me=j[L.__cacheKey];me!==void 0&&(j[L.__cacheKey].usedTimes--,me.usedTimes===0&&U(A)),L.__cacheKey=he,L.__webglTexture=j[he].texture}return V}function Q(L,A,V){return Math.floor(Math.floor(L/V)/A)}function de(L,A,V,ne){const he=L.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,V,ne,A.data);else{he.sort((Ce,O)=>Ce.start-O.start);let me=0;for(let Ce=1;Ce<he.length;Ce++){const O=he[me],K=he[Ce],ie=O.start+O.count,ue=Q(K.start,A.width,4),xe=Q(O.start,A.width,4);K.start<=ie+1&&ue===xe&&Q(K.start+K.count-1,A.width,4)===ue?O.count=Math.max(O.count,K.start+K.count-O.start):(++me,he[me]=K)}he.length=me+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Ce=0,O=he.length;Ce<O;Ce++){const K=he[Ce],ie=Math.floor(K.start/4),ue=Math.ceil(K.count/4),xe=ie%A.width,Se=Math.floor(ie/A.width),We=ue,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,xe,Se,We,re,V,ne,A.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function ce(L,A,V){let ne=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ne=n.TEXTURE_3D);const j=ct(L,A),he=A.source;t.bindTexture(ne,L.__webglTexture,n.TEXTURE0+V);const me=i.get(he);if(he.version!==me.__version||j===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const re=at.getPrimaries(at.workingColorSpace),Ze=A.colorSpace===ls?null:at.getPrimaries(A.colorSpace),Ue=A.colorSpace===ls||re===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let J=v(A.image,!1,r.maxTextureSize);J=Ge(A,J);const pe=s.convert(A.format,A.colorSpace),Ce=s.convert(A.type);let O=y(A.internalFormat,pe,Ce,A.normalized,A.colorSpace,A.isVideoTexture);et(ne,A);let K;const ie=A.mipmaps,ue=A.isVideoTexture!==!0,xe=me.__version===void 0||j===!0,Se=he.dataReady,We=M(A,J);if(A.isDepthTexture)O=g(A.format===Rr,A.type),xe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,O,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,O,J.width,J.height,0,pe,Ce,null));else if(A.isDataTexture)if(ie.length>0){ue&&xe&&t.texStorage2D(n.TEXTURE_2D,We,O,ie[0].width,ie[0].height);for(let re=0,Ze=ie.length;re<Ze;re++)K=ie[re],ue?Se&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,pe,Ce,K.data):t.texImage2D(n.TEXTURE_2D,re,O,K.width,K.height,0,pe,Ce,K.data);A.generateMipmaps=!1}else ue?(xe&&t.texStorage2D(n.TEXTURE_2D,We,O,J.width,J.height),Se&&de(A,J,pe,Ce)):t.texImage2D(n.TEXTURE_2D,0,O,J.width,J.height,0,pe,Ce,J.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ue&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,O,ie[0].width,ie[0].height,J.depth);for(let re=0,Ze=ie.length;re<Ze;re++)if(K=ie[re],A.format!==cr)if(pe!==null)if(ue){if(Se)if(A.layerUpdates.size>0){const Ue=fx(K.width,K.height,A.format,A.type);for(const Me of A.layerUpdates){const je=K.data.subarray(Me*Ue/K.data.BYTES_PER_ELEMENT,(Me+1)*Ue/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Me,K.width,K.height,1,pe,je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,pe,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,O,K.width,K.height,J.depth,0,K.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,pe,Ce,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,O,K.width,K.height,J.depth,0,pe,Ce,K.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ue&&xe&&t.texStorage2D(n.TEXTURE_2D,We,O,ie[0].width,ie[0].height);for(let re=0,Ze=ie.length;re<Ze;re++)K=ie[re],A.format!==cr?pe!==null?ue?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,pe,K.data):t.compressedTexImage2D(n.TEXTURE_2D,re,O,K.width,K.height,0,K.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Se&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,pe,Ce,K.data):t.texImage2D(n.TEXTURE_2D,re,O,K.width,K.height,0,pe,Ce,K.data)}else if(A.isDataArrayTexture)if(ue){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,O,J.width,J.height,J.depth),Se)if(A.layerUpdates.size>0){const re=fx(J.width,J.height,A.format,A.type);for(const Ze of A.layerUpdates){const Ue=J.data.subarray(Ze*re/J.data.BYTES_PER_ELEMENT,(Ze+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,J.width,J.height,1,pe,Ce,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,Ce,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,J.width,J.height,J.depth,0,pe,Ce,J.data);else if(A.isData3DTexture)ue?(xe&&t.texStorage3D(n.TEXTURE_3D,We,O,J.width,J.height,J.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,Ce,J.data)):t.texImage3D(n.TEXTURE_3D,0,O,J.width,J.height,J.depth,0,pe,Ce,J.data);else if(A.isFramebufferTexture){if(xe)if(ue)t.texStorage2D(n.TEXTURE_2D,We,O,J.width,J.height);else{let re=J.width,Ze=J.height;for(let Ue=0;Ue<We;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,O,re,Ze,0,pe,Ce,null),re>>=1,Ze>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==re){re.appendChild(J),h.add(A),re.onpaint=je=>{const Jt=je.changedElements;for(const Ii of h)Jt.includes(Ii.image)&&(Ii.needsUpdate=!0)},re.requestPaint();return}let Ze;try{Ze=re.getElementImageDefaultSize(J)}catch(je){if(je.name!=="InvalidStateError")throw je;re.requestPaint();return}const Ue=Math.ceil(Ze.width),Me=Math.ceil(Ze.height);if(Ue===0||Me===0)return;(xe||L.__width!==Ue||L.__height!==Me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ue,Me,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Ue,L.__height=Me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Ue,height:Me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ue&&xe){const re=Ye(ie[0]);t.texStorage2D(n.TEXTURE_2D,We,O,re.width,re.height)}for(let re=0,Ze=ie.length;re<Ze;re++)K=ie[re],ue?Se&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,pe,Ce,K):t.texImage2D(n.TEXTURE_2D,re,O,pe,Ce,K);A.generateMipmaps=!1}else if(ue){if(xe){const re=Ye(J);t.texStorage2D(n.TEXTURE_2D,We,O,re.width,re.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Ce,J)}else t.texImage2D(n.TEXTURE_2D,0,O,pe,Ce,J);S(A)&&A.mipmapsAutoUpdate===!0&&w(ne),me.__version=he.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function be(L,A,V){if(A.image.length!==6)return;const ne=ct(L,A),j=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+V);const he=i.get(j);if(j.version!==he.__version||ne===!0){t.activeTexture(n.TEXTURE0+V);const me=at.getPrimaries(at.workingColorSpace),Z=A.colorSpace===ls?null:at.getPrimaries(A.colorSpace),J=A.colorSpace===ls||me===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const pe=A.isCompressedTexture||A.image[0].isCompressedTexture,Ce=A.image[0]&&A.image[0].isDataTexture,O=[];for(let Me=0;Me<6;Me++)!pe&&!Ce?O[Me]=v(A.image[Me],!0,r.maxCubemapSize):O[Me]=Ce?A.image[Me].image:A.image[Me],O[Me]=Ge(A,O[Me]);const K=O[0],ie=s.convert(A.format,A.colorSpace),ue=s.convert(A.type);let xe=y(A.internalFormat,ie,ue,A.normalized,A.colorSpace);const Se=A.isVideoTexture!==!0,We=he.__version===void 0||ne===!0,re=j.dataReady;let Ze=M(A,K);et(n.TEXTURE_CUBE_MAP,A);let Ue;if(A.isDepthTexture){if(xe=g(A.format===Rr,A.type),We)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xe,K.width,K.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,K.width,K.height,0,ie,ue,null)}else if(pe){Se&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,xe,K.width,K.height);for(let Me=0;Me<6;Me++){Ue=O[Me].mipmaps;for(let je=0;je<Ue.length;je++){const Jt=Ue[je];A.format!==cr?ie!==null?Se?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,0,0,Jt.width,Jt.height,ie,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,xe,Jt.width,Jt.height,0,Jt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,0,0,Jt.width,Jt.height,ie,ue,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,xe,Jt.width,Jt.height,0,ie,ue,Jt.data)}}}else{if(Ue=A.mipmaps,Se&&We){Ue.length>0&&Ze++;const Me=Ye(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,xe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ce){Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,O[Me].width,O[Me].height,ie,ue,O[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,O[Me].width,O[Me].height,0,ie,ue,O[Me].data);for(let je=0;je<Ue.length;je++){const Ii=Ue[je].image[Me].image;Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,0,0,Ii.width,Ii.height,ie,ue,Ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,xe,Ii.width,Ii.height,0,ie,ue,Ii.data)}}else{Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ie,ue,O[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,xe,ie,ue,O[Me]);for(let je=0;je<Ue.length;je++){const Jt=Ue[je];Se?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,0,0,ie,ue,Jt.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,xe,ie,ue,Jt.image[Me])}}}S(A)&&A.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),he.__version=j.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ve(L,A,V,ne,j,he){const me=s.convert(V.format,V.colorSpace),Z=s.convert(V.type),J=y(V.internalFormat,me,Z,V.normalized,V.colorSpace),pe=i.get(A),Ce=i.get(V);if(Ce.__renderTarget=A,!pe.__hasExternalTextures){const O=Math.max(1,A.width>>he),K=Math.max(1,A.height>>he);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,he,J,O,K,A.depth,0,me,Z,null):t.texImage2D(j,he,J,O,K,0,me,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),fe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,j,Ce.__webglTexture,0,Mt(A)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,j,Ce.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(L,A,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer){const ne=A.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,he=g(A.stencilBuffer,j),me=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(A),he,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(A),he,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,he,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,L)}else{const ne=A.textures;for(let j=0;j<ne.length;j++){const he=ne[j],me=s.convert(he.format,he.colorSpace),Z=s.convert(he.type),J=y(he.internalFormat,me,Z,he.normalized,he.colorSpace);fe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(A),J,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(A),J,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,J,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(L,A,V){const ne=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(A.depthTexture);j.__renderTarget=A;const he=ne?A.depthTexture.image[0]:A.depthTexture.image;(!j.__webglTexture||he.width!==A.width||he.height!==A.height)&&(he.width=A.width,he.height=A.height,A.depthTexture.needsUpdate=!0),ne?ye(A.depthTexture,0):le(A.depthTexture,0);const me=j.__webglTexture,Z=Mt(A),J=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,pe=A.depthTexture.format===Rr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Gr)fe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,J,me,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,pe,J,me,0);else if(A.depthTexture.format===Rr)fe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,J,me,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,pe,J,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(L){const A=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const ne=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ne){const j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=ne}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(V)for(let ne=0;ne<6;ne++)Oe(A.__webglFramebuffer[ne],L,ne);else L.texture.mipmaps.length>0?Oe(A.__webglFramebuffer[0],L,0):Oe(A.__webglFramebuffer,L,0);else if(V){A.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ne]),A.__webglDepthbuffer[ne]===void 0)A.__webglDepthbuffer[ne]=n.createRenderbuffer(),Ke(A.__webglDepthbuffer[ne],L,!1);else{const j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,he)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ke(A.__webglDepthbuffer,L,!1);else{const j=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(L,A,V){const ne=i.get(L);A!==void 0&&ve(ne.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&tt(L)}function gt(L){const A=L.texture,V=i.get(L),ne=i.get(A);L.addEventListener("dispose",N),R(L);const j=L.textures,he=L.isWebGLCubeRenderTarget===!0,me=j.length>1;if(me||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=A.version,o.memory.textures++),he){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let J=0;J<A.mipmaps.length;J++)V.__webglFramebuffer[Z][J]=n.createFramebuffer()}else V.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(A.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<A.mipmaps.length;Z++)V.__webglFramebuffer[Z]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(me)for(let Z=0,J=j.length;Z<J;Z++){const pe=i.get(j[Z]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&fe(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){const J=j[Z];V.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);const pe=s.convert(J.format,J.colorSpace),Ce=s.convert(J.type),O=y(J.internalFormat,pe,Ce,J.normalized,J.colorSpace,L.isXRRenderTarget===!0),K=Mt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,O,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),et(n.TEXTURE_CUBE_MAP,A);for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)ve(V.__webglFramebuffer[Z][J],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ve(V.__webglFramebuffer[Z],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(A)?w(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Z=0,J=j.length;Z<J;Z++){const pe=j[Z],Ce=i.get(pe);let O=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,Ce.__webglTexture),et(O,pe),ve(V.__webglFramebuffer,L,pe,n.COLOR_ATTACHMENT0+Z,O,0),S(pe)&&w(O)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),et(Z,A),A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)ve(V.__webglFramebuffer[J],L,A,n.COLOR_ATTACHMENT0,Z,J);else ve(V.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,Z,0);S(A)?w(Z):A.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&tt(L)}function H(L){const A=L.textures;for(let V=0,ne=A.length;V<ne;V++){const j=A[V];if(S(j)&&j.mipmapsAutoUpdate===!0){const he=E(L),me=i.get(j).__webglTexture;t.bindTexture(he,me),w(he),t.unbindTexture()}}}const Zt=[];function nt(L){if(L.samples>0){if(fe(L)===!1){const A=L.textures,V=L.width,ne=L.height;let j=n.COLOR_BUFFER_BIT;const he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(L),Z=A.length>1;if(Z)for(let pe=0;pe<A.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let pe=0;pe<A.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);const Ce=i.get(A[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ce,0)}n.blitFramebuffer(0,0,V,ne,0,0,V,ne,j,n.NEAREST),l===!0&&(Zt.length=0,Zt.push(n.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Zt.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<A.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);const Ce=i.get(A[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const A=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Mt(L){return Math.min(r.maxSamples,L.samples)}function fe(L){const A=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Vt(L){const A=o.render.frame;c.get(L)!==A&&(c.set(L,A),L.update())}function Ge(L,A){const V=L.colorSpace,ne=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Nf&&V!==ls&&(at.getTransfer(V)===xt?(ne!==cr||j!==li)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",V)),A}function Ye(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Be,this.resetTextureUnits=X,this.getTextureUnits=ee,this.setTextureUnits=se,this.setTexture2D=le,this.setTexture2DArray=Ee,this.setTexture3D=Fe,this.setTextureCube=ye,this.rebindTextures=st,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=fe,this.dispose=P}function bL(n,e){function t(i,r=ls){let s;const o=at.getTransfer(r);if(i===li)return n.UNSIGNED_BYTE;if(i===j0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Q0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===LS)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===DS)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===CS)return n.BYTE;if(i===PS)return n.SHORT;if(i===lu)return n.UNSIGNED_SHORT;if(i===J0)return n.INT;if(i===mr)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===NS)return n.ALPHA;if(i===IS)return n.RGB;if(i===cr)return n.RGBA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===Rr)return n.DEPTH_STENCIL;if(i===eg)return n.RED;if(i===tg)return n.RED_INTEGER;if(i===_o)return n.RG;if(i===ng)return n.RG_INTEGER;if(i===ig)return n.RGBA_INTEGER;if(i===Kc||i===Zc||i===Jc||i===jc)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Kc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Kc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jp||i===jp||i===Qp||i===em)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===em)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tm||i===nm||i===im||i===rm||i===sm||i===Lf||i===om)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===tm||i===nm)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===im)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===rm)return s.COMPRESSED_R11_EAC;if(i===sm)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Lf)return s.COMPRESSED_RG11_EAC;if(i===om)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===am||i===lm||i===um||i===cm||i===fm||i===hm||i===dm||i===pm||i===mm||i===gm||i===_m||i===vm||i===xm||i===ym)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===am)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===um)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_m)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xm)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ym)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sm||i===Mm||i===wm)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sm)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mm)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wm)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Em||i===Tm||i===Df||i===Am)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Em)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Tm)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Df)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Am)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Aa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const RL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CL=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class PL{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new JS(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Dt({vertexShader:RL,fragmentShader:CL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Ut(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LL extends Mo{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,p=null,m=null;const x=typeof XRWebGLBinding<"u",_=new PL,d={},v=t.getContextAttributes();let S=null,w=null;const E=[],y=[],g=new te;let M=null,R=null;const T=new bi;T.viewport=new St;const C=new bi;C.viewport=new St;const N=[T,C],D=new Fb;let I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=E[q];return le===void 0&&(le=new gd,E[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=E[q];return le===void 0&&(le=new gd,E[q]=le),le.getGripSpace()},this.getHand=function(q){let le=E[q];return le===void 0&&(le=new gd,E[q]=le),le.getHandSpace()};function B(q){const le=y.indexOf(q.inputSource);if(le===-1)return;const Ee=E[le];Ee!==void 0&&(Ee.update(q.inputSource,q.frame,u||o),Ee.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",k);for(let q=0;q<E.length;q++){const le=y[q];le!==null&&(y[q]=null,E[q].disconnect(le))}I=null,P=null,_.reset();for(const q in d)delete d[q];if(e.setRenderTarget(S),p=null,f=null,h=null,r=null,w=null,Be.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),R!==null){const q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",U),r.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Fe=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Rr:Gr,Fe=v.stencil?Aa:mr);const ze={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ze),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Cn(f.textureWidth,f.textureHeight,{format:cr,type:li,depthTexture:new ba(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Cn(p.framebufferWidth,p.framebufferHeight,{format:cr,type:li,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Be.setContext(r),Be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(q){for(let le=0;le<q.removed.length;le++){const Ee=q.removed[le],Fe=y.indexOf(Ee);Fe>=0&&(y[Fe]=null,E[Fe].disconnect(Ee))}for(let le=0;le<q.added.length;le++){const Ee=q.added[le];let Fe=y.indexOf(Ee);if(Fe===-1){for(let ze=0;ze<E.length;ze++)if(ze>=y.length){y.push(Ee),Fe=ze;break}else if(y[ze]===null){y[ze]=Ee,Fe=ze;break}if(Fe===-1)break}const ye=E[Fe];ye&&ye.connect(Ee)}}function G(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let le=q.near,Ee=q.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(Ee=_.depthFar)),D.near=C.near=T.near=le,D.far=C.far=T.far=Ee,(I!==D.near||P!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),I=D.near,P=D.far),D.layers.mask=q.layers.mask|6,T.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;const Fe=q.parent,ye=D.cameras;G(D,Fe);for(let ze=0;ze<ye.length;ze++)G(ye[ze],Fe);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),X(q,D,Fe)};function X(q,le,Ee){Ee===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(Ee.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=fu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(D)},this.getCameraTexture=function(q){return d[q]};let ee=null;function se(q,le){if(c=le.getViewerPose(u||o),m=le,c!==null){const Ee=c.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Fe=!1;Ee.length!==D.cameras.length&&(D.cameras.length=0,Fe=!0);for(let He=0;He<Ee.length;He++){const et=Ee[He];let ct=null;if(p!==null)ct=p.getViewport(et);else{const de=h.getViewSubImage(f,et);ct=de.viewport,He===0&&(e.setRenderTargetTextures(w,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(w))}let Q=N[He];Q===void 0&&(Q=new bi,Q.layers.enable(He),Q.viewport=new St,N[He]=Q),Q.matrix.fromArray(et.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(et.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ct.x,ct.y,ct.width,ct.height),He===0&&(D.matrix.copy(Q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Fe===!0&&D.cameras.push(Q)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const He=h.getDepthInformation(Ee[0]);He&&He.isValid&&He.texture&&_.init(He,r.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let He=0;He<Ee.length;He++){const et=Ee[He].camera;if(et){let ct=d[et];ct||(ct=new JS,d[et]=ct);const Q=h.getCameraImage(et);ct.sourceTexture=Q}}}}for(let Ee=0;Ee<E.length;Ee++){const Fe=y[Ee],ye=E[Ee];Fe!==null&&ye!==void 0&&ye.update(Fe,le,u||o)}ee&&ee(q,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}const Be=new dM;Be.setAnimationLoop(se),this.setAnimationLoop=function(q){ee=q},this.dispose=function(){}}}const DL=new ut,EM=new $e;EM.set(-1,0,0,0,1,0,0,0,1);function NL(n,e){function t(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,oM(n)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,v,S,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),h(_,d)):d.isMeshPhongMaterial?(s(_,d),c(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),f(_,d),d.isMeshPhysicalMaterial&&p(_,d,w)):d.isMeshMatcapMaterial?(s(_,d),m(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),x(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(o(_,d),d.isLineDashedMaterial&&a(_,d)):d.isPointsMaterial?l(_,d,v,S):d.isSpriteMaterial?u(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,t(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===$n&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,t(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===$n&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,t(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,t(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);const v=e.get(d),S=v.envMap,w=v.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(DL.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(EM),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,_.aoMapTransform))}function o(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform))}function a(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,v,S){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*v,_.scale.value=S*.5,d.map&&(_.map.value=d.map,t(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function c(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function h(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function f(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function p(_,d,v){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$n&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,d){d.matcap&&(_.matcap.value=d.matcap)}function x(_,d){const v=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function IL(n,e,t,i){let r={},s={};function o(v,S){const w=S.program;i.uniformBlockBinding(v,w,r[v.id])}function a(v,S){let w=r[v.id];w===void 0&&(m(v),w=l(v),r[v.id]=w,v.addEventListener("dispose",_));const E=S.program;i.updateUBOMapping(v,E);const y=e.render.frame;s[v.id]!==y&&(u(v),s[v.id]=y)}function l(v){const S=n.createBuffer(),w=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function u(v){const S=r[v.id],w=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,g=w.length;y<g;y++){const M=w[y];if(Array.isArray(M))for(let R=0,T=M.length;R<T;R++)c(M[R],y,R,E);else c(M,y,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,S,w,E){if(f(v,S,w,E)===!0){const y=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let R=0;R<g.length;R++){const T=g[R],C=x(T,!0);h(T,v.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,v.__data)}}function h(v,S,w){typeof v=="number"||typeof v=="boolean"?S[w]=v:v.isMatrix3?(S[w]=v.elements[0],S[w+1]=v.elements[1],S[w+2]=v.elements[2],S[w+3]=0,S[w+4]=v.elements[3],S[w+5]=v.elements[4],S[w+6]=v.elements[5],S[w+7]=0,S[w+8]=v.elements[6],S[w+9]=v.elements[7],S[w+10]=v.elements[8],S[w+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-w),w):v.toArray(S,w)}function f(v,S,w,E){const y=v.value,g=S+"_"+w;if(Array.isArray(y)){E[g]===void 0&&(E[g]=[]);const M=E[g];let R=!1;for(let T=0;T<y.length;T++)p(y[T],M,T)===!0&&(R=!0);return R}return p(y,E,g)}function p(v,S,w){if(S[w]===void 0)return typeof v=="number"||typeof v=="boolean"?S[w]=v:ArrayBuffer.isView(v)?S[w]=v.slice():S[w]=v.clone(),!0;{const E=S[w];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){const S=v.uniforms;let w=0;const E=16;for(let g=0,M=S.length;g<M;g++){const R=Array.isArray(S[g])?S[g]:[S[g]];for(let T=0,C=R.length;T<C;T++){const N=R[T],D=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(S[g])||Array.isArray(N.value);let P=w;for(let U=0,k=D.length;U<k;U++){const G=D[U],X=x(G,I),ee=w%E,se=ee%X.boundary,Be=ee+se;w+=se,Be!==0&&E-Be<X.storage&&(w+=E-Be),U===0&&(P=w),w+=X.storage}const B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((w-P)/Float32Array.BYTES_PER_ELEMENT),N.__offset=P}}const y=w%E;return y>0&&(w+=E-y),v.__size=w,v.__cache={},this}function x(v,S){const w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function _(v){const S=v.target;S.removeEventListener("dispose",_),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:d}}const UL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ir=null;function FL(){return ir===null&&(ir=new qS(UL,16,16,_o,Rn),ir.name="DFG_LUT",ir.minFilter=Wn,ir.magFilter=Wn,ir.wrapS=Dr,ir.wrapT=Dr,ir.generateMipmaps=!1,ir.needsUpdate=!0),ir}class OL{constructor(e={}){const{canvas:t=sA(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=li}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const x=p,_=new Set([ig,ng,tg]),d=new Set([li,mr,lu,Aa,j0,Q0]),v=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,y=null;const g=[],M=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,N=null,D=null,I=null,P=null;this._outputColorSpace=mn;let B=0,U=0,k=null,G=-1,X=null;const ee=new St,se=new St;let Be=null;const q=new Ae(0);let le=0,Ee=t.width,Fe=t.height,ye=1,ze=null,Rt=null;const He=new St(0,0,Ee,Fe),et=new St(0,0,Ee,Fe);let ct=!1;const Q=new hu,de=new cg;let ce=!1,be=!1;const ve=new ut,Ke=new F,Oe=new St,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function gt(){return k===null?ye:1}let H=i;function Zt(b,z){return t.getContext(b,z)}let nt,Mt,fe,Vt,Ge,Ye,L,A,V,ne,j,he,me,Z,J,pe,Ce,O,K,ie,ue,xe,Se;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${W0}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),H===null){const z="webgl2";if(H=Zt(z,b),H===null)throw Zt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(b){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ft("WebGLRenderer: "+b.message),b}function We(){nt=new z3(H),nt.init(),ue=new bL(H,nt),Mt=new C3(H,nt,e,ue),fe=new TL(H,nt),Mt.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),D=H.createFramebuffer(),I=H.createFramebuffer(),P=H.createFramebuffer(),Vt=new V3(H),Ge=new fL,Ye=new AL(H,nt,fe,Ge,Mt,ue,Vt),L=new B3(T),A=new Hb(H),xe=new b3(H,A),V=new H3(H,A,Vt,xe),ne=new X3(H,V,A,xe,Vt),O=new W3(H,Mt,Ye),J=new P3(Ge),j=new cL(T,L,nt,Mt,xe,J),he=new NL(T,Ge),me=new dL,Z=new xL(nt),Ce=new A3(T,L,fe,ne,m,l),pe=new EL(T,ne,Mt),Se=new IL(H,Vt,Mt,fe),K=new R3(H,nt,Vt),ie=new G3(H,nt,Vt),Vt.programs=j.programs,T.capabilities=Mt,T.extensions=nt,T.properties=Ge,T.renderLists=me,T.shadowMap=pe,T.state=fe,T.info=Vt}x!==li&&(R=new q3(x,t.width,t.height,a,r,s));const re=new LL(T,H);this.xr=re,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const b=nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(b){b===void 0||b===ye||(ye=b,this.setSize(Ee,Fe,!1))},this.getSize=function(b){return b.set(Ee,Fe)},this.setSize=function(b,z,$=!0){if(re.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=b,Fe=z,t.width=Math.floor(b*ye),t.height=Math.floor(z*ye),$===!0&&(t.style.width=b+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Ee*ye,Fe*ye).floor()},this.setDrawingBufferSize=function(b,z,$){Ee=b,Fe=z,ye=$,t.width=Math.floor(b*$),t.height=Math.floor(z*$),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(x===li){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ee)},this.getViewport=function(b){return b.copy(He)},this.setViewport=function(b,z,$,W){b.isVector4?He.set(b.x,b.y,b.z,b.w):He.set(b,z,$,W),fe.viewport(ee.copy(He).multiplyScalar(gt()).round())},this.getScissor=function(b){return b.copy(et)},this.setScissor=function(b,z,$,W){b.isVector4?et.set(b.x,b.y,b.z,b.w):et.set(b,z,$,W),fe.scissor(se.copy(et).multiplyScalar(gt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(b){fe.setScissorTest(ct=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){Rt=b},this.getClearColor=function(b){return b.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,$=!0){let W=0;if(b){let Y=!1;if(k!==null){const ge=k.texture.format;Y=_.has(ge)}if(Y){const ge=k.texture.type,Pe=d.has(ge),_e=Ce.getClearColor(),Te=Ce.getClearAlpha(),ke=_e.r,Xe=_e.g,ot=_e.b;Pe?(v[0]=ke,v[1]=Xe,v[2]=ot,v[3]=Te,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=ke,S[1]=Xe,S[2]=ot,S[3]=Te,H.clearBufferiv(H.COLOR,0,S))}else W|=H.COLOR_BUFFER_BIT}z&&(W|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),R!==null&&R.dispose(),Ce.dispose(),me.dispose(),Z.dispose(),Ye.dispose(),Ge.dispose(),L.dispose(),ne.dispose(),V.dispose(),xe.dispose(),Se.dispose(),j.dispose(),re.dispose(),re.removeEventListener("sessionstart",Jg),re.removeEventListener("sessionend",jg),Os.stop()};function Ze(b){b.preventDefault(),Uf("WebGLRenderer: Context Lost."),C=!0}function Ue(){Uf("WebGLRenderer: Context Restored."),C=!1;const b=Vt.autoReset,z=pe.enabled,$=pe.autoUpdate,W=pe.needsUpdate,Y=pe.type;We(),Vt.autoReset=b,pe.enabled=z,pe.autoUpdate=$,pe.needsUpdate=W,pe.type=Y}function Me(b){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function je(b){const z=b.target;z.removeEventListener("dispose",je),Jt(z)}function Jt(b){Ii(b),Ge.remove(b)}function Ii(b){const z=Ge.get(b).programs;z!==void 0&&(z.forEach(function($){j.releaseProgram($)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,$,W,Y,ge){z===null&&(z=tt);const Pe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_e=kw(b,z,$,W,Y);fe.setMaterial(W,Pe);let Te=$.index,ke=1;if(W.wireframe===!0){if(Te=V.getWireframeAttribute($),Te===void 0)return;ke=2}const Xe=$.drawRange,ot=$.attributes.position;let Ne=Xe.start*ke,it=(Xe.start+Xe.count)*ke;ge!==null&&(Ne=Math.max(Ne,ge.start*ke),it=Math.min(it,(ge.start+ge.count)*ke)),Te!==null?(Ne=Math.max(Ne,0),it=Math.min(it,Te.count)):ot!=null&&(Ne=Math.max(Ne,0),it=Math.min(it,ot.count));const Wt=it-Ne;if(Wt<0||Wt===1/0)return;xe.setup(Y,W,_e,$,Te);let At,wt=K;if(Te!==null&&(At=A.get(Te),wt=ie,wt.setIndex(At)),Y.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*gt()),wt.setMode(H.LINES)):wt.setMode(H.TRIANGLES);else if(Y.isLine){let xn=W.linewidth;xn===void 0&&(xn=1),fe.setLineWidth(xn*gt()),Y.isLineSegments?wt.setMode(H.LINES):Y.isLineLoop?wt.setMode(H.LINE_LOOP):wt.setMode(H.LINE_STRIP)}else Y.isPoints?wt.setMode(H.POINTS):Y.isSprite&&wt.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))wt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const xn=Y._multiDrawStarts,Le=Y._multiDrawCounts,Dn=Y._multiDrawCount,_t=Te?A.get(Te).bytesPerElement:1,ks=Ge.get(W).currentProgram.getUniforms();for(let yn=0;yn<Dn;yn++)ks.setValue(H,"_gl_DrawID",yn),wt.render(xn[yn]/_t,Le[yn])}else if(Y.isInstancedMesh)wt.renderInstances(Ne,Wt,Y.count);else if($.isInstancedBufferGeometry){const xn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Le=Math.min($.instanceCount,xn);wt.renderInstances(Ne,Wt,Le)}else wt.render(Ne,Wt)};function Zg(b,z,$,W){N!==null&&b.isNodeMaterial&&N.setObject(W,b),ce===!0&&J.setState(b,$,!1),b.transparent===!0&&b.side===Hn&&b.forceSinglePass===!1?(b.side=$n,b.needsUpdate=!0,$a(b,z,W),b.side=mo,b.needsUpdate=!0,$a(b,z,W),b.side=Hn):$a(b,z,W)}this.compile=function(b,z,$=null){$===null&&($=b),N!==null&&N.renderStart(b,z,$),y=Z.get($),y.init(z),M.push(y),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),b!==$&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),be=this.localClippingEnabled,ce=J.init(this.clippingPlanes,be),ce===!0&&J.setGlobalState(this.clippingPlanes,z),N!==null&&pe.render(y.state.shadowsArray,$,z);const W=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ge=Y.material;if(ge)if(Array.isArray(ge))for(let Pe=0;Pe<ge.length;Pe++){const _e=ge[Pe];Zg(_e,$,z,Y),W.add(_e)}else Zg(ge,$,z,Y),W.add(ge)}),y=M.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(b,z,$=null){const W=this.compile(b,z,$);return new Promise(Y=>{function ge(){if(W.forEach(function(Pe){const Te=Ge.get(Pe).currentProgram;(Te===void 0||Te.isReady())&&W.delete(Pe)}),W.size===0){Y(b);return}setTimeout(ge,10)}nt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Nh=null;function Fw(b){Nh&&Nh(b)}function Jg(){Os.stop()}function jg(){Os.start()}const Os=new dM;Os.setAnimationLoop(Fw),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(b){Nh=b,re.setAnimationLoop(b),b===null?Os.stop():Os.start()},re.addEventListener("sessionstart",Jg),re.addEventListener("sessionend",jg),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(b,z);const $=re.enabled===!0&&re.isPresenting===!0,W=R!==null&&(k===null||$)&&R.begin(T,k);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(z),z=re.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,z,k),y=Z.get(b,M.length),y.init(z),y.state.textureUnits=Ye.getTextureUnits(),M.push(y),ve.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?de.setFromArrayCamera(z):Q.setFromProjectionMatrix(ve,Yi,z.reversedDepth),be=this.localClippingEnabled,ce=J.init(this.clippingPlanes,be),E=me.get(b,g.length),E.init(),g.push(E),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const Pe=T.xr.getDepthSensingMesh();Pe!==null&&Ih(Pe,z,-1/0,T.sortObjects)}Ih(b,z,0,T.sortObjects),E.finish(),N!==null&&N.updateLights(y.state.lightsArray),T.sortObjects===!0&&E.sort(ze,Rt),st=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,st&&Ce.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ce===!0&&J.beginShadows();const Y=y.state.shadowsArray;if(pe.render(Y,b,z),ce===!0&&J.endShadows(),(W&&R.hasRenderPass())===!1){const Pe=E.opaque,_e=E.transmissive;if(y.setupLights(),z.isArrayCamera){const Te=z.cameras;if(_e.length>0)for(let ke=0,Xe=Te.length;ke<Xe;ke++){const ot=Te[ke];e_(Pe,_e,b,ot)}st&&Ce.render(b);for(let ke=0,Xe=Te.length;ke<Xe;ke++){const ot=Te[ke];Qg(E,b,ot,ot.viewport)}}else _e.length>0&&e_(Pe,_e,b,z),st&&Ce.render(b),Qg(E,b,z)}k!==null&&U===0&&(Ye.updateMultisampleRenderTarget(k),Ye.updateRenderTargetMipmap(k)),W&&R.end(T),b.isScene===!0&&b.onAfterRender(T,b,z),xe.resetDefaultState(),G=-1,X=null,M.pop(),M.length>0?(y=M[M.length-1],Ye.setTextureUnits(y.state.textureUnits),ce===!0&&J.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,N!==null&&N.renderEnd()};function Ih(b,z,$,W){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)y.pushLight(b),b.castShadow&&y.pushShadow(b);else if(b.isSprite){const Pe=z.isArrayCamera?de:Q;if(!b.frustumCulled||b.intersectsFrustum(Pe)){W&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ve);const _e=ne.update(b),Te=b.material;Te.visible&&E.push(b,_e,Te,$,Oe.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){const Pe=z.isArrayCamera?de:Q;if(!b.frustumCulled||b.intersectsFrustum(Pe)){const _e=ne.update(b),Te=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Oe.copy(_e.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(ve)),Array.isArray(Te)){const ke=_e.groups;for(let Xe=0,ot=ke.length;Xe<ot;Xe++){const Ne=ke[Xe],it=Te[Ne.materialIndex];it&&it.visible&&E.push(b,_e,it,$,Oe.z,Ne,z)}}else Te.visible&&E.push(b,_e,Te,$,Oe.z,null,z)}}}const ge=b.children;for(let Pe=0,_e=ge.length;Pe<_e;Pe++)Ih(ge[Pe],z,$,W)}function Qg(b,z,$,W){const{opaque:Y,transmissive:ge,transparent:Pe}=b;y.setupLightsView($),ce===!0&&J.setGlobalState(T.clippingPlanes,$),W&&fe.viewport(ee.copy(W)),Y.length>0&&Nu(Y,z,$),ge.length>0&&Nu(ge,z,$),Pe.length>0&&Nu(Pe,z,$),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function e_(b,z,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){const Ne=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new Cn(1,1,{generateMipmaps:!0,type:Ne?Rn:li,minFilter:Ta,samples:Math.max(4,Mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const ge=y.state.transmissionRenderTarget[W.id],Pe=W.viewport||ee;ge.setSize(Pe.z*T.transmissionResolutionScale,Pe.w*T.transmissionResolutionScale);const _e=T.getRenderTarget(),Te=T.getActiveCubeFace(),ke=T.getActiveMipmapLevel();T.setRenderTarget(ge),T.getClearColor(q),le=T.getClearAlpha(),le<1&&T.setClearColor(16777215,.5),T.clear(),st&&Ce.render($);const Xe=T.toneMapping;T.toneMapping=Fr;const ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),ce===!0&&J.setGlobalState(T.clippingPlanes,W),Nu(b,$,W),Ye.updateMultisampleRenderTarget(ge),Ye.updateRenderTargetMipmap(ge),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let it=0,Wt=z.length;it<Wt;it++){const At=z[it],{object:wt,geometry:xn,material:Le,group:Dn}=At;if(Le.side===Hn&&wt.layers.test(W.layers)){const _t=Le.side;Le.side=$n,Le.needsUpdate=!0,t_(wt,$,W,xn,Le,Dn),Le.side=_t,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ye.updateMultisampleRenderTarget(ge),Ye.updateRenderTargetMipmap(ge))}T.setRenderTarget(_e,Te,ke),T.setClearColor(q,le),ot!==void 0&&(W.viewport=ot),T.toneMapping=Xe}function Nu(b,z,$){const W=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,ge=b.length;Y<ge;Y++){const Pe=b[Y],{object:_e,geometry:Te,group:ke}=Pe;let Xe=Pe.material;Xe.allowOverride===!0&&W!==null&&(Xe=W),_e.layers.test($.layers)&&t_(_e,z,$,Te,Xe,ke)}}function t_(b,z,$,W,Y,ge){N!==null&&Y.isNodeMaterial&&N.setObject(b,Y),b.onBeforeRender(T,z,$,W,Y,ge),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(T,z,$,W,b,ge),Y.transparent===!0&&Y.side===Hn&&Y.forceSinglePass===!1?(Y.side=$n,Y.needsUpdate=!0,T.renderBufferDirect($,z,W,Y,b,ge),Y.side=mo,Y.needsUpdate=!0,T.renderBufferDirect($,z,W,Y,b,ge),Y.side=Hn):T.renderBufferDirect($,z,W,Y,b,ge),b.onAfterRender(T,z,$,W,Y,ge)}function n_(b){let z=0;for(const $ of b)$.texture!==null&&z++;return z}function $a(b,z,$){z.isScene!==!0&&(z=tt);const W=Ge.get(b),Y=y.state.lights,ge=y.state.shadowsArray,Pe=Y.state.version,_e=j.getParameters(b,Y.state,ge,z,$,y.state.lightProbeGridArray),Te=j.getProgramCacheKey(_e);let ke=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;const Xe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=L.get(b.envMap||W.environment,Xe),W.envMapRotation=W.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",je),ke=new Map,W.programs=ke,W.programVariants=new Map);let ot=ke.get(Te);if(ot!==void 0){if(W.currentProgram===ot&&W.lightsStateVersion===Pe)return r_(b,_e),ot}else _e.uniforms=j.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,$,_e),b.onBeforeCompile(_e,T),ot=j.acquireProgram(_e,Te),ke.set(Te,ot),W.uniforms=_e.uniforms;const Ne=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ne.clippingPlanes=J.uniform),r_(b,_e),W.needsLights=zw(b),W.lightsStateVersion=Pe,W.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.sunLights.value=Y.state.sun,Ne.sunLightShadows.value=Y.state.sunShadow,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ne.sunShadowCascade.value=Y.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=n_(y.state.lightProbeGridArray),W.currentProgram=ot,W.uniformsList=null,ot}function Ow(b,z,$,W,Y){const ge=Ge.get(b),Pe=ge.currentProgram.id+","+W+","+Y;let _e=ge.programVariants.get(Pe);return _e===void 0?(_e=$a(b,z,$),ge.programVariants.set(Pe,_e)):(ge.currentProgram=_e,ge.uniformsList=null,ge.outputColorSpace=W,ge.toneMapping=Y),_e}function i_(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=Qc.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function r_(b,z){const $=Ge.get(b);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function kw(b,z,$,W,Y){z.isScene!==!0&&(z=tt),Ye.resetTextureUnits();const ge=z.fog,Pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,_e=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:at.workingColorSpace,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,ke=L.get(W.envMap||Pe,Te),Xe=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ot=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ne=!!$.morphAttributes.position,it=!!$.morphAttributes.normal,Wt=!!$.morphAttributes.color;let At=Fr;W.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(At=T.toneMapping);const wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xn=wt!==void 0?wt.length:0,Le=Ge.get(W),Dn=y.state.lights;if(ce===!0&&(be===!0||b!==X)){const Ct=b===X&&W.id===G;J.setState(W,b,Ct)}let _t=!1,ks=!1;W.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Dn.state.version||Y.isBatchedMesh&&Le.batching===!1||!Y.isBatchedMesh&&Le.batching===!0||Y.isBatchedMesh&&Le.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Le.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Le.instancing===!1||!Y.isInstancedMesh&&Le.instancing===!0||Y.isSkinnedMesh&&Le.skinning===!1||!Y.isSkinnedMesh&&Le.skinning===!0||Y.isInstancedMesh&&Le.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Le.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Le.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Le.instancingMorph===!1&&Y.morphTexture!==null||Le.envMap!==ke||W.fog===!0&&Le.fog!==ge||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==Xe||Le.vertexTangents!==ot||Le.morphTargets!==Ne||Le.morphNormals!==it||Le.morphColors!==Wt||Le.morphTargetsCount!==xn||Le.numLightProbeGrids!==n_(y.state.lightProbeGridArray)?_t=!0:(Le.outputColorSpace!==_e||Le.toneMapping!==At)&&(ks=!0):(_t=!0,Le.__version=W.version);let yn=Le.currentProgram;(_t===!0||ks===!0)&&(yn=ks===!0?Ow(W,z,Y,_e,At):$a(W,z,Y),N&&W.isNodeMaterial&&N.onUpdateProgram(W,yn,Le));let Iu=!1,Jr=!1,Bs=!1;const dt=yn.getUniforms(),un=Le.uniforms;if(fe.useProgram(yn.program)&&(Iu=!0,Jr=!0,Bs=!0),W.id!==G&&(G=W.id,Jr=!0),Iu||X!==b){fe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),dt.setValue(H,"projectionMatrix",b.projectionMatrix),dt.setValue(H,"viewMatrix",b.matrixWorldInverse);const rn=dt.map.cameraPosition;rn!==void 0&&rn.setValue(H,Ke.setFromMatrixPosition(b.matrixWorld)),Mt.logarithmicDepthBuffer&&dt.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&dt.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),X!==b&&(X=b,Jr=!0,Bs=!0)}if(Le.needsLights&&(Dn.state.sunShadowMap.length>0&&dt.setValue(H,"sunShadowMap",Dn.state.sunShadowMap,Ye),Dn.state.directionalShadowMap.length>0&&dt.setValue(H,"directionalShadowMap",Dn.state.directionalShadowMap,Ye),Dn.state.spotShadowMap.length>0&&dt.setValue(H,"spotShadowMap",Dn.state.spotShadowMap,Ye),Dn.state.pointShadowMap.length>0&&dt.setValue(H,"pointShadowMap",Dn.state.pointShadowMap,Ye)),Y.isSkinnedMesh){dt.setOptional(H,Y,"bindMatrix"),dt.setOptional(H,Y,"bindMatrixInverse");const Ct=Y.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),dt.setValue(H,"boneTexture",Ct.boneTexture,Ye))}Y.isBatchedMesh&&(dt.setOptional(H,Y,"batchingTexture"),dt.setValue(H,"batchingTexture",Y._matricesTexture,Ye),dt.setOptional(H,Y,"batchingIdTexture"),dt.setValue(H,"batchingIdTexture",Y._indirectTexture,Ye),dt.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&dt.setValue(H,"batchingColorTexture",Y._colorsTexture,Ye));const Ui=$.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&O.update(Y,$,yn),(Jr||Le.receiveShadow!==Y.receiveShadow)&&(Le.receiveShadow=Y.receiveShadow,dt.setValue(H,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=FL()),Jr){if(dt.setValue(H,"toneMappingExposure",T.toneMappingExposure),Le.needsLights&&Bw(un,Bs),ge&&W.fog===!0&&he.refreshFogUniforms(un,ge),he.refreshMaterialUniforms(un,W,ye,Fe,y.state.transmissionRenderTarget[b.id]),Le.needsLights&&Le.numLightProbeGrids>0){const Ct=w;let rn=0;for(const Qi of y.state.lightProbeGridArray)Qi.texture!==null&&(Ct.textures[rn]=Qi.texture,Ct.min[rn]=Qi.boundingBox.min,Ct.max[rn]=Qi.boundingBox.max,Ct.resolution[rn]=Qi.resolution,Ct.intensity[rn]=Qi.intensity,rn++);for(const Qi in Ct)Ct[Qi].length=rn;un.probesSH.value=Ct.textures,un.probesMin.value=Ct.min,un.probesMax.value=Ct.max,un.probesResolution.value=Ct.resolution,un.probesIntensity.value=Ct.intensity}Qc.upload(H,i_(Le),un,Ye)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qc.upload(H,i_(Le),un,Ye),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&dt.setValue(H,"center",Y.center),dt.setValue(H,"modelViewMatrix",Y.modelViewMatrix),dt.setValue(H,"normalMatrix",Y.normalMatrix),dt.setValue(H,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){const Ct=W.uniformsGroups;for(let rn=0,Qi=Ct.length;rn<Qi;rn++){const o_=Ct[rn];Se.update(o_,yn),Se.bind(o_,yn)}}return yn}function Bw(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function zw(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,z,$){const W=Ge.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ge.get(b.texture).__webglTexture=z,Ge.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const $=Ge.get(b);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,$=0){k=b,B=z,U=$;let W=null,Y=!1,ge=!1;if(b){const _e=Ge.get(b);if(_e.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(H.FRAMEBUFFER,_e.__webglFramebuffer),ee.copy(b.viewport),se.copy(b.scissor),Be=b.scissorTest,fe.viewport(ee),fe.scissor(se),fe.setScissorTest(Be),G=-1;return}else if(_e.__webglFramebuffer===void 0)Ye.setupRenderTarget(b);else if(_e.__hasExternalTextures)Ye.rebindTextures(b,Ge.get(b.texture).__webglTexture,Ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Xe=b.depthTexture;if(_e.__boundDepthTexture!==Xe){if(Xe!==null&&Ge.has(Xe)&&(b.width!==Xe.image.width||b.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(b)}}const Te=b.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ge=!0);const ke=Ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ke[z])?W=ke[z][$]:W=ke[z],Y=!0):b.samples>0&&Ye.useMultisampledRTT(b)===!1?W=Ge.get(b).__webglMultisampledFramebuffer:Array.isArray(ke)?W=ke[$]:W=ke,ee.copy(b.viewport),se.copy(b.scissor),Be=b.scissorTest}else ee.copy(He).multiplyScalar(ye).round(),se.copy(et).multiplyScalar(ye).round(),Be=ct;if($!==0&&(W=D),fe.bindFramebuffer(H.FRAMEBUFFER,W)&&fe.drawBuffers(b,W),fe.viewport(ee),fe.scissor(se),fe.setScissorTest(Be),Y){const _e=Ge.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e.__webglTexture,$)}else if(ge){const _e=z;for(let Te=0;Te<b.textures.length;Te++){const ke=Ge.get(b.textures[Te]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Te,ke.__webglTexture,$,_e)}}else if(b!==null&&$!==0){const _e=Ge.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_e.__webglTexture,$)}G=-1};function s_(b){const z=Ge.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Mt.textureFormatReadable(b.format),z.__typeReadable=Mt.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,$,W,Y,ge,Pe,_e=0){if(!(b&&b.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe]),Array.isArray(Te)&&(Te=Te[0]),Te){const ke=fe.getBoundFramebuffer(H.READ_FRAMEBUFFER);fe.bindFramebuffer(H.READ_FRAMEBUFFER,Te);try{const Xe=b.textures[_e],ot=Xe.format,Ne=Xe.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_e);const it=s_(Xe);if(it.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-W&&$>=0&&$<=b.height-Y&&H.readPixels(z,$,W,Y,ue.convert(ot),ue.convert(Ne),ge)}finally{fe.bindFramebuffer(H.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(b,z,$,W,Y,ge,Pe,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe]),Array.isArray(Te)&&(Te=Te[0]),Te)if(z>=0&&z<=b.width-W&&$>=0&&$<=b.height-Y){const ke=fe.getBoundFramebuffer(H.READ_FRAMEBUFFER);fe.bindFramebuffer(H.READ_FRAMEBUFFER,Te);const Xe=b.textures[_e],ot=Xe.format,Ne=Xe.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_e);const it=s_(Xe);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Wt),H.bufferData(H.PIXEL_PACK_BUFFER,ge.byteLength,H.STREAM_READ),H.readPixels(z,$,W,Y,ue.convert(ot),ue.convert(Ne),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(H.READ_FRAMEBUFFER,ke);const At=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await oA(H,At,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Wt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ge),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Wt),H.deleteSync(At),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,$=0){const W=Math.pow(2,-$),Y=Math.floor(b.image.width*W),ge=Math.floor(b.image.height*W),Pe=z!==null?z.x:0,_e=z!==null?z.y:0;Ye.setTexture2D(b,0),fe.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,Pe,_e,Y,ge),fe.unbindTexture()},this.copyTextureToTexture=function(b,z,$=null,W=null,Y=0,ge=0){let Pe,_e,Te,ke,Xe,ot,Ne,it,Wt;const At=b.isCompressedTexture?b.mipmaps[ge]:b.image;if($!==null)Pe=$.max.x-$.min.x,_e=$.max.y-$.min.y,Te=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,Xe=$.min.y,ot=$.isBox3?$.min.z:0;else{const dt=Math.pow(2,-Y);Pe=Math.floor(b.width*dt),_e=Math.floor(b.height*dt),b.isDataArrayTexture?Te=At.depth:b.isData3DTexture?Te=Math.floor(At.depth*dt):Te=1,ke=0,Xe=0,ot=0}W!==null?(Ne=W.x,it=W.y,Wt=W.z):(Ne=0,it=0,Wt=0);const wt=ue.convert(z.format),xn=ue.convert(z.type);let Le;z.isData3DTexture?(Ye.setTexture3D(z,0),Le=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ye.setTexture2DArray(z,0),Le=H.TEXTURE_2D_ARRAY):(Ye.setTexture2D(z,0),Le=H.TEXTURE_2D),fe.activeTexture(H.TEXTURE0),fe.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),fe.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),fe.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);const Dn=fe.getParameter(H.UNPACK_ROW_LENGTH),_t=fe.getParameter(H.UNPACK_IMAGE_HEIGHT),ks=fe.getParameter(H.UNPACK_SKIP_PIXELS),yn=fe.getParameter(H.UNPACK_SKIP_ROWS),Iu=fe.getParameter(H.UNPACK_SKIP_IMAGES);fe.pixelStorei(H.UNPACK_ROW_LENGTH,At.width),fe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,At.height),fe.pixelStorei(H.UNPACK_SKIP_PIXELS,ke),fe.pixelStorei(H.UNPACK_SKIP_ROWS,Xe),fe.pixelStorei(H.UNPACK_SKIP_IMAGES,ot);const Jr=b.isDataArrayTexture||b.isData3DTexture,Bs=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const dt=Ge.get(b),un=Ge.get(z),Ui=Ge.get(dt.__renderTarget),Ct=Ge.get(un.__renderTarget);fe.bindFramebuffer(H.READ_FRAMEBUFFER,Ui.__webglFramebuffer),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let rn=0;rn<Te;rn++)Jr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.get(b).__webglTexture,Y,ot+rn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.get(z).__webglTexture,ge,Wt+rn)),H.blitFramebuffer(ke,Xe,ke+Pe,Xe+_e,Ne,it,Ne+Pe,it+_e,H.DEPTH_BUFFER_BIT,H.NEAREST);fe.bindFramebuffer(H.READ_FRAMEBUFFER,null),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||Ge.has(b)){const dt=Ge.get(b),un=Ge.get(z);fe.bindFramebuffer(H.READ_FRAMEBUFFER,I),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let Ui=0;Ui<Te;Ui++)Jr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dt.__webglTexture,Y,ot+Ui):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dt.__webglTexture,Y),Bs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,un.__webglTexture,ge,Wt+Ui):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,un.__webglTexture,ge),Y!==0?H.blitFramebuffer(ke,Xe,ke+Pe,Xe+_e,Ne,it,Ne+Pe,it+_e,H.COLOR_BUFFER_BIT,H.NEAREST):Bs?H.copyTexSubImage3D(Le,ge,Ne,it,Wt+Ui,ke,Xe,Pe,_e):H.copyTexSubImage2D(Le,ge,Ne,it,ke,Xe,Pe,_e);fe.bindFramebuffer(H.READ_FRAMEBUFFER,null),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Bs?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Le,ge,Ne,it,Wt,Pe,_e,Te,wt,xn,At.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Le,ge,Ne,it,Wt,At.width,At.height,Te,wt,At.data):H.texSubImage3D(Le,ge,Ne,it,Wt,Pe,_e,Te,wt,xn,At):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ge,Ne,it,Pe,_e,wt,xn,At.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ge,Ne,it,At.width,At.height,wt,At.data):H.texSubImage2D(H.TEXTURE_2D,ge,Ne,it,Pe,_e,wt,xn,At);fe.pixelStorei(H.UNPACK_ROW_LENGTH,Dn),fe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t),fe.pixelStorei(H.UNPACK_SKIP_PIXELS,ks),fe.pixelStorei(H.UNPACK_SKIP_ROWS,yn),fe.pixelStorei(H.UNPACK_SKIP_IMAGES,Iu),ge===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Le),fe.unbindTexture()},this.initRenderTarget=function(b){Ge.get(b).__webglFramebuffer===void 0&&Ye.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ye.setTextureCube(b,0):b.isData3DTexture?Ye.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ye.setTexture2DArray(b,0):Ye.setTexture2D(b,0),fe.unbindTexture()},this.resetState=function(){B=0,U=0,k=null,fe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const ef={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class qa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const kL=new hM(-1,1,1,-1,0,1);class BL extends nn{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const zL=new BL;class Sg{constructor(e){this._mesh=new Ve(zL,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,kL)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class HL extends qa{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=La.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Sg(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Nx extends qa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class GL extends qa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class VL{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new te);this._width=i.width,this._height=i.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new HL(ef),this.copyPass.material.blending=io,this.timer=new Ob}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nx!==void 0&&(o instanceof Nx?i=!0:o instanceof GL&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class WL extends qa{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ae}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const XL={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Da extends qa{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new te(e.x,e.y):new te(256,256),this.clearColor=new Ae(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(s,o,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Cn(s,o,{type:Rn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Cn(s,o,{type:Rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=XL;this.highPassUniforms=La.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new te(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=La.clone(ef.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:ef.vertexShader,fragmentShader:ef.fragmentShader,premultipliedAlpha:!0,blending:bs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ae,this._oldClearAlpha=1,this._basic=new Kr,this._fsQuad=new Sg(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new te(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Da.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Da.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Dt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new te(.5,.5)},direction:{value:new te(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Da.BlurDirectionX=new te(1,0);Da.BlurDirectionY=new te(0,1);const Lc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class YL extends qa{constructor(){super(),this.isOutputPass=!0,this.uniforms=La.clone(Lc.uniforms),this.material=new aM({name:Lc.name,uniforms:this.uniforms,vertexShader:Lc.vertexShader,fragmentShader:Lc.fragmentShader}),this._fsQuad=new Sg(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===X0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Y0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===q0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===K0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Z0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const qL=6;function $L(){return{uTime:{value:0},uPulse:{value:0},uEnergy:{value:0},uBall:{value:new F(0,3,-2.5)},uBallRot:{value:0},uFleckRows:{value:26},uFleckDensity:{value:.5},uFleckGain:{value:1},uFleckColors:{value:[new Ae("#fff"),new Ae("#fff"),new Ae("#fff")]},uRipples:{value:Array.from({length:qL},()=>new St(0,0,-100,0))}}}const TM=`
  uniform vec3 uBall;
  uniform float uBallRot;
  uniform float uFleckRows;
  uniform float uFleckDensity;
  uniform float uFleckGain;
  uniform vec3 uFleckColors[3];
  uniform float uEnergy;
  uniform float uPulse;

  float fleckHash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  vec3 flecks(vec3 wp) {
    vec3 d = wp - uBall;
    float dist = length(d);
    d /= dist;
    float blur = length(fwidth(d)) * uFleckRows * 0.45;
    float c = cos(uBallRot), s = sin(uBallRot);
    d = vec3(c * d.x - s * d.z, d.y, s * d.x + c * d.z);
    float lat = asin(clamp(d.y, -1.0, 1.0)) / 3.14159 * uFleckRows;
    float row = floor(lat);
    float cols = max(5.0, floor(2.0 * uFleckRows * cos((row + 0.5) / uFleckRows * 3.14159)));
    float lon = (atan(d.z, d.x) / 6.28318 + 0.5) * cols;
    vec2 id = vec2(floor(lon), row);
    float h = fleckHash(id + 7.0);
    float h2 = fleckHash(id.yx + 31.0);
    vec2 q = abs(vec2(fract(lon), fract(lat)) - 0.5 - (vec2(h2, fleckHash(id + 91.0)) - 0.5) * 0.42);
    float size = 0.1 + 0.1 * h2;
    float edge = 0.045 + blur;
    float shape = 1.0 - smoothstep(size - edge * 0.5, size + edge, max(q.x, q.y));
    shape *= size / (size + blur);
    float lit = step(1.0 - uFleckDensity, h);
    vec3 col = h2 < 0.5 ? uFleckColors[0] : (h2 < 0.8 ? uFleckColors[1] : uFleckColors[2]);
    float gain = uFleckGain * mix(0.3, 1.0 + 0.45 * uPulse, uEnergy);
    return col * shape * lit * gain * (0.45 + h2) / (1.0 + dist * dist * 0.035);
  }
`;function AM(n,e,t=1){return n.onBeforeCompile=i=>{Object.assign(i.uniforms,e,{uFleckStrength:{value:t}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFleckPos;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 fleckPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          fleckPos = instanceMatrix * fleckPos;
        #endif
        vFleckPos = (modelMatrix * fleckPos).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFleckPos;
uniform float uFleckStrength;
${TM}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 toBall = normalize((viewMatrix * vec4(uBall, 1.0)).xyz + vViewPosition);
        totalEmissiveRadiance += flecks(vFleckPos) * uFleckStrength * (0.25 + diffuseColor.rgb) * smoothstep(0.0, 0.35, dot(normal, toBall));`)},n.customProgramCacheKey=()=>"flecks",n}const bn=(n,e=2.4)=>new Kr({color:new Ae(n).multiplyScalar(e)});function xh(n,e,t){const i=new GS;i.background=new Ae(e);const r=new Ut(1,1),s=t.map(l=>{const u=bn(l.color,l.intensity);u.side=Hn;const c=new Ve(r,u);return c.position.set(...l.position),c.scale.set(l.size[0],l.size[1],1),c.lookAt(0,0,0),i.add(c),u}),o=new _u(n),a=o.fromScene(i,.02).texture;return o.dispose(),r.dispose(),s.forEach(l=>l.dispose()),a}function Mg(n,e,t,i,r){const s=new ti(t*.06,t,e,40,1,!0);s.translate(0,-e/2,0);const o=new Dt({transparent:!0,depthWrite:!1,side:Hn,blending:bs,uniforms:{uColor:{value:new Ae(n)},uIntensity:{value:i},uEnergy:r.uEnergy,uPulse:r.uPulse},vertexShader:`
      varying float vAlong; varying vec3 vN; varying vec3 vV;
      void main() {
        vAlong = uv.y;
        vN = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uIntensity; uniform float uEnergy; uniform float uPulse;
      varying float vAlong; varying vec3 vN; varying vec3 vV;
      void main() {
        float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
        // nas bordas do cone a interpolação passa um fio de 0..1; pow de negativo vira NaN
        float along = clamp(vAlong, 0.0, 1.0);
        float fade = pow(along, 1.7) * (1.0 - smoothstep(0.94, 1.0, along));
        gl_FragColor = vec4(uColor * edge * fade * uIntensity * mix(0.25, 0.85 + 0.3 * uPulse, uEnergy), 1.0);
      }`});return new Ve(s,o)}let dl=null;function bM(){if(dl)return dl;const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.42)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),dl=new ph(n),dl.userData.shared=!0,dl}function ro(n,e,t){const i=new WA(new XS({map:bM(),color:n,opacity:t,transparent:!0,depthWrite:!1,blending:bs}));return i.scale.setScalar(e),i}function yh(n,e,t){const i=new Float32Array(e*3);for(let o=0;o<e;o++)i[o*3]=(Math.random()-.5)*t[0],i[o*3+1]=Math.random()*t[1],i[o*3+2]=(Math.random()-.5)*t[2];const r=new nn;return r.setAttribute("position",new Zi(i,3)),{points:new $A(r,new $S({map:bM(),color:n,size:.035,transparent:!0,opacity:.5,depthWrite:!1,blending:bs})),update(o){for(let a=0;a<e;a++){let l=i[a*3+1]+o*(.02+a%7*.006);l>t[1]&&(l=0),i[a*3+1]=l}r.attributes.position.needsUpdate=!0}}}class KL{constructor(e){this.photos=e,this.textures=[],this.waiting=new Map}load(){if(this.textures.length)return;const e=new lM;this.photos.forEach((t,i)=>{const r=e.load(t.thumb,()=>{var s;(s=this.waiting.get(i))==null||s.forEach(o=>o()),this.waiting.delete(i)});r.colorSpace=mn,r.anisotropy=4,r.userData.shared=!0,this.textures.push(r)})}get count(){return this.photos.length}get(e){return this.textures[e%Math.max(1,this.count)]??null}whenLoaded(e,t){var r;const i=(r=this.get(e))==null?void 0:r.image;i!=null&&i.width?t():this.waiting.set(e,[...this.waiting.get(e)??[],t])}aspect(e){var i;const t=(i=this.get(e))==null?void 0:i.image;return t!=null&&t.width?t.width/t.height:null}forget(){this.waiting.clear()}dispose(){this.waiting.clear(),this.textures.forEach(e=>e.dispose())}}class zf extends Ve{constructor(e,t,i,r,s=1){super(new Ut(t,i),new Kr({color:"#17121a"})),this.store=e,this.w=t,this.h=i,this.brightness=s,this.index=-1,this.show(r)}show(e){if(this.store.count===0)return;const t=(e%this.store.count+this.store.count)%this.store.count;this.index=t,this.userData.pick={...this.userData.pick,type:"photo",index:t},this.store.whenLoaded(t,()=>{if(this.index!==t)return;const i=this.store.get(t),r=i.image,s=r.width/r.height/(this.w/this.h),o=Math.min(1,1/s)/2,a=Math.min(1,s)/2,l=.5+(.5-a)*.3;this.geometry.attributes.uv.copyArray([.5-o,l+a,.5+o,l+a,.5-o,l-a,.5+o,l-a]),this.geometry.attributes.uv.needsUpdate=!0;const u=!this.material.map;this.material.map=i,u&&(this.material.color.setScalar(this.brightness),this.material.needsUpdate=!0)})}}const pl=new F;function wi(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;pl.copy(e),pl[i]=0,pl.normalize();const u=.5*o/(o+a),c=1-pl.angleTo(n)/l;return Math.sign(pl[t])===1?c*u:a/(o+a)+u+u*(1-c)}class wg extends Wa{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new F,u=new F,c=new F(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=h.length/6,x=new F,_=.5/o;for(let d=0,v=0;d<h.length;d+=3,v+=2)switch(l.fromArray(h,d),u.copy(l),u.x-=Math.sign(u.x)*_,u.y-=Math.sign(u.y)*_,u.z-=Math.sign(u.z)*_,u.normalize(),h[d+0]=c.x*Math.sign(l.x)+u.x*s,h[d+1]=c.y*Math.sign(l.y)+u.y*s,h[d+2]=c.z*Math.sign(l.z)+u.z*s,f[d+0]=u.x,f[d+1]=u.y,f[d+2]=u.z,Math.floor(d/m)){case 0:x.set(1,0,0),p[v+0]=wi(x,u,"z","y",s,i),p[v+1]=1-wi(x,u,"y","z",s,t);break;case 1:x.set(-1,0,0),p[v+0]=1-wi(x,u,"z","y",s,i),p[v+1]=1-wi(x,u,"y","z",s,t);break;case 2:x.set(0,1,0),p[v+0]=1-wi(x,u,"x","z",s,e),p[v+1]=wi(x,u,"z","x",s,i);break;case 3:x.set(0,-1,0),p[v+0]=1-wi(x,u,"x","z",s,e),p[v+1]=1-wi(x,u,"z","x",s,i);break;case 4:x.set(0,0,1),p[v+0]=1-wi(x,u,"x","y",s,e),p[v+1]=1-wi(x,u,"y","x",s,t);break;case 5:x.set(0,0,-1),p[v+0]=wi(x,u,"x","y",s,e),p[v+1]=1-wi(x,u,"y","x",s,t);break}}static fromJSON(e){return new wg(e.width,e.height,e.depth,e.segments,e.radius)}}function Eg(n){const e=String.fromCharCode(65+Math.floor(n/9)),t=n%9+1;return`${e}${t}`}const mi=(n="#dfe3ea",e=.14)=>new Kn({color:n,metalness:1,roughness:e}),Zn=(n,e,t=.32,i)=>AM(new Rb({color:n,roughness:t,map:i??null,clearcoat:.8,clearcoatRoughness:.15}),e,.7);function De(n,e,t,i,r=0,s=0,o=0,a=.012){const l=new Ve(new wg(n,e,t,3,Math.min(a,n/2.1,e/2.1,t/2.1)),i);return l.position.set(r,s,o),l}function fr(n,e,t,i=0,r=0,s=0,o=40,a=n){const l=new Ve(new ti(a,n,e,o),t);return l.position.set(i,r,s),l}function Xi(n,e,t,i=0,r=0,s=0){const o=new Ve(new _g(n,e,14,56),t);return o.position.set(i,r,s),o}function Hf(n,e,t,i=.012){const r=new Lu(n.map(([o,a])=>new te(-o,a))),s=new gu(r,{depth:e-i*2,bevelSize:i,bevelThickness:i,bevelSegments:3});return s.translate(0,0,-(e-i*2)/2),s.rotateY(Math.PI/2),new Ve(s,t)}function Zr(n,e){return n.userData.pick=e,n}function Sh(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));const r=new ph(i);return r.colorSpace=mn,r.anisotropy=8,r}function ZL(n,e,t){const i=Sh(512,512,r=>{r.fillStyle=e,r.fillRect(0,0,512,512);for(let s=0;s<260;s++){const o=Math.random()*512;r.strokeStyle=Math.random()<.6?n:t,r.globalAlpha=.08+Math.random()*.2,r.lineWidth=.5+Math.random()*2.4,r.beginPath(),r.moveTo(o,0),r.bezierCurveTo(o+14*Math.sin(s),170,o-18*Math.cos(s),340,o+8*Math.sin(s*2),512),r.stroke()}});return i.wrapS=i.wrapT=Pf,i}function Na(n,e,t){const i=new vt,r=new vt;i.add(r),r.add(new Ve(new Wr(n*.985,40,28),new Kn({color:"#0a0a0e",roughness:.6})));const s=[];for(let h=0;h<e;h++){const f=((h+.5)/e-.5)*Math.PI,p=Math.max(4,Math.round(e*2*Math.cos(f)));for(let m=0;m<p;m++)s.push([f,m/p*Math.PI*2,2*Math.PI*Math.cos(f)/p])}const o=Math.PI*n/e,a=new Vr(new Ut(1,1),new Kn({metalness:1,roughness:.08,envMapIntensity:2.8}),s.length),l=new tn,u=new Ae;s.forEach(([h,f,p],m)=>{l.position.setFromSphericalCoords(n,Math.PI/2-h,f),l.lookAt(l.position.clone().multiplyScalar(2)),l.rotateX((Math.random()-.5)*.13),l.rotateY((Math.random()-.5)*.13),l.scale.set(p*n*.93,o*.93,1),l.updateMatrix(),a.setMatrixAt(m,l.matrix),a.setColorAt(m,u.set(t[Math.floor(Math.random()*t.length)]))}),r.add(a);const c=fr(n*.16,n*.14,mi(),0,n*1.03,0,24);return i.add(c),{root:i,spin:r}}function Ir(n,e,t,i,r="#8a8a94"){const s=new Ve(new ti(.006,.006,t-i,6),new Kn({color:r,metalness:.7,roughness:.4}));return s.position.set(n,(t+i)/2,e),s}class Mh extends Ve{constructor(e,t){super(new mh(e,72),new Dt({side:Hn,uniforms:{uCover:{value:null},uHasCover:{value:0},uSpin:{value:0},uAccent:{value:new Ae(t)}},vertexShader:"varying vec2 vP; void main() { vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
          uniform sampler2D uCover; uniform float uHasCover; uniform float uSpin; uniform vec3 uAccent;
          varying vec2 vP;
          void main() {
            float r = length(vP), a = atan(vP.y, vP.x);
            float c = cos(uSpin), s = sin(uSpin);
            vec2 q = mat2(c, -s, s, c) * vP;
            float groove = 0.5 + 0.5 * sin(r * 210.0);
            float gap = smoothstep(0.012, 0.0, abs(r - 0.62)) + smoothstep(0.012, 0.0, abs(r - 0.81));
            float sheen = pow(abs(cos(a - 0.9)), 26.0) + 0.6 * pow(abs(cos(a + 0.55)), 40.0);
            float wobble = 0.85 + 0.15 * sin(atan(q.y, q.x) * 3.0);
            vec3 col = vec3(0.012) + sheen * wobble * vec3(0.34) * (0.55 + 0.45 * groove) * (1.0 - gap * 0.6) + gap * 0.02;
            vec3 plain = mix(uAccent, uAccent * 0.45, step(0.0, q.x * q.y));
            vec3 label = uHasCover > 0.5 ? texture2D(uCover, q / 0.4 * 0.5 + 0.5).rgb : plain;
            col = mix(col, label, smoothstep(0.405, 0.395, r));
            col = mix(col, vec3(0.7), smoothstep(0.035, 0.028, r));
            gl_FragColor = vec4(col, 1.0);
          }`})),this.speed=0,this.userData.pick={type:"disc"}}setCover(e){this.material.uniforms.uCover.value=e,this.material.uniforms.uHasCover.value=e?1:0}update(e){this.speed+=((e.energy>.5?3.49:0)-this.speed)*Math.min(1,e.dt*2.2),this.material.uniforms.uSpin.value-=this.speed*e.dt}}function Im(n,e,t){if(n.measureText(e).width<=t)return e;const i=[...e];for(;i.length&&n.measureText(i.join("")+"…").width>t;)i.pop();return i.join("").trimEnd()+"…"}const tf=2,Ks=5,fs=tf*Ks,ml=.13;class wh extends Ve{constructor(e,t,i){var s;super(new Ut(e,t),new Kr({color:new Ae().setScalar(i.brightness)})),this.look=i,this.canvas=document.createElement("canvas"),this.info={tracks:[],index:-1},this.page=0,this.canvas.width=1536,this.canvas.height=Math.round(1536*t/e);const r=new ph(this.canvas);r.colorSpace=mn,r.anisotropy=8,this.material.map=r,this.userData.pick={type:"board"},this.draw(),(s=document.fonts)==null||s.ready.then(()=>this.draw())}get pages(){return Math.max(1,Math.ceil(this.info.tracks.length/fs))}setTracks(e){e.index!==this.info.index&&e.index>=0&&(this.page=Math.floor(e.index/fs)),this.info=e,this.page=Math.min(this.page,this.pages-1),this.draw()}trackAt(e){const t=this.page*fs+e;return t<this.info.tracks.length?t:null}pick(e){if(e.y<ml)return this.page=(this.page+1)%this.pages,this.draw(),null;const t=Math.min(tf-1,Math.floor(e.x*tf)),i=Math.min(Ks-1,Math.floor((1-e.y)/(1-ml)*Ks));return this.trackAt(t*Ks+i)}draw(){const e=this.canvas.getContext("2d"),{width:t,height:i}=this.canvas,{paper:r,ink:s,soft:o,accent:a}=this.look;e.fillStyle=r,e.fillRect(0,0,t,i);const l=t/tf,u=i*(1-ml)/Ks;e.textBaseline="middle";for(let c=0;c<fs;c++){const h=this.trackAt(c),f=Math.floor(c/Ks)*l,p=c%Ks*u;if(e.fillStyle=o,e.fillRect(f+10,p+u-1.5,l-20,1.5),h===null)continue;const m=this.info.tracks[h];h===this.info.index&&(e.fillStyle=a,e.fillRect(f+6,p+3,l-12,u-8)),e.fillStyle=h===this.info.index?r:a,e.font=`700 ${u*.42}px Figtree, sans-serif`,e.fillText(Eg(h),f+20,p+u*.5),e.fillStyle=h===this.info.index?r:s,e.font=`600 ${u*.34}px Figtree, sans-serif`,e.fillText(Im(e,m.name,l-u-44),f+24+u,p+u*.34),e.font=`500 ${u*.26}px Figtree, sans-serif`,e.fillText(Im(e,m.artist,l-u-44),f+24+u,p+u*.7)}this.pages>1&&(e.fillStyle=s,e.font=`600 ${i*ml*.6}px Figtree, sans-serif`,e.textAlign="center",e.fillText(`Página ${this.page+1} de ${this.pages}  ▸`,t/2,i*(1-ml/2)),e.textAlign="left"),this.material.map.needsUpdate=!0}}class Eh extends vt{constructor(e,t,i,r="z"){super(),this.axis=r,this.press=new Float32Array(fs);for(let s=0;s<fs;s++){const o=De(t[0],t[1],t[2],i,((s+.5)/fs-.5)*e,0,0,.006);Zr(o,{type:"key",index:s}),this.add(o)}}hit(e){this.press[e]=1}update(e){this.children.forEach((t,i)=>{this.press[i]=Math.max(0,this.press[i]-e*4.5),t.position[this.axis]=-Math.sin(this.press[i]*Math.PI)*.014})}}function Ix(n){n.traverse(e=>{var r;const t=e;t.isReflector&&t.dispose(),t.isInstancedMesh&&t.dispose(),e.isSprite||(r=t.geometry)==null||r.dispose(),(Array.isArray(t.material)?t.material:t.material?[t.material]:[]).forEach(s=>{Object.values(s).forEach(o=>{o instanceof hn&&!o.userData.shared&&o.dispose()}),s.dispose()})})}class Th extends Ve{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const i=this,r=t.color!==void 0?new Ae(t.color):new Ae(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||Th.ReflectorShader,u=t.multisample!==void 0?t.multisample:4,c=new Ar,h=new F,f=new F,p=new F,m=new ut,x=new F(0,0,-1),_=new St,d=new F,v=new F,S=new St,w=new ut,E=new Cn(s,o,{samples:u,type:Rn}),y=new Dt({name:l.name!==void 0?l.name:"unspecified",uniforms:La.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=E.texture,y.uniforms.color.value=r,y.uniforms.textureMatrix.value=w,this.material=y,this.onBeforeRender=function(g,M,R){const T=this.getReflectionCamera(R);if(f.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(R.matrixWorld),m.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),d.subVectors(f,p),d.dot(h)>0===!0&&this.forceUpdate===!1)return;d.reflect(h).negate(),d.add(f),m.extractRotation(R.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(p),v.subVectors(f,x),v.reflect(h).negate(),v.add(f),T.position.copy(d),T.up.set(0,1,0),T.up.applyMatrix4(m),T.up.reflect(h),T.lookAt(v),T.far=R.far,T.updateMatrixWorld(),T.projectionMatrix.copy(R.projectionMatrix),T.projectionMatrix.elements[8]*=-1,T.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(T.projectionMatrix),w.multiply(T.matrixWorldInverse),w.multiply(i.matrixWorld),c.setFromNormalAndCoplanarPoint(h,f),c.applyMatrix4(T.matrixWorldInverse),_.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const N=T.projectionMatrix;T.isOrthographicCamera?(S.x=(Math.sign(_.x)+N.elements[8])/N.elements[0],S.y=(Math.sign(_.y)+N.elements[9])/N.elements[5],S.z=-R.far,S.w=1):(S.x=(Math.sign(_.x)+N.elements[8])/N.elements[0],S.y=(Math.sign(_.y)+N.elements[9])/N.elements[5],S.z=-1,S.w=(1+N.elements[10])/N.elements[14]),_.multiplyScalar(2/_.dot(S)),N.elements[2]=_.x,N.elements[6]=_.y,T.isOrthographicCamera?(N.elements[10]=_.z-a,N.elements[14]=_.w-1):(N.elements[10]=_.z+1-a,N.elements[14]=_.w),i.visible=!1;const D=g.getRenderTarget(),I=g.xr.enabled,P=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(E),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(M,T),g.xr.enabled=I,g.shadowMap.autoUpdate=P,g.setRenderTarget(D);const B=R.viewport;B!==void 0&&g.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),i.material.dispose()},this.getReflectionCamera=function(g){let M=this._reflectionCameras.get(g);return M===void 0&&(M=g.clone(),this._reflectionCameras.set(g,M)),M}}}Th.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Ah(n,e){const t=Array.from({length:5},(r,s)=>new Ae(n.lights[s%n.lights.length])),i=new Th(new Ut(...n.size),{textureWidth:768,textureHeight:384,multisample:0,clipBias:.002,shader:{name:"DanceFloor",uniforms:{tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 vRefl; varying vec3 vWorld;
        void main() {
          vRefl = textureMatrix * vec4(position, 1.0);
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float uTime; uniform float uTile; uniform float uLit; uniform float uGain;
        uniform float uReflect; uniform float uBlur; uniform float uWobble;
        uniform vec3 uStoneA; uniform vec3 uStoneB; uniform vec3 uFog; uniform vec3 uLights[5];
        uniform vec4 uRipples[6];
        varying vec4 vRefl; varying vec3 vWorld;
        ${TM}
        vec3 lightColor(float h) {
          int i = int(floor(h * 4.999));
          if (i == 0) return uLights[0]; if (i == 1) return uLights[1]; if (i == 2) return uLights[2];
          if (i == 3) return uLights[3]; return uLights[4];
        }
        void main() {
          vec2 p = vWorld.xz / uTile;
          vec2 id = floor(p), f = fract(p);
          vec2 aa = fwidth(p);
          vec2 e = min(f, 1.0 - f);
          float body = smoothstep(0.012, 0.012 + aa.x * 1.5, e.x) * smoothstep(0.012, 0.012 + aa.y * 1.5, e.y);
          body = mix(body, 0.92, clamp(max(aa.x, aa.y) * 1.6, 0.0, 1.0));
          float h = fleckHash(id + 3.0), h2 = fleckHash(id.yx + 57.0);
          vec3 view = normalize(cameraPosition - vWorld);
          float fres = mix(0.32, 1.0, pow(1.0 - max(view.y, 0.0), 3.0));

          vec2 uv = vRefl.xy / vRefl.w + (vec2(h, h2) - 0.5) * uWobble;
          vec3 refl = vec3(0.0);
          float total = 0.0;
          for (int i = -3; i <= 3; i++) {
            float k = float(i);
            float w = exp(-k * k * 0.18);
            refl += texture2D(tDiffuse, uv + vec2(0.35 * sin(k * 2.4), k) * uBlur).rgb * w;
            total += w;
          }
          refl = min(refl / total, vec3(6.0));

          float checker = mod(id.x + id.y, 2.0);
          vec3 stone = mix(uStoneA, uStoneB, checker);

          /* cada ladrilho respira no próprio ritmo; na música, mais deles acendem */
          float breath = 0.5 + 0.5 * sin(uTime * (0.35 + h * 0.6) + h2 * 40.0);
          float threshold = 1.0 - uLit * mix(0.55, 1.0, uEnergy);
          float on = smoothstep(threshold - 0.12, threshold + 0.12, h * 0.6 + breath * 0.4);
          float glowT = on * mix(0.4, 0.8 + 0.5 * uPulse, uEnergy);
          vec3 emit = lightColor(h2) * glowT;

          vec2 center = (id + 0.5) * uTile;
          for (int i = 0; i < 6; i++) {
            float age = uTime - uRipples[i].z;
            float r = distance(center, uRipples[i].xy);
            float front = (r - age * 3.6) * 1.5;
            float wave = exp(-front * front) * exp(-age * 0.9) * step(0.0, age);
            emit += lightColor(fract(h2 + uRipples[i].w)) * wave * 2.6;
          }
          float inner = 1.0 - 0.45 * dot(f - 0.5, f - 0.5) * 2.0;
          vec3 col = stone * 0.16 + refl * uReflect * fres * (0.55 + stone) + emit * uGain * inner;
          col += flecks(vWorld) * 0.7;
          col *= mix(0.25, 1.0, body);
          float far = smoothstep(7.5, 13.0, length(vWorld.xz - vec2(0.0, 1.0)));
          gl_FragColor = vec4(mix(col, uFog, far), 1.0);
        }`}});return Object.assign(i.material.uniforms,e,{uTile:{value:n.tile},uLit:{value:n.lit},uGain:{value:n.gain},uReflect:{value:n.reflect},uBlur:{value:n.blur},uWobble:{value:n.wobble},uStoneA:{value:new Ae(n.stone[0])},uStoneB:{value:new Ae(n.stone[1])},uFog:{value:new Ae(n.fog)},uLights:{value:t}}),i.rotation.x=-Math.PI/2,i.userData.pick={type:"floor"},i}const JL=.42,oi=1.06;function Ux(n,e){const t=new Lu;return t.moveTo(-n,e),t.lineTo(-n,oi),t.absarc(0,oi,n,Math.PI,0,!0),t.lineTo(n,e),t.closePath(),t}function Fx(n,e,t,i,r){const s=new tM;s.add(new Cm(new F(-n,e,0),new F(-n,oi,0)));const o=[];for(let l=0;l<=24;l++){const u=Math.PI-l/24*Math.PI;o.push(new F(Math.cos(u)*n,oi+Math.sin(u)*n,0))}s.add(new Ra(o)),s.add(new Cm(new F(n,oi,0),new F(n,e,0)));const a=new Dt({uniforms:{uTime:r.u.uTime,uEnergy:r.u.uEnergy,uPulse:r.u.uPulse,uC:{value:i.map(l=>new Ae(l))}},vertexShader:`
      varying vec3 vP; varying vec2 vUv2; varying float vRim;
      void main() {
        vP = position; vUv2 = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vRim = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz)));
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime; uniform float uEnergy; uniform float uPulse; uniform vec3 uC[3];
      varying vec3 vP; varying vec2 vUv2; varying float vRim;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      void main() {
        float t = vP.y * 0.75 - uTime * 0.09;
        float k = fract(t) * 3.0;
        vec3 col = k < 1.0 ? mix(uC[0], uC[1], smoothstep(0.2, 0.8, k)) : (k < 2.0 ? mix(uC[1], uC[2], smoothstep(0.2, 0.8, k - 1.0)) : mix(uC[2], uC[0], smoothstep(0.2, 0.8, k - 2.0)));
        float bubbles = 0.0;
        for (int i = 0; i < 2; i++) {
          float fi = float(i);
          vec2 cell = vec2(vUv2.y * 5.0 + fi * 0.5, vP.y * 26.0 - uTime * (1.6 + fi) * mix(0.4, 1.0, uEnergy));
          vec2 id = floor(cell);
          float h = hash(id + fi * 9.0 + step(0.0, vP.x) * 5.0);
          float d = length(fract(cell) - 0.5 - (vec2(h, fract(h * 7.0)) - 0.5) * 0.4);
          bubbles += step(0.5, h) * smoothstep(0.24, 0.12, d) * (0.35 + 0.65 * smoothstep(0.05, 0.2, d));
        }
        vec3 c = col * mix(0.4, 0.95, vRim) * mix(0.55, 0.8 + 0.2 * uPulse, uEnergy) + bubbles * vec3(1.0, 0.9, 0.75) * 0.4;
        gl_FragColor = vec4(c, 1.0);
      }`});return new Ve(new To(s,120,t,14,!1),a)}function jL(n,e,t){return new Dt({uniforms:{uTime:n.u.uTime,uEnergy:n.u.uEnergy,uPulse:n.u.uPulse,uA:{value:new Ae(e)},uB:{value:new Ae(t)}},vertexShader:"varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uEnergy; uniform float uPulse; uniform vec3 uA; uniform vec3 uB; varying vec2 vP;
      void main() {
        vec2 p = vP - vec2(0.0, 0.36);
        float r = length(p * vec2(1.0, 0.8));
        vec3 cloth = mix(uA, uB, smoothstep(0.02, 0.3, r)) * mix(0.55, 0.95 + 0.6 * uPulse, uEnergy);
        cloth *= 0.82 + 0.18 * sin(vP.x * 900.0) * sin(vP.y * 900.0);
        vec2 q = vec2(p.x + p.y * 0.62, p.x - p.y * 0.62) / 0.085;
        vec2 d = abs(fract(q + 0.5) - 0.5);
        float bar = min(d.x, d.y);
        float metalMask = smoothstep(0.085, 0.07, bar);
        vec3 chrome = mix(vec3(0.95, 0.93, 0.88), vec3(0.16, 0.15, 0.17), smoothstep(0.0, 0.08, bar));
        gl_FragColor = vec4(mix(cloth, chrome, metalMask), 1.0);
      }`})}function QL(n){const e=new vt,t=Zn("#ffffff",n.u,.3,ZL("#1d0803","#5a2312","#8a4422"));t.map.repeat.set(1.4,1.4);const i=mi(),r=Zn("#160706",n.u,.4),s=Zn("#a3121c",n.u,.25),o=new Ve(new gu(Ux(JL,.07),{depth:.42,bevelSize:.03,bevelThickness:.035,bevelSegments:5,curveSegments:40}),t);o.position.z=-.26,e.add(o);const a=new Ve(new gu(Ux(.31,.12),{depth:.03,bevelEnabled:!1,curveSegments:40}),r);a.position.z=.19,e.add(a);const l=Fx(.37,.13,.047,["#ff9a3c","#ff3f6e","#7be06a"],n);l.position.z=.215;const u=Fx(.285,.72,.016,["#ffd27a","#ff9a3c","#ffd27a"],n);u.position.z=.225,e.add(l,u);for(const y of[-1,1])for(const g of[.16,.6,.64,.68,1.03]){const M=Xi(.056,.011,g===.64?s:i,y*.37,g,.215);M.rotation.x=Math.PI/2,e.add(M)}e.add(De(.13,.075,.07,i,0,oi+.385,.225,.02),De(.07,.04,.03,s,0,oi+.385,.265,.012));const c=new Ve(new mh(.262,48),new Dt({uniforms:{uEnergy:n.u.uEnergy,uPulse:n.u.uPulse},vertexShader:"varying vec2 vP; void main() { vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uEnergy; uniform float uPulse; varying vec2 vP;
        void main() {
          float rays = 0.75 + 0.25 * sin(atan(vP.y + 0.3, vP.x) * 26.0);
          vec3 c = mix(vec3(1.0, 0.62, 0.2), vec3(0.62, 0.08, 0.05), smoothstep(0.1, 1.15, length(vP + vec2(0.0, 0.3)))) * rays;
          gl_FragColor = vec4(c * mix(0.5, 1.0 + 0.3 * uPulse, uEnergy), 1.0);
        }`}));c.position.set(0,oi,.222);const h=new Mh(.158,"#c9241f");h.position.set(0,oi+.062,.236),e.add(c,Xi(.265,.011,i,0,oi,.225),h);const f=De(.012,.19,.012,i,.19,oi-.02,.252,.005);f.geometry.translate(0,-.09,0),f.position.y=oi+.1,e.add(f,Xi(.018,.009,i,.19,oi+.1,.252));const p=new wh(.5,.19,{paper:"#ffe9b8",ink:"#3a1408",soft:"#d9b06a",accent:"#b3161b",brightness:1.05});p.position.set(0,.8,.2655),p.rotation.x=-.14;const m=De(.54,.225,.03,mi("#cfd3da",.4),0,.8,.248,.012);m.rotation.x=p.rotation.x,e.add(m,p);const x=new Eh(.5,[.04,.026,.03],mi("#fff3da",.2));x.position.set(0,.652,.25),e.add(x);const _=new Lu;_.moveTo(-.24,.6),_.lineTo(-.24,.36),_.absarc(0,.36,.24,Math.PI,0,!1),_.lineTo(.24,.6),_.closePath();const d=new Ve(new gg(_,40),jL(n,"#ffb25a","#c9184a"));d.position.z=.224,e.add(d);const v=new Ve(new To(new Ra(_.getPoints(40).map(y=>new F(y.x,y.y,0)),!0,"catmullrom",.05),160,.012,10,!0),i);v.position.z=.228,e.add(v);const S=bn("#ff3b2a",1.6),w=new Ve(new Wr(.042,24,16),S);w.position.set(0,.36,.235),w.scale.z=.5,e.add(w,Xi(.055,.012,i,0,.36,.236),Xi(.082,.006,i,0,.36,.232)),e.add(De(.98,.1,.56,t,0,.07,-.03,.03),De(.9,.05,.5,r,0,.02,-.03),De(.99,.014,.57,i,0,.125,-.03,.006)),e.traverse(y=>{y.userData.pick||Zr(y,{type:"juke"})});const E=S.color.clone();return{root:e,setTrack(y,g){p.setTracks(y),h.setCover(g)},pickBoard:y=>p.pick(y),pressKey(y){return x.hit(y),p.trackAt(y)},update(y){h.update(y),x.update(y.dt),f.rotation.z+=((y.energy>.5?-.5:.05)-f.rotation.z)*Math.min(1,y.dt*4),S.color.copy(E).multiplyScalar(.6+y.energy*(.5+y.pulse))}}}const pt=(n,e,t)=>new F(n,e,t),Fn=(n,e,t=1,i=.85)=>AM(new Kn({color:n,roughness:i}),e,t);function bh(n){const e=new vt,t=n.front-n.back,i=(n.front+n.back)/2,r=(s,o,a,l,u,c)=>{const h=new Ve(new Ut(s,o),a);h.position.copy(l),h.rotation.set(u,c,0),e.add(h)};return r(n.width,n.height,n.wall,pt(0,n.height/2,n.back),0,0),r(t,n.height,n.side,pt(-n.width/2,n.height/2,i),0,Math.PI/2),r(t,n.height,n.side,pt(n.width/2,n.height/2,i),0,-Math.PI/2),r(n.width,t,n.ceiling,pt(0,n.height,i),Math.PI/2,0),e}class RM{constructor(e=9,t=.55){this.stiffness=e,this.damping=t,this.angle=0,this.velocity=0}push(e){this.velocity+=e}update(e,t=0){return this.velocity+=(-this.stiffness*this.angle-this.damping*this.velocity+t)*e,this.angle+=this.velocity*e,this.angle}}const CM=(n,e)=>Math.sin(n.time*.7+e*2.1)*.12+n.energy*n.pulse*.1;function Rh(n,e,t,i){const r=pt(Math.sin(n.rotation.y),0,Math.cos(n.rotation.y)),s=pt(-r.z,0,r.x),o=n.position.clone().addScaledVector(r,e).addScaledVector(s,e*.14).setY(t),a=n.position.clone().addScaledVector(s,e*.35).setY(i);return{position:o,target:a}}const rr=4.5;function eD(n){return new Ve(new Ut(15,1.75),new Dt({uniforms:{uTime:n.u.uTime,uEnergy:n.u.uEnergy},vertexShader:"varying vec2 vP; void main() { vP = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime; uniform float uEnergy; varying vec2 vP;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9, 78.2))) * 43758.5); }
        void main() {
          vec2 p = vec2(vP.x * 10.0, vP.y);
          float id = floor(p.x); float x = fract(p.x) - 0.5;
          float w = 0.36;
          float top = 0.62 + sqrt(max(0.0, w * w - x * x)) * 0.75;
          float inside = smoothstep(w, w - 0.012, abs(x)) * smoothstep(top, top - 0.012, vP.y) * smoothstep(0.02, 0.03, vP.y);
          vec3 warm = mix(vec3(1.0, 0.5, 0.16), vec3(0.72, 0.1, 0.28), smoothstep(0.25, 0.95, vP.y));
          vec3 c = warm * (0.16 + 0.55 * exp(-pow(length(vec2(x * 1.6, vP.y - 0.35)) * 1.9, 2.0)));
          /* garrafas: silhuetas em contraluz, com um ponto de brilho */
          for (int s = 0; s < 2; s++) {
            float base = 0.16 + float(s) * 0.3;
            float bx = (x + w) * 17.0; float bid = floor(bx); float h = hash(vec2(bid + id * 13.0, float(s)));
            float bw = abs(fract(bx) - 0.5); float y = vP.y - base;
            float neck = step(y, 0.1 + h * 0.07) * step(bw, 0.34) + step(y, 0.17 + h * 0.07) * step(bw, 0.11);
            float bottle = clamp(neck, 0.0, 1.0) * step(0.0, y);
            vec3 tint = h < 0.35 ? vec3(0.5, 0.2, 0.02) : (h < 0.7 ? vec3(0.04, 0.26, 0.2) : vec3(0.42, 0.04, 0.16));
            c = mix(c, tint * (0.5 + 1.6 * exp(-bw * 9.0)), bottle * 0.9);
            c = mix(c, vec3(1.0, 0.62, 0.3), step(abs(vP.y - base + 0.012), 0.011) * 0.8);
          }
          float frame = smoothstep(0.03, 0.0, abs(length(vec2(x, max(0.0, vP.y - 0.62) / 0.75)) - w - 0.012)) * step(0.62, vP.y);
          frame = max(frame, smoothstep(0.02, 0.0, abs(abs(x) - w - 0.012)) * step(vP.y, 0.62));
          vec3 wall = vec3(0.02, 0.008, 0.022) + frame * vec3(1.0, 0.45, 0.14) * 0.9;
          gl_FragColor = vec4(mix(wall, c, inside) * mix(0.7, 1.05, uEnergy), 1.0);
        }`}))}function tD(n){const{u:e}=n,t=new vt;e.uBall.value.set(-.35,3.12,-2.6),e.uFleckRows.value=26,e.uFleckDensity.value=.5,e.uFleckGain.value=1.5,["#ffc46b","#ff5d8f","#6aa8ff"].forEach((y,g)=>e.uFleckColors.value[g].set(y));const i=xh(n.renderer,"#1d0f26",[{color:"#ff9a4a",intensity:5,position:[-3,1.5,4],size:[2.4,1.6]},{color:"#c13cff",intensity:4.5,position:[4,2,2],size:[1.6,2.4]},{color:"#ffd9a0",intensity:7,position:[.5,5,1.5],size:[1.8,.8]},{color:"#3f6bff",intensity:3.5,position:[-4.5,2.5,-2],size:[2,2]},{color:"#ff3f6e",intensity:3,position:[2,-2.5,3],size:[4,1]}]),r=Fn("#2a1532",e,1);t.add(bh({width:17,height:rr,back:-7.5,front:6.5,wall:r,side:Fn("#241230",e,1),ceiling:Fn("#130a18",e,.8)})),t.add(Ah({size:[17,14],tile:.82,stone:["#2b1c30","#1a1022"],lights:["#ff7a2e","#e0218a","#3b5bff","#ffb52e","#17a7a0"],lit:.62,gain:.42,reflect:.85,blur:.0065,wobble:.012,fog:"#07040a"},e));const s=Fn("#0b060f",e,.5);for(let y=0;y<9;y++)t.add(De(17,.12,.07,s,0,rr-.06,-7+y*1.5));for(let y=0;y<9;y++)t.add(De(.07,.12,14,s,-7.2+y*1.8,rr-.06,-.5));const o=eD(n);o.position.set(0,.98,-7.3),t.add(o);const a=Fn("#1a0b20",e,.6,.3),l=bn("#b14dff",2.2);t.add(De(13.5,.95,.6,a,0,.475,-6.3,.03),De(13.4,.022,.02,l,0,.84,-5.99,.004),De(13.4,.022,.02,l,0,.12,-5.99,.004)),t.add(De(17,.24,1.9,a,0,2.16,-6.55,.03),De(17,.03,.02,bn("#ff4fa8",2.2),0,2.09,-5.59,.004));const u=mi("#d9b6e8",.25);t.add(De(17,.035,.035,u,0,2.86,-5.68,.012));const c=new Vr(new ti(.011,.011,.6,8),u,60),h=new ut;for(let y=0;y<60;y++)c.setMatrixAt(y,h.makeTranslation(-8.4+y*.285,2.56,-5.68));t.add(c);const f=Na(.43,24,["#fff1cf","#ffd98a","#ffc36b","#ffd0dc","#d8e4ff"]);f.root.position.copy(e.uBall.value),f.root.traverse(y=>Zr(y,{type:"ball"})),t.add(f.root,Ir(e.uBall.value.x,e.uBall.value.z,rr,e.uBall.value.y+.44));const p=ro("#ffb15c",2.4,.22);p.position.copy(e.uBall.value),t.add(p);const m=[[2.1,3.62,-4.6,.17],[3.3,3.35,-5,.13],[4.5,3.7,-4.3,.18],[-3.4,3.72,-4.8,.16],[-5,3.5,-4.2,.2]].map(([y,g,M,R])=>{const T=Na(R,13,["#ffb35c","#ff8a4a","#ffd98a"]);return T.root.position.set(y,g,M),t.add(T.root,Ir(y,M,rr,g+R)),T}),x=[["#ff2f92",-3.6,-4.2],["#ffb04a",-1.4,-5],["#7a4dff",1.2,-5],["#ff5a3c",3.8,-4.2]].map(([y,g,M],R)=>{const T=Mg(y,4.6,.75,.34,e);return T.position.set(g,rr-.1,M),t.add(T,De(.16,.14,.16,s,g,rr-.12,M),De(.1,.02,.1,bn(y,3),g,rr-.2,M)),{beam:T,i:R}}),_=mi("#e9b765",.2),d=[[-4.7,1.62,-2.9],[-3.72,1.95,-3.9],[-2.95,1.45,-2.3],[-1.95,1.85,-3.7],[-1.12,1.5,-2.9],[-.1,1.72,-4.2],[.85,1.55,-3.5]].map(([y,g,M],R)=>{const T=new vt;T.position.set(y,rr,M);const C=new vt;C.position.y=g-rr;const N=.66,D=.86;C.add(De(N+.07,.03,.03,_,0,D/2+.017,0,.006),De(N+.07,.03,.03,_,0,-D/2-.017,0,.006),De(.03,D,.03,_,-N/2-.017,0,0,.006),De(.03,D,.03,_,N/2+.017,0,0,.006));const I=new zf(n.photos,N,D,R,.95),P=new zf(n.photos,N,D,R+7,.95);I.position.z=.004,P.position.z=-.004,P.rotation.y=Math.PI,C.add(I,P),T.add(C,Ir(-.2,0,0,C.position.y+D/2,"#c9a566"),Ir(.2,0,0,C.position.y+D/2,"#c9a566")),t.add(T);const B=new RM(5,.5),U=k=>B.push(k);return I.userData.pick.swing=P.userData.pick.swing=U,{pivot:T,card:C,front:I,back:P,swing:B,turn:0,target:0,next:9+R*3.1,spin:0,base:.16*-y*.35}}),v=QL(n);v.root.position.set(2.8,0,-.95),v.root.rotation.y=-.4,v.root.scale.setScalar(1.12),t.add(v.root);const S=new fM("#ff9a4a",5,5,1.8);S.position.set(3.9,2.7,.5),t.add(S,new gh("#6a3f8a","#2a0f1e",1.5));const w=yh("#ffcf94",160,[11,4,8]);t.add(w.points);let E=14;return{root:t,environment:i,background:new Ae("#07040a"),juke:v,closeUp:1,bloom:.5,poses:{sala:{position:pt(.1,1.62,5.6),target:pt(-.05,1.86,-3)},fotos:{position:pt(-1.9,1.62,1.35),target:pt(-1.95,1.72,-3.2)},musicas:Rh(v.root,3.55,1.25,1.04)},tapBall(){d.forEach((y,g)=>y.swing.push((g%2?1:-1)*.25))},drag(y,g){if(y.type!=="photo")return!1;const M=d.find(R=>R.front.userData.pick===y||R.back.userData.pick===y);return M?(M.spin+=g*.02,!0):!1},update(y){f.spin.rotation.y=e.uBallRot.value,m.forEach((g,M)=>g.spin.rotation.y=e.uBallRot.value*(1.3+M*.2)),x.forEach(({beam:g,i:M})=>g.rotation.set(.35+.2*Math.sin(y.time*.31+M),0,.42*Math.sin(y.time*.43+M*1.7))),d.forEach((g,M)=>{g.next-=y.dt,g.next<0&&(g.next=13+M%3*4,(Math.round(g.target/Math.PI)%2===0?g.back:g.front).show(E++),g.target+=Math.PI),g.target+=g.spin*y.dt*6,g.spin*=Math.exp(-y.dt*3.2),Math.abs(g.spin)<.05&&(g.target+=(Math.round(g.target/Math.PI)*Math.PI-g.target)*Math.min(1,y.dt*2)),g.turn+=(g.target-g.turn)*Math.min(1,y.dt*1.9),g.card.rotation.y=g.base+g.turn+.1*Math.sin(y.time*.4+M*1.3),g.pivot.rotation.z=g.swing.update(y.dt,CM(y,M))*.35}),v.update(y),S.intensity=3+y.energy*(3+3*y.pulse),w.update(y.dt)}}}function nD(n,e,t){return new Ve(new Ut(n,e),new Dt({uniforms:{uTime:t.u.uTime,uEnergy:t.u.uEnergy,uPulse:t.u.uPulse},vertexShader:"varying vec2 vP; void main() { vP = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime; uniform float uEnergy; uniform float uPulse; varying vec2 vP;
        void main() {
          vec2 p = vP * vec2(2.4, 1.0);
          float t = uTime * mix(0.12, 0.4, uEnergy);
          vec3 c = vec3(0.004, 0.006, 0.01);
          for (int i = 0; i < 9; i++) {
            float k = float(i);
            float y = 0.5 + 0.3 * sin(p.x * (1.3 + k * 0.13) + t + k * 0.35) * cos(p.x * 0.7 - t * 0.6 + k * 0.11) + (k - 4.0) * 0.018;
            float d = abs(vP.y - y);
            float w = 0.0022 / (d + 0.0025);
            c += w * mix(vec3(0.35, 0.62, 0.72), vec3(0.9, 0.96, 1.0), k / 8.0) * (0.35 + 0.65 * smoothstep(0.0, 1.0, sin(p.x * 1.4 - t * 3.0 + k) * 0.5 + 0.5));
          }
          gl_FragColor = vec4(c * mix(0.3, 0.75 + 0.35 * uPulse, uEnergy), 1.0);
        }`}))}function iD(n){const e=new vt,t=mi("#e8ebf0",.12),i=Zn("#0b0c10",n.u,.28),r=Zn("#ffffff",n.u,.55,Sh(256,256,d=>{d.fillStyle="#17191f",d.fillRect(0,0,256,256);for(let v=0;v<2600;v++)d.fillStyle=Math.random()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.3)",d.beginPath(),d.arc(Math.random()*256,Math.random()*256,1+Math.random()*2.6,0,7),d.fill()})),s=1.12;e.add(Hf([[-.3,.1],[.26,.1],[.26,.66],[.3,.7],[.3,.76],[-.02,.98],[-.06,1.4],[-.3,1.4]],s,i));for(const d of[-1,1])e.add(Hf([[-.31,.08],[.275,.08],[.275,.66],[.32,.7],[.32,.77],[-.005,1],[-.045,1.42],[-.31,1.42]],.022,t,.004).translateX(d*(s+.018)/2));const o=nD(1.02,.44,n);o.position.set(0,.4,.274),e.add(o,De(1.08,.012,.02,t,0,.63,.272),De(1.08,.012,.02,t,0,.17,.272),De(.012,.46,.02,t,.2,.4,.275));const a=bn("#cfe9ff",1.3);e.add(Xi(.036,.01,t,.2,.44,.288));const l=fr(.03,.012,a,.2,.44,.288);l.rotation.x=Math.PI/2,e.add(l);const u=new vt;u.position.set(0,.878,.148),u.rotation.x=-.968;const c=new wh(1,.27,{paper:"#f4f1e6",ink:"#15161c",soft:"#c9c4b2",accent:"#2a5f7c",brightness:1});c.position.set(0,.02,.014),u.add(De(1.05,.32,.016,mi("#cfd3da",.4),0,.018,0,.006),c),e.add(u);const h=new Eh(1,[.078,.03,.03],mi("#f7f8fa",.22));h.position.set(0,.73,.312),e.add(h);const f=new vt;f.position.set(0,1.19,-.035),f.rotation.x=-.095;const p=new Ve(new Ut(1.06,.36),r);p.position.z=.014;const m=new Mh(.145,"#2a5f7c");m.position.set(.3,.005,.032);const x=bn("#ffffff",1.4);f.add(p,m,Xi(.158,.009,t,.3,.005,.03),Xi(.171,.0035,x,.3,.005,.028));const _=Array.from({length:22},(d,v)=>{const S=new Ve(new Ut(.014,.2),bn("#dff1ff",1.1));return S.position.set(-.46+v*.025,0,.024),S});f.add(..._,De(.6,.008,.012,t,-.2,.13,.02,.003),De(.6,.008,.012,t,-.2,-.13,.02,.003)),e.add(f);for(const d of[-.46,.46])for(const v of[-.2,.16])e.add(fr(.028,.1,t,d,.05,v,20,.02));return e.traverse(d=>{d.userData.pick||Zr(d,{type:"juke"})}),{root:e,setTrack(d,v){c.setTracks(d),m.setCover(v)},pickBoard:d=>c.pick(d),pressKey(d){return h.hit(d),c.trackAt(d)},update(d){m.update(d),h.update(d.dt),_.forEach((v,S)=>{const w=.5+.5*Math.sin(d.time*(2.1+S%5*.7)+S*1.7),E=.05+d.energy*(.2+w*.5+d.pulse*.3*Math.abs(Math.cos(S)));v.scale.y+=(E-v.scale.y)*Math.min(1,d.dt*14)})}}}const Bd=4.8,Ox=1.72;function rD(n){const e={value:0};return n.material.onBeforeCompile=t=>{t.uniforms.uReveal=e,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uReveal;`).replace("#include <map_fragment>",`#include <map_fragment>
        float luma = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
        diffuseColor.rgb = mix(vec3(luma) * 0.42, diffuseColor.rgb, uReveal);`)},n.material.customProgramCacheKey=()=>"reveal",e}function sD(n){const{u:e}=n,t=new vt;e.uBall.value.set(-1.2,2.6,-2.5),e.uFleckRows.value=44,e.uFleckDensity.value=.78,e.uFleckGain.value=1.55,["#ffffff","#dfe9f5","#a9c4dc"].forEach((_,d)=>e.uFleckColors.value[d].set(_));const i=xh(n.renderer,"#14171c",[{color:"#ffffff",intensity:9,position:[2.5,4,3],size:[1.2,1.2]},{color:"#ffffff",intensity:5,position:[-4,1,2.5],size:[.5,3.5]},{color:"#9fc3e6",intensity:3.5,position:[4,.5,-1],size:[.6,4]},{color:"#ffffff",intensity:3,position:[0,.5,5],size:[5,.35]},{color:"#ffc26b",intensity:5,position:[3.5,-.5,3.5],size:[.8,.5]}]),r=Fn("#2c2e34",e,1.15);t.add(bh({width:15,height:Bd,back:-6.6,front:6.5,wall:r,side:r,ceiling:r})),t.add(Ah({size:[15,13.2],tile:1.5,stone:["#1a1b20","#15161a"],lights:["#ffffff","#bcd6ee"],lit:0,gain:.3,reflect:1,blur:.0032,wobble:.004,fog:"#050608"},e));const s=e.uBall.value,o=Na(.52,32,["#ffffff","#f2f6fb","#dfe8f2"]);o.root.position.copy(s),o.root.traverse(_=>Zr(_,{type:"ball"}));const a=ro("#dbe9f7",2.7,.14);a.position.copy(s),t.add(o.root,a,Ir(s.x,s.z,Bd,s.y+.54));for(const[_,d]of[[2.6,-.2],[-5.2,-.6]]){const v=pt(_,Bd-.15,d),S=Mg("#e8f2ff",v.distanceTo(s),.42,.3,e);S.position.copy(v),S.quaternion.setFromUnitVectors(pt(0,-1,0),s.clone().sub(v).normalize()),t.add(S)}const l=new vt;l.position.copy(s),l.position.y-=.3,l.rotation.set(.3,0,-.1),t.add(l);const u=Math.min(n.photos.count,21),c=new Kn({color:"#c9d4df",metalness:1,roughness:.12}),h=Array.from({length:u},(_,d)=>{const v=new vt,S=new zf(n.photos,.36,.47,d,1.05),w=rD(S),E=new Ve(new Ut(.36,.47),c);return E.rotation.y=Math.PI,E.position.z=-.003,E.userData.pick=S.userData.pick,v.add(S,E),l.add(v),{card:v,reveal:w,angle:d/u*Math.PI*2}});let f=.3,p=0;const m=iD(n);m.root.position.set(2.6,0,-.9),m.root.rotation.y=-.38,m.root.scale.setScalar(1.12),t.add(m.root),t.add(new gh("#a9b6c6","#15161a",.9));const x=yh("#ffffff",130,[10,4.4,8]);return t.add(x.points),{root:t,environment:i,background:new Ae("#050608"),juke:m,closeUp:1.2,bloom:.42,poses:{sala:{position:pt(.1,1.55,5.5),target:pt(0,1.78,-3)},fotos:{position:pt(-1.2,1.95,1.75),target:pt(-1.2,2.25,-2.5)},musicas:Rh(m.root,3.6,1.55,.92)},drag(_,d){return _.type!=="photo"?!1:(p=vo.clamp(p+d*.012,-3,3),!0)},tapBall(){p+=1.6},update(_){o.spin.rotation.y=e.uBallRot.value;const d=.05+.07*_.energy;p+=(d-p)*Math.min(1,_.dt*1.1),f+=p*_.dt,h.forEach(({card:v,reveal:S,angle:w},E)=>{const y=w+f;v.position.set(Math.sin(y)*Ox,.035*Math.sin(_.time*.9+E*1.4),Math.cos(y)*Ox),v.rotation.y=y;const g=vo.smoothstep(Math.cos(y),.45,.92);S.value=g,v.scale.setScalar(1+g*.22)}),m.update(_),x.update(_.dt)}}}function PM(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const h=n[c];let f=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const h=[];for(let f=0;f<n.length;++f){const p=n[f].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+c);c+=n[f].attributes.position.count}l.setIndex(h)}for(const c in s){const h=kx(s[c]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,h)}for(const c in o){const h=o[c][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<h;++f){const p=[];for(let x=0;x<o[c].length;++x)p.push(o[c][x][f]);const m=kx(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function kx(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=c.isInterleavedBufferAttribute?ui:c.gpuType;if(r===-1&&(r=h),r!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new Zi(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const h=l/t;for(let f=0,p=c.count;f<p;f++)for(let m=0;m<t;m++){const x=c.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}const oD=new Float64Array(1);new Int32Array(oD.buffer);class aD extends Ve{constructor(e,t,i){super(new Ut(e,t),new Kr({color:new Ae().setScalar(1.3)})),this.color=i,this.canvas=document.createElement("canvas"),this.seed=1,this.title="",this.drawnAt=-1,this.canvas.width=384,this.canvas.height=Math.round(384*t/e),this.material.map=new ph(this.canvas),this.material.map.colorSpace=mn}setTitle(e){this.title=e,this.seed=[...e].reduce((t,i)=>(t*31+i.charCodeAt(0))%9973,7),this.drawnAt=-1}update(e){if(Math.abs(e-this.drawnAt)<.06&&this.drawnAt>=0)return;this.drawnAt=e;const t=this.canvas.getContext("2d"),{width:i,height:r}=this.canvas;t.fillStyle="#04060c",t.fillRect(0,0,i,r),t.fillStyle="#ffffff",t.font=`600 ${r*.2}px Figtree, sans-serif`,t.textBaseline="top",t.fillText(Im(t,this.title,i-24),12,10);const s=r*.66,o=e*46;for(let a=0;a<i;a+=4){const l=Math.floor((a+o)/4),u=Math.abs(Math.sin(l*.37+this.seed)*Math.sin(l*.083+this.seed*2))*(l%16<3?1:.55);t.fillStyle=l%16<3?"#ffffff":this.color,t.fillRect(a,s-u*r*.27,3,u*r*.54+2)}t.fillStyle="#ff3b5c",t.fillRect(i/2,r*.36,2,r*.6),this.material.map.needsUpdate=!0}}function lD(n){const e=new vt,t=Zn("#0b0b12",n.u,.3),i=Zn("#191922",n.u,.4),r=mi("#b9bccb",.22),s=.98;e.add(De(2,.05,.74,t,0,s-.03,0,.012),De(1.9,.9,.5,t,0,.49,-.06,.02));const o=new Ve(new Ut(1.86,.78),new Dt({uniforms:{uTime:n.u.uTime,uEnergy:n.u.uEnergy,uPulse:n.u.uPulse},vertexShader:"varying vec2 vP; void main() { vP = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime; uniform float uEnergy; uniform float uPulse; varying vec2 vP;
        void main() {
          float n = 13.0, row = floor(vP.y * n), f = fract(vP.y * n);
          float line = smoothstep(0.32, 0.4, f) * smoothstep(0.68, 0.6, f);
          float reach = 0.25 + 0.3 * sin(uTime * (1.7 + row * 0.23) + row * 2.1) + 0.45 * uPulse;
          float on = smoothstep(0.03, -0.03, abs(vP.x - 0.5) * 2.0 - mix(1.0, 0.45 + reach, uEnergy));
          vec3 c = mix(vec3(1.0, 0.1, 0.62), vec3(0.08, 0.75, 1.0), vP.x);
          gl_FragColor = vec4(c * line * mix(0.05, mix(0.4, 1.25, uEnergy), on), 1.0);
        }`}));o.position.set(0,.47,.194),e.add(o);const a=[],l=[],u=[],c=[],h=(y,g)=>{const M=new vt;M.position.set(y,s,.02),M.add(De(.5,.06,.62,i,0,.03,0,.012));const R=new Mh(.168,g);R.rotation.x=-Math.PI/2,R.position.set(0,.092,.06);const T=bn(g,2),C=Xi(.196,.0045,T,0,.068,.06);C.rotation.x=Math.PI/2,M.add(fr(.185,.03,r,0,.074,.06,64),R,C);const N=new aD(.3,.125,g);N.position.set(0,.115,-.215),N.rotation.x=-.75;const D=De(.33,.15,.03,t,0,.1,-.23,.008);D.rotation.x=-.75,M.add(D,N),[["#33ff8a",.25],["#ffa031",.19]].forEach(([I,P])=>{const B=bn(I,1.6),U=fr(.02,.014,B,-.215,.066,P,24);M.add(U),c.push(B)}),M.add(De(.014,.012,.2,r,.222,.064,.14,.004),De(.034,.02,.02,r,.222,.072,.12,.004)),e.add(M),a.push(N),l.push(R),u.push(T)};h(-.68,"#ff2f9e"),h(.68,"#22c8ff");const f=new vt;f.position.set(0,s,.02),f.add(De(.76,.07,.62,i,0,.035,0,.012));const p=Zn("#26262f",n.u,.35),m=new Vr(new ti(.012,.015,.024,18),p,20),x=new ut;for(let y=0;y<20;y++)m.setMatrixAt(y,x.makeTranslation(y%4<2?-.33+y%4*.05:.28+(y%4-2)*.05,.08,-.25+Math.floor(y/4)*.075));f.add(m);const _=new wh(.5,.26,{paper:"#0a0c18",ink:"#f3f4ff",soft:"#2a2e4a",accent:"#ff5bb4",brightness:1.25});_.rotation.x=-1.15,_.position.set(0,.135,-.13);const d=De(.54,.3,.02,t,0,.123,-.137,.008);d.rotation.x=-1.15,f.add(d,_);const v=new Eh(.62,[.046,.016,.046],bn("#8f7bff",.85),"y");v.position.set(0,.078,.09),f.add(v);const S=Array.from({length:4},(y,g)=>{const M=-.18+g*.12;f.add(De(.006,.004,.13,t,M,.072,.21,.001));const R=De(.034,.02,.018,r,M,.082,.21,.004);return f.add(R),R}),w=Array.from({length:2},(y,g)=>{const M=new Ve(new Ut(.012,.16),bn(g?"#22c8ff":"#ff2f9e",1.8));return M.geometry.translate(0,.08,0),M.rotation.x=-Math.PI/2,M.position.set(g?.27:-.27,.073,.28),f.add(M),M});e.add(f),e.traverse(y=>{y.userData.pick||Zr(y,{type:"juke"})});const E=u.map(y=>y.color.clone());return{root:e,setTrack(y,g){var T;_.setTracks(y),l.forEach(C=>C.setCover(g));const M=y.tracks.length,R=Math.max(0,y.index);a[0].setTitle(((T=y.tracks[R])==null?void 0:T.name)??"Escolha uma música"),a[1].setTitle(M>1?`A seguir: ${y.tracks[(R+1)%M].name}`:"")},pickBoard:y=>_.pick(y),pressKey(y){return v.hit(y),_.trackAt(y)},update(y){l[0].update(y),l[1].update({...y,energy:0}),a[0].update(y.time*y.energy),a[1].update(.5),v.update(y.dt),u[0].color.copy(E[0]).multiplyScalar(.4+y.energy*(.4+.7*y.pulse)),u[1].color.copy(E[1]).multiplyScalar(.4),c[0].color.set("#33ff8a").multiplyScalar(y.energy>.5?2:.5),w.forEach((g,M)=>{const R=.08+y.energy*(.35+.35*y.pulse+.25*Math.abs(Math.sin(y.time*(5.3+M))));g.scale.y+=(R-g.scale.y)*Math.min(1,y.dt*16)}),S.forEach((g,M)=>{g.position.z=.21+.045*Math.sin(y.time*.4+M*1.9)*y.energy})}}}const gl=4.4;class uD extends Ve{constructor(e,t,i,r,s){super(new Ut(t,i),new Dt({uniforms:{uA:{value:null},uB:{value:null},uFitA:{value:new F(1,1,0)},uFitB:{value:new F(1,1,0)},uMix:{value:1},uHasB:{value:0},uPulse:s.u.uPulse,uEnergy:s.u.uEnergy,uSeed:{value:r*.37},uTime:s.u.uTime},vertexShader:"varying vec2 vP; void main() { vP = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
          uniform sampler2D uA; uniform sampler2D uB; uniform vec3 uFitA; uniform vec3 uFitB;
          uniform float uMix; uniform float uHasB; uniform float uPulse; uniform float uEnergy; uniform float uSeed; uniform float uTime;
          varying vec2 vP;
          vec3 at(sampler2D t, vec3 fit, vec2 p) { return texture2D(t, (p - 0.5) * fit.xy + vec2(0.5, 0.5 + fit.z)).rgb; }
          void main() {
            float edge = uMix * 1.3 - vP.x;
            float k = smoothstep(0.0, 0.12, edge);
            vec3 c = mix(at(uA, uFitA, vP), at(uB, uFitB, vP), k) * uHasB;
            float sweep = (edge - 0.06) * 16.0;
            c += (1.0 - uMix) * exp(-sweep * sweep) * vec3(0.4, 0.9, 1.0) * 2.0;
            vec2 px = vP * vec2(150.0, 112.0);
            float visible = clamp(1.4 - length(fwidth(px)) * 1.4, 0.0, 1.0);
            vec2 q = abs(fract(px) - 0.5);
            c *= mix(1.0, smoothstep(0.52, 0.3, max(q.x, q.y)) * 1.35, visible * 0.7);
            float scan = 0.94 + 0.06 * sin(vP.y * 9.0 - uTime * 2.4 + uSeed * 9.0);
            gl_FragColor = vec4(c * scan * mix(0.6, 1.0 + 0.16 * uPulse, uEnergy), 1.0);
          }`})),this.store=e,this.w=t,this.h=i,this.mix=1,this.show(r)}show(e){if(!this.store.count)return;const t=e%this.store.count;this.userData.pick={type:"photo",index:t},this.store.whenLoaded(t,()=>{const i=this.material.uniforms,r=this.store.get(t),s=r.image,o=s.width/s.height/(this.w/this.h),a=Math.min(1,o);i.uA.value=i.uB.value??r,i.uFitA.value.copy(i.uFitB.value),i.uB.value=r,i.uFitB.value.set(Math.min(1,1/o),a,(1-a)*.18),i.uHasB.value=1,this.mix=0})}update(e){this.mix=Math.min(1,this.mix+e*1.1),this.material.uniforms.uMix.value=this.mix}}function cD(){const n=[[0,.78],[.13,.8],[.15,.9],[.115,1.06],[.15,1.26],[.19,1.36],[.15,1.42],[.05,1.45],[.045,1.52],[0,1.52]].map(([r,s])=>new te(r,s)),e=new mg(new pg(n).getPoints(36),20).scale(1,1,.62),t=new Wr(.095,18,14).scale(.92,1.2,1).translate(0,1.6,0),i=[-1,1].map(r=>new ti(.075,.05,.84,12).rotateZ(r*.05).translate(r*.095,.42,0));return PM([e,t,...i])}function fD(){const n=new dg(pt(0,0,0),pt(.13,.27,.02),pt(.03,.54,.06));return PM([new To(n,14,.036,9),new Wr(.046,12,10).scale(.85,1.3,.7).translate(.025,.58,.06)])}function hD(n){const e=new Kn({side:Hn,color:"#07050f",roughness:.55,envMapIntensity:.55}),t=Array.from({length:n},(l,u)=>({x:-6+u/(n-1)*7.6+(Math.random()-.5)*.35,z:-5+u%4*.55+Math.random()*.3,size:.92+Math.random()*.14,turn:Math.PI+(Math.random()-.5)*1.1,phase:Math.random()*6.28,up:[Math.random()<.4,Math.random()<.3]})),i=new Vr(cD(),e,n),r=new Vr(fD(),e,n*2);i.frustumCulled=r.frustumCulled=!1;const s=new tn,o=new tn;s.add(o);const a=new vt;return a.add(i,r),a.traverse(l=>l.raycast=()=>{}),{group:a,update(l,u){t.forEach((c,h)=>{const f=Math.abs(Math.sin(l*Math.PI+h%2*.35))*.06*u,p=Math.sin(l*Math.PI*.5+c.phase);s.position.set(c.x,f,c.z),s.rotation.set(0,c.turn+p*.18*u,p*.045*(.3+u)),s.scale.setScalar(c.size),s.updateMatrix(),s.matrixWorld.copy(s.matrix),i.setMatrixAt(h,s.matrix);for(const m of[0,1]){const x=m?1:-1,_=c.up[m]?u:0,d=Math.sin(l*Math.PI+c.phase+m*2);o.position.set(x*.175,1.36,0),o.rotation.set(vo.lerp(.35*d*u,0,_),0,-x*vo.lerp(2.85,.12+.16*d,_)),o.scale.set(x,1,1),o.updateMatrix(),o.matrixWorld.multiplyMatrices(s.matrixWorld,o.matrix),r.setMatrixAt(h*2+m,o.matrixWorld)}}),i.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0}}}function dD(n){const{u:e}=n,t=new vt;e.uBall.value.set(1.55,3.2,-2.9),e.uFleckRows.value=24,e.uFleckDensity.value=.34,e.uFleckGain.value=1.1,["#ff6fc4","#5fd8ff","#ffffff"].forEach((T,C)=>e.uFleckColors.value[C].set(T));const i=xh(n.renderer,"#120c26",[{color:"#ff1f9a",intensity:7,position:[-4.5,1.5,1.5],size:[1.6,3.4]},{color:"#12b9ff",intensity:7,position:[4.5,1.5,1.5],size:[1.6,3.4]},{color:"#ff4fb4",intensity:5,position:[-1,5,0],size:[.25,5]},{color:"#4fd4ff",intensity:5,position:[1,5,0],size:[.25,5]},{color:"#8a5cff",intensity:3,position:[0,1,5],size:[5,.6]}]);t.add(bh({width:16,height:gl,back:-7,front:6.5,wall:Fn("#140c26",e,1),side:Fn("#120a22",e,1),ceiling:Fn("#07050f",e,.7)})),t.add(Ah({size:[16,13.5],tile:1.25,stone:["#15101f","#100c19"],lights:["#ff1f9a","#12b9ff","#7a3dff"],lit:.12,gain:.3,reflect:1.15,blur:.0095,wobble:.006,fog:"#05030e"},e));const r=9,s=bn("#ff2a9d",2.3),o=bn("#22c4ff",2.3),a=[s,o].map((T,C)=>{const N=new Vr(new ti(.02,.02,9.5,8),T,r),D=new tn;for(let I=0;I<r;I++)D.position.set((I-(r-1)/2)*1.45,gl-.42-C*.05,-2.2),D.rotation.set(Math.PI/2,0,C?.72:-.72),D.updateMatrix(),N.setMatrixAt(I,D.matrix);return t.add(N),{material:T,base:T.color.clone()}}),l=[],u=1.3,c=.98;for(let T=0;T<2;T++)for(let C=0;C<6;C++){const N=new uD(n.photos,u,c,T*6+C,n),D=-4.9+C*(u+.06);N.position.set(D,3.12-T*(c+.06),-5.9+Math.abs(C-2.5)*.09),N.rotation.y=(2.5-C)*.05,t.add(N),l.push(N)}t.add(De(8.6,2.3,.12,Fn("#08060f",e,.4),-1.5,2.6,-6.08,.03));const h=[["#ff1f8f",-6.2,1.5,-3.6,6,.34],["#ff3fb0",-2.6,.3,-4.8,4.2,.14],["#0fa8ff",6.2,1.5,-3.8,6,.32],["#5a4dff",2.4,.4,-4.8,4.2,.16]].map(([T,C,N,D,I,P],B)=>{const U=ro(T,I,P);return U.position.set(C,N,D),U.scale.set(I*1.3,I*.8,1),t.add(U),{sprite:U,x:C,a:P,i:B}}),f=Na(.34,20,["#ffffff","#ffd6ee","#d3f1ff"]);f.root.position.copy(e.uBall.value),f.root.traverse(T=>Zr(T,{type:"ball"})),t.add(f.root,Ir(e.uBall.value.x,e.uBall.value.z,gl,e.uBall.value.y+.35));const p=[[-4.7,3.5,-3.3],[4.6,3.3,-3.3]].map(([T,C,N])=>{const D=Na(.19,14,["#ffffff","#e6f7ff"]);return D.root.position.set(T,C,N),t.add(D.root,Ir(T,N,gl,C+.2)),D}),m=new Kr({color:new Ae("#39ff4a").multiplyScalar(1.5),transparent:!0,opacity:.5,blending:bs,depthWrite:!1}),x=new ti(.006,.006,11,5).translate(0,-5.5,0),_=p.flatMap((T,C)=>[0,1].map(N=>{const D=new Ve(x,m);return D.position.copy(T.root.position),D.raycast=()=>{},t.add(D),{laser:D,i:N,side:C?-1:1}})),d=p.map(T=>{const C=ro("#7dffa0",.9,.5);return C.position.copy(T.root.position),t.add(C),C}),v=["#ff2a9d","#8a4dff","#22c4ff"].map((T,C)=>{const N=Mg(T,5,.7,.42,e);return N.position.set(-3+C*3,gl-.3,-5.2),t.add(N),N}),S=hD(24);t.add(S.group);const w=lD(n);w.root.position.set(2.95,.16,-2),w.root.rotation.y=-.3,t.add(w.root);const E=De(2.7,.16,1.5,Fn("#0b0815",e,.6,.3),2.95,.08,-2.05,.02);E.rotation.y=-.3,t.add(E,new gh("#7a4dff","#1a0a2a",1.3));const y=mi("#4a4658",.4);for(const T of[-5.95,2.95])t.add(De(.12,3.6,.12,y,T,1.8,-5.95,.02));const g=yh("#d7b8ff",150,[11,4,8]);t.add(g.points);let M=0,R=12;return{root:t,environment:i,background:new Ae("#05030e"),juke:w,closeUp:1.05,bloom:.55,poses:{sala:{position:pt(0,1.7,5.7),target:pt(-.1,1.86,-3)},fotos:{position:pt(-1.5,2.3,.75),target:pt(-1.5,2.5,-5.9)},musicas:Rh(w.root,3.7,2.35,.75)},tapBall(){l.forEach((T,C)=>setTimeout(()=>T.show(R++),C*70))},update(T){f.spin.rotation.y=e.uBallRot.value,p.forEach((N,D)=>N.spin.rotation.y=e.uBallRot.value*(D?-1.6:1.6)),a.forEach(({material:N,base:D},I)=>{const P=.75+.25*Math.sin(T.beat*Math.PI+I*Math.PI);N.color.copy(D).multiplyScalar(.3+T.energy*(.45+.35*P))}),l.forEach(N=>N.update(T.dt));const C=T.energy>.5?6:12;T.beat-M>C&&(M=T.beat,l[R*5%l.length].show(R++)),h.forEach(({sprite:N,x:D,a:I,i:P})=>{N.position.x=D+Math.sin(T.time*.13+P*2)*.6,N.material.opacity=I*(.55+T.energy*(.4+.2*T.pulse))}),m.opacity=.34*T.energy,d.forEach(N=>N.material.opacity=.15+.4*T.energy),_.forEach(({laser:N,i:D,side:I})=>N.rotation.set(.5*Math.sin(T.time*.37+D*2.2),0,I*(.35+D*.45+.35*Math.sin(T.time*.51+D)))),v.forEach((N,D)=>N.rotation.set(-.5+.25*Math.sin(T.time*.5+D),0,.5*Math.sin(T.time*.6+D*2.1))),S.group.visible=T.view==="sala",S.update(T.beat,T.energy),w.update(T),g.update(T.dt)}}}function Bx(n,e,t,i){n.beginPath();for(let r=0;r<8;r++){const s=r/8*Math.PI*2,o=r%2?i*.14:r%4?i*.55:i;n.lineTo(e+Math.cos(s)*o,t+Math.sin(s)*o)}n.closePath(),n.fill()}function pD(n){const e=new vt,t=Zn("#0a7c92",n.u,.3),i=mi("#eef0f3",.1),r=Zn("#15100c",n.u,.5),s=.98;e.add(Hf([[-.32,.08],[.22,.08],[.22,.6],[.31,.66],[.31,.85],[-.32,.85]],s,t));const o=[[-.32,.84],[.3,.84],[.27,1],[.16,1.24],[0,1.42],[-.12,1.47],[-.32,1.47]];for(const P of[-1,1]){e.add(Hf(o,.03,t,.006).translateX(P*(s/2-.015)));const B=new Ra(o.slice(1,6).map(([U,k])=>new F(P*(s/2-.012),k,U)));e.add(new Ve(new To(B,40,.02,10),i))}e.add(De(s,.06,.24,t,0,1.46,-.21,.02),De(s-.02,.02,.03,i,0,1.445,-.085,.008));const a=new Ve(new Ut(s-.06,.6),new Dt({uniforms:{uEnergy:n.u.uEnergy,uPulse:n.u.uPulse},vertexShader:"varying vec2 vP; void main() { vP = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uEnergy; uniform float uPulse; varying vec2 vP;
        void main() {
          vec2 q = fract(vP * vec2(74.0, 48.0)) - 0.5;
          float hole = smoothstep(0.34, 0.24, length(q));
          float light = exp(-pow(length((vP - vec2(0.5, 0.75)) * vec2(1.1, 1.0)) * 1.7, 2.0));
          vec3 c = mix(vec3(0.95, 0.66, 0.3), vec3(0.22, 0.12, 0.04), hole) * (0.12 + light * mix(0.45, 0.7 + 0.2 * uPulse, uEnergy));
          gl_FragColor = vec4(c, 1.0);
        }`}));a.position.set(0,1.14,-.29),e.add(a);const l=De(s-.12,.016,.03,bn("#ffe0a6",1.2),0,1.42,-.12,.006);e.add(l);const u=52,c=new Vr(new ti(.115,.115,.0035,40),new Kn({roughness:.35,metalness:.25}),u),h=new Vr(new ti(.048,.048,.0042,24),new Kn({roughness:.6}),u),f=new tn,p=new Ae,m=["#0c0c0f","#141418","#2a0d0d","#0c0c0f","#1a1a20"],x=["#e8443a","#f2b84b","#2fa39b","#f3e4c4","#d96c9a","#4b78c9"],_=P=>P<u/2?-.42+P*.0108:.15+(P-u/2)*.0108;for(let P=0;P<u;P++)c.setColorAt(P,p.set(m[P%m.length])),h.setColorAt(P,p.set(x[P*7%x.length]));const d=new vt;d.position.set(0,1.03,-.1),d.add(c,h);const v=fr(.012,.9,i);v.rotation.z=Math.PI/2,d.add(v),e.add(d);let S=0,w=0;const E=new Mh(.118,"#e8443a");E.position.set(0,1.06,.005),e.add(E,Xi(.126,.007,i,0,1.06,0),De(.05,.12,.05,i,0,.9,-.02,.01),De(.86,.02,.24,r,0,.865,-.1,.006));const y=new wh(.86,.235,{paper:"#fbf3df",ink:"#22302f",soft:"#d5c7a4",accent:"#c2281f",brightness:1});y.position.set(0,.925,.188),y.rotation.x=-.98,e.add(y);const g=new Eh(.84,[.07,.028,.03],Zn("#d0211c",n.u,.2));g.position.set(0,.822,.325),e.add(g,De(s-.01,.014,.02,i,0,.792,.32,.005));const M=new Ut(s-.05,1,1,24),R=new Ra(o.slice(1,6).map(([P,B])=>new F(0,B,P))),T=M.attributes.position;for(let P=0;P<T.count;P++){const B=R.getPoint(.5+T.getY(P));T.setXYZ(P,T.getX(P),B.y,B.z)}M.computeVertexNormals();const C=new Ve(M,new Kn({color:"#dff6f4",metalness:.9,roughness:.04,transparent:!0,opacity:.045,depthWrite:!1,side:Hn}));C.raycast=()=>{},e.add(C);const N=new Ve(new Ut(.84,.125),new Kr({color:new Ae().setScalar(1.05),map:Sh(1024,152,P=>{const B=P.createRadialGradient(512,76,20,512,76,560);B.addColorStop(0,"#fff0c4"),B.addColorStop(1,"#e3b765"),P.fillStyle=B,P.fillRect(0,0,1024,152),P.fillStyle="#a3231b",P.textAlign="center",P.textBaseline="middle",P.font='700 64px "Bodoni Moda", Georgia, serif',[..."FOGUETE"].forEach((U,k)=>P.fillText(U,512+(k-3)*86,80)),P.fillStyle="#5b3a1c",Bx(P,132,76,58),Bx(P,892,76,58)})}));N.position.set(0,.735,.324),e.add(N,De(.88,.16,.012,i,0,.735,.314,.005));const D=new Ve(new Ut(.86,.47),new Dt({uniforms:{uTime:n.u.uTime,uEnergy:n.u.uEnergy,uPulse:n.u.uPulse},vertexShader:"varying vec2 vP; void main() { vP = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime; uniform float uEnergy; uniform float uPulse; varying vec2 vP;
        void main() {
          vec2 g = vP * vec2(64.0, 46.0);
          vec2 q = abs(fract(g) - 0.5);
          float hole = smoothstep(0.42, 0.34, q.x) * smoothstep(0.34, 0.26, q.y);
          vec3 gold = vec3(0.62, 0.42, 0.2) * (0.35 + 0.65 * vP.y);
          float arc = (vP.y - 0.9 + 0.05 * sin(vP.x * 5.0)) * 6.0;
          float band = exp(-arc * arc);
          vec3 rainbow = 0.5 + 0.5 * cos(6.283 * (vP.x * 1.3 - uTime * 0.06 + vec3(0.0, 0.33, 0.67)));
          vec3 inside = vec3(0.05, 0.025, 0.01) + vec3(1.0, 0.42, 0.12) * uEnergy * (0.12 + 0.5 * uPulse) * exp(-pow(length((vP - vec2(0.5, 0.42)) * vec2(1.4, 1.0)) * 2.4, 2.0));
          gl_FragColor = vec4(mix(gold + rainbow * band * 0.45, inside, hole), 1.0);
        }`}));D.position.set(0,.35,.236),e.add(D,De(.9,.016,.02,i,0,.59,.236,.006),De(.9,.03,.03,i,0,.105,.236,.008));for(const P of[-.44,.44])e.add(De(.02,.5,.024,i,P,.35,.236,.006));const I=[[-.36,.52,.02],[-.12,.47,.045],[.02,.53,.02],[.3,.41,.022],[-.27,.36,.03],[.07,.31,.022],[-.06,.24,.024],[-.31,.19,.046],[.17,.19,.045],[.33,.22,.02]].map(([P,B,U])=>{const k=Xi(U,.0065,i,P,B,.252);return e.add(k),k});for(const P of[-.42,.42])e.add(De(.1,.08,.5,r,P,.04,-.05,.01));return e.traverse(P=>{P.userData.pick||Zr(P,{type:"juke"})}),{root:e,setTrack(P,B){y.setTracks(P),E.setCover(B),S=9},pickBoard:P=>y.pick(P),pressKey(P){return g.hit(P),y.trackAt(P)},update(P){E.update(P),g.update(P.dt),S*=Math.exp(-P.dt*1.6),w+=P.dt*(.25*P.energy+S);for(let B=0;B<u;B++){const U=Math.sin(w*.9-B*.24)*(.05+Math.min(.28,S*.05));f.position.set(_(B),0,0),f.rotation.set(w,0,Math.PI/2+U),f.updateMatrix(),c.setMatrixAt(B,f.matrix),h.setMatrixAt(B,f.matrix)}c.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0,I.forEach((B,U)=>B.scale.setScalar(1+P.energy*P.pulse*.09*(U%2?1:.4)))}}}const zd=4.2,zx=(n,e,t)=>i=>{const r=n.clone().lerp(e,i);return r.y-=t*4*i*(1-i),r};function mD(){var t;const n=i=>{i.textAlign="center",i.textBaseline="middle",i.font='italic 600 210px "Bodoni Moda", Georgia, serif',i.lineJoin="round",i.shadowColor="#ff5a3c",i.shadowBlur=46,i.strokeStyle="#ff6a4a",i.lineWidth=7,i.clearRect(0,0,1024,320),i.strokeText("Discoteca",512,165),i.strokeText("Discoteca",512,165),i.shadowBlur=0,i.strokeStyle="#ffe9dc",i.lineWidth=2.6,i.strokeText("Discoteca",512,165)},e=Sh(1024,320,n);return(t=document.fonts)==null||t.load('italic 600 40px "Bodoni Moda"').then(()=>{n(e.image.getContext("2d")),e.needsUpdate=!0}),new Ve(new Ut(3.5,1.094),new Kr({map:e,transparent:!0,depthWrite:!1,blending:bs,color:new Ae().setScalar(1.7)}))}function gD(n,e){const t=new vt;t.add(new Ve(new Wr(.075,24,16),n));const i=14;for(let r=0;r<i;r++){const s=1-(r+.5)/i*2,o=Math.sqrt(1-s*s),a=pt(Math.cos(r*2.4)*o,s,Math.sin(r*2.4)*o),l=r%2?.24:.32,u=new Ve(new ti(.005,.005,l,6),n);u.position.copy(a).multiplyScalar(.07+l/2),u.quaternion.setFromUnitVectors(pt(0,1,0),a);const c=new Ve(new Wr(.021,12,8),e);c.position.copy(a).multiplyScalar(.08+l),t.add(u,c)}return t}function _D(n){const{u:e}=n,t=new vt;e.uBall.value.set(1.05,3.12,-2.7),e.uFleckRows.value=28,e.uFleckDensity.value=.42,e.uFleckGain.value=1.45,["#ffb347","#ffd58a","#ff8a3c"].forEach((I,P)=>e.uFleckColors.value[P].set(I));const i=xh(n.renderer,"#26130b",[{color:"#ffd7a0",intensity:8,position:[-2,4.5,3],size:[1.6,1.2]},{color:"#ffb060",intensity:5,position:[4,1.5,2.5],size:[1.2,2.6]},{color:"#3fb8b0",intensity:3.5,position:[-4.5,1,1],size:[2,2]},{color:"#ff5a3c",intensity:4,position:[-2,1.5,-4.5],size:[2.6,.8]},{color:"#fff2dc",intensity:4,position:[0,.3,5],size:[4,.4]}]),r=Fn("#5a2316",e,1);t.add(bh({width:15.5,height:zd,back:-5.6,front:6.5,wall:r,side:Fn("#4a1c12",e,1),ceiling:Fn("#25100a",e,.9)})),t.add(Ah({size:[15.5,12.1],tile:.62,stone:["#d9c7a4","#0d0908"],lights:["#ffb347","#ff7a3c","#3fb8b0"],lit:.04,gain:.3,reflect:.62,blur:.004,wobble:.005,fog:"#0c0503"},e));const s=mi("#f0ece4",.12),o=Zn("#0b6675",e,.35);t.add(De(15.5,1.05,.12,o,0,.52,-5.52,.01),De(15.5,.05,.16,s,0,1.07,-5.5,.012),De(15.5,.025,.14,s,0,.97,-5.49,.008),De(15.5,.12,.15,Fn("#0b0706",e,.4),0,.06,-5.5));const a=new Vr(new ti(.018,.018,.8,8),s,40),l=new ut;for(let I=0;I<40;I++)a.setMatrixAt(I,l.makeTranslation(-7.6+I*.39,.54,-5.455));t.add(a);const u=Zn("#8f1c17",e,.28),c=Zn("#e6d3ae",e,.35),h=(I,P,B)=>{const U=new vt;for(let k=0;k<6;k++)U.add(De(.25,.62,.16,k%2?c:u,-.65+k*.26,.76,-.2,.07));U.add(De(1.6,.16,.56,u,0,.43,.06,.07),De(1.56,.34,.5,o,0,.18,.04,.02),De(1.62,.03,.18,s,0,1.08,-.2,.012)),U.position.set(I,0,P),U.rotation.y=B,t.add(U)};h(-5.6,-3.6,.75),h(-3.7,-4.85,.12);const f=new vt;f.add(fr(.42,.035,c,0,.74,0,48),fr(.435,.028,s,0,.735,0,48),fr(.03,.72,s,0,.36,0),fr(.24,.03,s,0,.015,0,40,.18)),f.position.set(-4.15,0,-3.45),t.add(f);const p=mD();p.position.set(3.5,2.42,-5.5),t.add(p);const m=ro("#ff4a2a",5,.24);m.position.set(3.5,2.42,-5.3),m.scale.set(6,2.8,1),t.add(m);const x=bn("#ffcf86",2.6),_=[[-3.9,3.35,-3.6],[-1.5,3.5,-4.4],[5.4,3.45,-3.2]].map(([I,P,B])=>{const U=gD(s,x);U.position.set(I,P,B);const k=ro("#ffb866",1.7,.26);return k.position.set(I,P,B),t.add(U,k,Ir(I,B,zd,P)),U}),d=Na(.36,22,["#ffe2ae","#ffcf86","#ffefd2","#e8b06a"]);d.root.position.copy(e.uBall.value),d.root.traverse(I=>Zr(I,{type:"ball"}));const v=ro("#ffb050",2.1,.25);v.position.copy(e.uBall.value),t.add(d.root,v,Ir(e.uBall.value.x,e.uBall.value.z,zd,e.uBall.value.y+.37));const S=new Kn({color:"#f7f0e2",roughness:.75,emissive:"#5a4c3a",emissiveIntensity:.5}),w=new Kn({color:"#c98f4e",roughness:.7}),E=new Kn({color:"#120a08",roughness:.6}),y=[],g=[],M=new Wr(.03,14,10);[{at:zx(pt(-5.3,2.85,-2.9),pt(1.5,2.72,-3.6),.4),photos:7,from:0},{at:zx(pt(-4.5,2,-1.7),pt(.6,1.9,-2.4),.22),photos:5,from:7}].forEach(I=>{const P=Array.from({length:30},(B,U)=>I.at(U/29));t.add(new Ve(new To(new Ra(P),60,.006,5),E));for(let B=0;B<=I.photos;B++){const U=new Ve(M,x);U.position.copy(I.at((B+.5)/(I.photos+1))),U.position.y-=.045,t.add(U),g.push(U)}for(let B=0;B<I.photos;B++){const U=new vt;U.position.copy(I.at((B+1)/(I.photos+1)));const k=new vt;k.rotation.set(0,.12,(B%2?1:-1)*.035);const G=new zf(n.photos,.52,.52,I.from+B,.95);G.position.set(0,-.36,.008);const X=De(.6,.74,.006,S,0,-.41,0,.003);X.userData.pick=G.userData.pick,k.add(X,G,De(.026,.09,.026,w,0,-.03,.006,.005)),U.add(k),t.add(U);const ee=new RM(11,.7);G.userData.pick.swing=se=>ee.push(se*1.6),y.push({hinge:U,photo:G,swing:ee,next:10+y.length*2.7,flip:0})}});const T=pD(n);T.root.position.set(2.65,0,-.95),T.root.rotation.y=-.38,T.root.scale.setScalar(1.12),t.add(T.root);const C=new fM("#ff4a2a",10,5,1.8);C.position.set(3.5,2.3,-4.7),t.add(C,new gh("#ffc99a","#2a0f08",1.05));const N=yh("#ffcf94",140,[10,4,8]);t.add(N.points);let D=12;return{root:t,environment:i,background:new Ae("#0c0503"),juke:T,closeUp:1.08,bloom:.42,poses:{sala:{position:pt(.05,1.6,5.5),target:pt(-.1,1.74,-3)},fotos:{position:pt(-1.9,1.85,1.7),target:pt(-1.9,1.88,-2.8)},musicas:Rh(T.root,3.5,1.5,.98)},tapBall(){y.forEach((I,P)=>setTimeout(()=>I.swing.push(1.2),P*60))},drag(I,P){var B;return I.type!=="photo"?!1:((B=y.find(U=>U.photo.userData.pick.index===I.index))==null||B.swing.push(P*.05),!0)},update(I){d.spin.rotation.y=e.uBallRot.value,_.forEach((P,B)=>P.rotation.y=I.time*.12*(B%2?-1:1)),y.forEach((P,B)=>{if(P.hinge.rotation.z=vo.clamp(P.swing.update(I.dt,CM(I,B)*1.2),-.9,.9),P.hinge.rotation.x=.05*Math.sin(I.time*.8+B),P.next-=I.dt,P.next<0&&(P.next=24+B%4*5,P.flip=1),P.flip>0){const U=P.flip;P.flip=Math.max(0,P.flip-I.dt*1.4),U>.5&&P.flip<=.5&&(P.photo.show(D++),P.photo.parent.children[0].userData.pick=P.photo.userData.pick);const k=1-P.flip;P.hinge.rotation.y=k<.5?k*Math.PI:(k-1)*Math.PI}}),x.color.set("#ffcf86").multiplyScalar(1.5+I.energy*(.9+.6*I.pulse)),g.forEach((P,B)=>P.scale.setScalar(1+.18*I.energy*Math.max(0,Math.sin(I.beat*Math.PI+B*.8)))),C.intensity=7+4*I.energy*I.pulse,T.update(I),N.update(I.dt)}}}const vD={pista:tD,espelho:sD,neon:dD,foguete:_D},xD=8,yD=116,Hx=36,Hd=.25,Hi=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));class SD{constructor(e,t,i){this.host=e,this.events=i,this.canvas=document.createElement("canvas"),this.scene=new GS,this.camera=new bi(Hx,2,.05,40),this.u=$L(),this.theme=null,this.themeOrder=0,this.view="sala",this.raycaster=new Bb,this.reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.raf=0,this.last=0,this.frame={time:0,dt:0,pulse:0,beat:0,energy:0,view:"sala"},this.targetEnergy=0,this.bpm=yD,this.taps=[],this.ballSpeed=0,this.burst=0,this.ripple=0,this.position=new F,this.target=new F,this.look={yaw:0,pitch:0,toYaw:0,toPitch:0},this.closeUp={position:new F,target:new F},this.jukeTurn={base:0,now:0,to:0},this.press=null,this.tracks=[],this.trackIndex=-1,this.cover=null,this.coverUrl="",this.dpr=Math.min(window.devicePixelRatio||1,2),this.pace={frames:0,average:16,before:0,locked:!1},this.onVisibility=()=>document.hidden?this.stop():this.start(),this.tick=o=>{var h,f;this.raf=requestAnimationFrame(this.tick);const a=o-this.last;if(this.last=o,!this.theme)return;const l=Math.min(a,60)/1e3;this.watchSpeed(a);const u=this.frame;u.dt=l,u.time+=l,u.view=this.view,u.energy=Hi(u.energy,this.targetEnergy,1.7,l),u.beat+=l*this.bpm/60,u.pulse=Math.pow(1-u.beat%1,2.4)*(this.reduced?.25:1);const c=.12+.24*u.energy;this.ballSpeed=Hi(this.ballSpeed,((f=(h=this.press)==null?void 0:h.pick)==null?void 0:f.type)==="ball"?0:c,.9,l),this.burst=Hi(this.burst,0,1.5,l),this.u.uBallRot.value+=this.ballSpeed*l,this.u.uTime.value=u.time,this.u.uPulse.value=u.pulse,this.u.uEnergy.value=Math.min(1.8,u.energy+this.burst),this.moveCamera(this.pose,l),this.jukeTurn.now=Hi(this.jukeTurn.now,this.jukeTurn.to,7,l),this.theme.juke.root.rotation.y=this.jukeTurn.base+this.jukeTurn.now,this.theme.update(u),this.bloom.strength=Hi(this.bloom.strength,this.theme.bloom*(this.view==="perto"?.3:1),3,l),this.composer.render(l)},this.onDown=o=>{if(this.press)return;this.canvas.setPointerCapture(o.pointerId);const a=this.cast(o);this.press={id:o.pointerId,x:o.clientX,y:o.clientY,lastX:o.clientX,lastY:o.clientY,pick:(a==null?void 0:a.object.userData.pick)??null,hit:a,moved:!1,grabbed:!1}},this.onMove=o=>{var p,m,x;const a=this.press;if(!a||a.id!==o.pointerId||!a.moved&&Math.hypot(o.clientX-a.x,o.clientY-a.y)<xD)return;a.moved=!0;const l=o.clientX-a.lastX,u=o.clientY-a.lastY;if(a.lastX=o.clientX,a.lastY=o.clientY,((p=a.pick)==null?void 0:p.type)==="ball"){this.ballSpeed=vo.clamp(this.ballSpeed+l*.09,-7,7);return}if(a.pick&&((x=(m=this.theme)==null?void 0:m.drag)!=null&&x.call(m,a.pick,l,u)))return;const c=a.pick&&["juke","disc","key","board"].includes(a.pick.type);if((this.view==="musicas"||this.view==="perto")&&c){this.jukeTurn.to=vo.clamp(this.jukeTurn.to+l*.008,-1.1,1.1);return}const h=this.look,f=this.view==="sala"?.42:.26;h.toYaw-=l*.0028*Math.max(0,1-Math.pow(Math.abs(h.toYaw)/f,2)*(Math.sign(h.toYaw)===-Math.sign(l)?1:0)),h.toPitch+=u*.002*Math.max(0,1-Math.pow(Math.abs(h.toPitch)/.2,2)*(Math.sign(h.toPitch)===Math.sign(u)?1:0))},this.onCancel=()=>{this.press=null},this.onUp=o=>{const a=this.press;!a||a.id!==o.pointerId||(this.press=null,a.moved||this.tap(a.pick,a.hit))};const{canvas:r}=this;this.renderer=new OL({canvas:r,antialias:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=hh,this.renderer.toneMappingExposure=1.05,e.appendChild(r),this.photos=new KL(t);const s=new Cn(4,4,{type:Rn,samples:4});this.composer=new VL(this.renderer,s),this.composer.addPass(new WL(this.scene,this.camera)),this.bloom=new Da(new te(256,128),.5,.65,.95),this.composer.addPass(this.bloom),this.composer.addPass(new YL),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.resize(),r.addEventListener("pointerdown",this.onDown),r.addEventListener("pointermove",this.onMove),r.addEventListener("pointerup",this.onUp),r.addEventListener("pointercancel",this.onCancel),document.addEventListener("visibilitychange",this.onVisibility),this.start()}async setTheme(e){const t=++this.themeOrder;this.clearTheme();const i=vD[e]({renderer:this.renderer,photos:this.photos,u:this.u});this.scene.add(i.root),this.scene.background=i.background,this.scene.environment=i.environment,this.renderer.setRenderTarget(this.composer.renderTarget1);const r=this.renderer.compileAsync(this.scene,this.camera);if(this.renderer.setRenderTarget(null),await r.catch(()=>{}),t!==this.themeOrder)return this.scene.remove(i.root),Ix(i.root),i.environment.dispose(),!1;this.theme=i,this.bloom.strength=i.bloom,this.jukeTurn={base:i.juke.root.rotation.y,now:0,to:0},i.juke.setTrack({tracks:this.tracks,index:this.trackIndex},this.cover),this.closeUp=this.poseCloseUp(i);const{pose:s}=this;return this.position.copy(s.position).add(new F(0,.25,this.reduced?0:1.1)),this.target.copy(s.target),this.pace.frames=0,this.pace.before=0,!0}clearTheme(){this.press=null,this.photos.forget(),this.theme&&(this.scene.remove(this.theme.root),Ix(this.theme.root),this.theme.environment.dispose(),this.theme=null)}get pose(){return this.view==="perto"?this.closeUp:this.theme.poses[this.view]}poseCloseUp(e){e.root.updateMatrixWorld(!0);let t=null;e.juke.root.traverse(a=>{var l;((l=a.userData.pick)==null?void 0:l.type)==="board"&&(t=a)});const i=new F,r=new F(0,0,1);t&&(t.getWorldPosition(i),r.transformDirection(t.matrixWorld));const s=new F(0,0,1).transformDirection(e.juke.root.matrixWorld),o=r.lerp(s,.35).normalize();return{position:i.clone().addScaledVector(o,e.closeUp),target:i}}revealPhotos(){this.photos.load()}setView(e){this.view=e,this.look.toYaw=this.look.toPitch=0,this.jukeTurn.to=0}setEnergy(e){this.targetEnergy=e}setTracks(e,t){var o,a;const i=t>=0&&t!==this.trackIndex;this.tracks=e,this.trackIndex=t;const r=((o=e[Math.max(0,t)])==null?void 0:o.image)??"",s=()=>{var l,u;(l=this.theme)==null||l.juke.setTrack({tracks:e,index:t},this.cover),i&&((u=this.theme)==null||u.juke.pressKey(t%fs))};if(r===this.coverUrl)return s();if(this.coverUrl=r,!r)return(a=this.cover)==null||a.dispose(),this.cover=null,s();new lM().setCrossOrigin("anonymous").load(r,l=>{var c;if(this.coverUrl!==r)return l.dispose();l.colorSpace=mn,l.userData.shared=!0;const u=this.cover;this.cover=l,(c=this.theme)==null||c.juke.setTrack({tracks:this.tracks,index:this.trackIndex},l),u==null||u.dispose()},void 0,s)}start(){this.raf||(this.last=performance.now(),this.raf=requestAnimationFrame(this.tick))}stop(){cancelAnimationFrame(this.raf),this.raf=0}moveCamera(e,t){var h;const i=this.reduced?30:2.6;for(const f of["x","y","z"])this.position[f]=Hi(this.position[f],e.position[f],i,t),this.target[f]=Hi(this.target[f],e.target[f],i,t);const r=this.look;(h=this.press)!=null&&h.moved||(r.toYaw=Hi(r.toYaw,0,.25,t),r.toPitch=Hi(r.toPitch,0,.25,t)),r.yaw=Hi(r.yaw,r.toYaw,8,t),r.pitch=Hi(r.pitch,r.toPitch,8,t);const s=this.reduced?0:1,o=r.yaw+s*.022*Math.sin(this.frame.time*.17),a=r.pitch+s*.007*Math.sin(this.frame.time*.23),l=this.target.clone().lerp(this.position,.45),u=this.position.clone().sub(l).applyAxisAngle(tn.DEFAULT_UP,o);this.camera.position.copy(l).add(u),this.camera.position.y=Math.max(.5,this.camera.position.y+a*1.6);const c=this.target.clone().sub(l).applyAxisAngle(tn.DEFAULT_UP,o).add(l);this.camera.lookAt(c)}watchSpeed(e){const t=this.pace;if(!t.locked){if(t.frames++,t.frames<=90){t.average=e;return}t.average+=(e-t.average)*.03,!(t.frames<240)&&(t.frames=90,t.before&&t.average>t.before*.9?(t.locked=!0,this.dpr+=Hd,this.resize()):t.average>21&&this.dpr-Hd>=1?(t.before=t.average,t.frames=0,this.dpr-=Hd,this.resize()):t.before=0)}}resize(){const{clientWidth:e,clientHeight:t}=this.host;!e||!t||(this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(this.dpr),this.composer.setSize(e,t),this.bloom.setSize(e*this.dpr/2,t*this.dpr/2),this.camera.aspect=e/t,this.camera.fov=Hx*Math.max(1,2.05/this.camera.aspect),this.camera.setViewOffset(e,t,0,t*.075,e,t),this.camera.updateProjectionMatrix())}cast(e){const t=this.canvas.getBoundingClientRect();return this.raycaster.setFromCamera(new te((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2),this.camera),this.theme?this.raycaster.intersectObject(this.theme.root,!0).find(r=>{var s;return r.object.visible&&!r.object.isSprite&&!r.object.isPoints&&!((s=r.object.material)!=null&&s.transparent)})??null:null}tap(e,t){var s,o,a;if(!e||!t||!this.theme)return;const{juke:i}=this.theme;switch(e.type){case"photo":(s=e.swing)==null||s.call(e,.5);{const l=this.photos.aspect(e.index);l&&this.events.onOpenPhoto(e.index,this.screenRect(t.object),l)}return;case"ball":this.ballSpeed+=2.6,this.burst=.8,(a=(o=this.theme).tapBall)==null||a.call(o);return;case"floor":this.rippleAt(t.point),this.tapTempo();return}if(this.view==="sala"||this.view==="fotos")return this.events.onView("musicas");if(e.type==="disc")return this.events.onTogglePlay();if(this.view==="musicas")return this.events.onView("perto");const r=e.type==="key"?i.pressKey(e.index):e.type==="board"&&t.uv?i.pickBoard(t.uv):null;r!==null&&this.events.onPlayTrack(r)}rippleAt(e){this.u.uRipples.value[this.ripple].set(e.x,e.z,this.frame.time,Math.random()),this.ripple=(this.ripple+1)%this.u.uRipples.value.length}tapTempo(){const e=performance.now();if(e-(this.taps[this.taps.length-1]??0)>1200&&(this.taps=[]),this.taps=[...this.taps.slice(-4),e],this.taps.length<4)return;const t=(e-this.taps[0])/(this.taps.length-1);t<300||t>1e3||(this.bpm=6e4/t,this.frame.beat=Math.round(this.frame.beat))}screenRect(e){const t=this.canvas.getBoundingClientRect(),i=e;i.geometry.computeBoundingBox();const r=i.geometry.boundingBox,s=[],o=[];for(const u of[r.min.x,r.max.x])for(const c of[r.min.y,r.max.y]){const h=new F(u,c,0).applyMatrix4(i.matrixWorld).project(this.camera);s.push(t.left+(h.x+1)/2*t.width),o.push(t.top+(1-h.y)/2*t.height)}const a=Math.min(...s),l=Math.min(...o);return new DOMRect(a,l,Math.max(...s)-a,Math.max(...o)-l)}dispose(){var e;this.stop(),this.resizeObserver.disconnect(),this.canvas.removeEventListener("pointerdown",this.onDown),this.canvas.removeEventListener("pointermove",this.onMove),this.canvas.removeEventListener("pointerup",this.onUp),this.canvas.removeEventListener("pointercancel",this.onCancel),document.removeEventListener("visibilitychange",this.onVisibility),this.themeOrder++,this.clearTheme(),this.coverUrl="",(e=this.cover)==null||e.dispose(),this.photos.dispose(),this.bloom.dispose(),this.composer.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove()}}const MD=21,wD={},LM=Array.from({length:MD},(n,e)=>({thumb:`/Discoteca/thumbs/L${e+1}.jpeg`,large:`/Discoteca/large/L${e+1}.jpeg`,caption:wD[e+1]??""}));function ED({theme:n,view:e,energy:t,unlocked:i,tracks:r,index:s,...o}){const a=Ie.useRef(null),l=Ie.useRef(null),u=Ie.useRef(o),[c,h]=Ie.useState(!1),[f,p]=Ie.useState(null);return Ie.useLayoutEffect(()=>{u.current=o}),Ie.useEffect(()=>{try{l.current=new SD(a.current,LM,{onView:m=>u.current.onView(m),onOpenPhoto:(m,x,_)=>u.current.onOpenPhoto(m,x,_),onPlayTrack:m=>u.current.onPlayTrack(m),onTogglePlay:()=>u.current.onTogglePlay()})}catch{h(!0)}return()=>{var m;(m=l.current)==null||m.dispose(),l.current=null,p(null)}},[]),Ie.useEffect(()=>{if(f===n)return;const m=window.setTimeout(()=>{var x;(x=l.current)==null||x.setTheme(n).then(_=>_&&p(n))},f===null?0:320);return()=>window.clearTimeout(m)},[n,f]),Ie.useEffect(()=>{var m;return(m=l.current)==null?void 0:m.setView(e)},[e]),Ie.useEffect(()=>{var m;return(m=l.current)==null?void 0:m.setEnergy(t)},[t]),Ie.useEffect(()=>{var m;return(m=l.current)==null?void 0:m.setTracks(r,s)},[r,s]),Ie.useEffect(()=>{var m;i&&((m=l.current)==null||m.revealPhotos())},[i]),oe.jsx("div",{ref:a,className:c||f===n?"scene scene-lit":"scene",children:c&&oe.jsx("p",{className:"scene-failed",children:"Este navegador não conseguiu abrir a sala 3D. A música continua funcionando."})})}function Er(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function DM(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var gi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},vu={duration:.5,overwrite:!1,delay:0},Tg,_n,It,Ci=1e8,Tt=1/Ci,Um=Math.PI*2,TD=Um/4,AD=0,NM=Math.sqrt,bD=Math.cos,RD=Math.sin,dn=function(e){return typeof e=="string"},qt=function(e){return typeof e=="function"},Xr=function(e){return typeof e=="number"},Ag=function(e){return typeof e>"u"},gr=function(e){return typeof e=="object"},Jn=function(e){return e!==!1},bg=function(){return typeof window<"u"},Dc=function(e){return qt(e)||dn(e)},IM=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Pn=Array.isArray,CD=/random\([^)]+\)/g,PD=/,\s*/g,Gx=/(?:-?\.?\d|\.)+/gi,UM=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,oa=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Gd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,FM=/[+-]=-?[.\d]+/,LD=/[^,'"\[\]\s]+/gi,DD=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,kt,or,Fm,Rg,vi={},Gf={},OM,kM=function(e){return(Gf=Ia(e,vi))&&ni},Cg=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},xu=function(e,t){return!t&&console.warn(e)},BM=function(e,t){return e&&(vi[e]=t)&&Gf&&(Gf[e]=t)||vi},yu=function(){return 0},ND={suppressEvents:!0,isStart:!0,kill:!1},nf={suppressEvents:!0,kill:!1},ID={suppressEvents:!0},Pg={},ws=[],Om={},zM,ai={},Vd={},Vx=30,rf=[],Lg="",Dg=function(e){var t=e[0],i,r;if(gr(t)||qt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=rf.length;r--&&!rf[r].targetTest(t););i=rf[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new lw(e[r],i)))||e.splice(r,1);return e},so=function(e){return e._gsap||Dg(Pi(e))[0]._gsap},HM=function(e,t,i){return(i=e[t])&&qt(i)?e[t]():Ag(i)&&e.getAttribute&&e.getAttribute(t)||i},jn=function(e,t){return(e=e.split(",")).forEach(t)||e},$t=function(e){return Math.round(e*1e5)/1e5||0},Ft=function(e){return Math.round(e*1e7)/1e7||0},ma=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},UD=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},Vf=function(){var e=ws.length,t=ws.slice(0),i,r;for(Om={},ws.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ng=function(e){return!!(e._initted||e._startAt||e.add)},GM=function(e,t,i,r){ws.length&&!_n&&Vf(),e.render(t,i,!!(_n&&t<0&&Ng(e))),ws.length&&!_n&&Vf()},VM=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(LD).length<2?t:dn(e)?e.trim():e},WM=function(e){return e},xi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},FD=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},Ia=function(e,t){for(var i in t)e[i]=t[i];return e},Wx=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=gr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},Wf=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Hl=function(e){var t=e.parent||kt,i=e.keyframes?FD(Pn(e.keyframes)):xi;if(Jn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},OD=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},XM=function(e,t,i,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Ch=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Ps=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},oo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},kD=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},km=function(e,t,i,r){return e._startAt&&(_n?e._startAt.revert(nf):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},BD=function n(e){return!e||e._ts&&n(e.parent)},Xx=function(e){return e._repeat?Ua(e._tTime,e=e.duration()+e._rDelay)*e:0},Ua=function(e,t){var i=Math.floor(e=Ft(e/t));return e&&i===e?i-1:i},Xf=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ph=function(e){return e._end=Ft(e._start+(e._tDur/Math.abs(e._ts||e._rts||Tt)||0))},Lh=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Ft(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ph(e),i._dirty||oo(i,e)),e},YM=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Xf(e.rawTime(),t),(!t._dur||Du(0,t.totalDuration(),i)-t._tTime>Tt)&&t.render(i,!0)),oo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Tt}},ur=function(e,t,i,r){return t.parent&&Ps(t),t._start=Ft((Xr(i)?i:i||e!==kt?Ei(e,i,t):e._time)+t._delay),t._end=Ft(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),XM(e,t,"_first","_last",e._sort?"_start":0),Bm(t)||(e._recent=t),r||YM(e,t),e._ts<0&&Lh(e,e._tTime),e},qM=function(e,t){return(vi.ScrollTrigger||Cg("scrollTrigger",t))&&vi.ScrollTrigger.create(t,e)},$M=function(e,t,i,r,s){if(Ug(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!_n&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&zM!==ci.frame)return ws.push(e),e._lazy=[s,r],1},zD=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Bm=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},HD=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&zD(e)&&!(!e._initted&&Bm(e))||(e._ts<0||e._dp._ts<0)&&!Bm(e))?0:1,a=e._rDelay,l=0,u,c,h;if(a&&e._repeat&&(l=Du(0,e._tDur,t),c=Ua(l,a),e._yoyo&&c&1&&(o=1-o),c!==Ua(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||_n||r||e._zTime===Tt||!t&&e._zTime){if(!e._initted&&$M(e,t,r,i,l))return;for(h=e._zTime,e._zTime=t||(i?Tt:0),i||(i=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,u=e._pt;u;)u.r(o,u.d),u=u._next;t<0&&km(e,t,i,!0),e._onUpdate&&!i&&hi(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&hi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Ps(e,1),!i&&!_n&&(hi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},GD=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Fa=function(e,t,i,r){var s=e._repeat,o=Ft(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Ft(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Lh(e,e._tTime=e._tDur*a),e.parent&&Ph(e),i||oo(e.parent,e),e},Yx=function(e){return e instanceof Gn?oo(e):Fa(e,e._dur)},VD={_start:0,endTime:yu,totalDuration:yu},Ei=function n(e,t,i){var r=e.labels,s=e._recent||VD,o=e.duration()>=Ci?s.endTime(!1):e._dur,a,l,u;return dn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),u=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(u?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),u&&i&&(l=l/100*(Pn(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},Gl=function(e,t,i){var r=Xr(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Jn(l.vars.inherit)&&l.parent;o.immediateRender=Jn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Qt(t[0],o,t[s+1])},Fs=function(e,t){return e||e===0?t(e):t},Du=function(e,t,i){return i<e?e:i>t?t:i},An=function(e,t){return!dn(e)||!(t=DD.exec(e))?"":t[1]},WD=function(e,t,i){return Fs(i,function(r){return Du(e,t,r)})},zm=[].slice,KM=function(e,t){return e&&gr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&gr(e[0]))&&!e.nodeType&&e!==or},XD=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return dn(r)&&!t||KM(r,1)?(s=i).push.apply(s,Pi(r)):i.push(r)})||i},Pi=function(e,t,i){return It&&!t&&It.selector?It.selector(e):dn(e)&&!i&&(Fm||!Oa())?zm.call((t||Rg).querySelectorAll(e),0):Pn(e)?XD(e,i):KM(e)?zm.call(e,0):e?[e]:[]},Hm=function(e){return e=Pi(e)[0]||xu("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Pi(t,i.querySelectorAll?i:i===e?xu("Invalid scope")||Rg.createElement("div"):e)}},ZM=function(e){return e.sort(function(){return .5-Math.random()})},JM=function(e){if(qt(e))return e;var t=gr(e)?e:{each:e},i=ao(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,u=t.axis,c=r,h=r;return dn(r)?c=h={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(c=r[0],h=r[1]),function(f,p,m){var x=(m||t).length,_=o[x],d,v,S,w,E,y,g,M,R;if(!_){if(R=t.grid==="auto"?0:(t.grid||[1,Ci])[1],!R){for(g=-Ci;g<(g=m[R++].getBoundingClientRect().left)&&R<x;);R<x&&R--}for(_=o[x]=[],d=l?Math.min(R,x)*c-.5:r%R,v=R===Ci?0:l?x*h/R-.5:r/R|0,g=0,M=Ci,y=0;y<x;y++)S=y%R-d,w=v-(y/R|0),_[y]=E=u?Math.abs(u==="y"?w:S):NM(S*S+w*w),E>g&&(g=E),E<M&&(M=E);r==="random"&&ZM(_),_.max=g-M,_.min=M,_.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(R>x?x-1:u?u==="y"?x/R:R:Math.max(R,x/R))||0)*(r==="edges"?-1:1),_.b=x<0?s-x:s,_.u=An(t.amount||t.each)||0,i=i&&x<0?rN(i):i}return x=(_[f]-_.min)/_.max||0,Ft(_.b+(i?i(x):x)*_.v)+_.u}},Gm=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Ft(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Xr(i)?0:An(i))}},jM=function(e,t){var i=Pn(e),r,s;return!i&&gr(e)&&(r=i=e.radius||Ci,e.values?(e=Pi(e.values),(s=!Xr(e[0]))&&(r*=r)):e=Gm(e.increment)),Fs(t,i?qt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),u=Ci,c=0,h=e.length,f,p;h--;)s?(f=e[h].x-a,p=e[h].y-l,f=f*f+p*p):f=Math.abs(e[h]-a),f<u&&(u=f,c=h);return c=!r||u<=r?e[c]:o,s||c===o||Xr(o)?c:c+An(o)}:Gm(e))},QM=function(e,t,i,r){return Fs(Pn(e)?!t:i===!0?!!(i=0):!r,function(){return Pn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},YD=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},qD=function(e,t){return function(i){return e(parseFloat(i))+(t||An(i))}},$D=function(e,t,i){return tw(e,t,0,1,i)},ew=function(e,t,i){return Fs(i,function(r){return e[~~t(r)]})},KD=function n(e,t,i){var r=t-e;return Pn(e)?ew(e,n(0,e.length),t):Fs(i,function(s){return(r+(s-e)%r)%r+e})},ZD=function n(e,t,i){var r=t-e,s=r*2;return Pn(e)?ew(e,n(0,e.length-1),t):Fs(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},Su=function(e){return e.replace(CD,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(PD);return QM(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},tw=function(e,t,i,r,s){var o=t-e,a=r-i;return Fs(s,function(l){return i+((l-e)/o*a||0)})},JD=function n(e,t,i,r){var s=isNaN(e+t)?0:function(p){return(1-p)*e+p*t};if(!s){var o=dn(e),a={},l,u,c,h,f;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(Pn(e)&&!Pn(t)){for(c=[],h=e.length,f=h-2,u=1;u<h;u++)c.push(n(e[u-1],e[u]));h--,s=function(m){m*=h;var x=Math.min(f,~~m);return c[x](m-x)},i=t}else r||(e=Ia(Pn(e)?[]:{},e));if(!c){for(l in t)Ig.call(a,e,l,"get",t[l]);s=function(m){return kg(m,a)||(o?e.p:e)}}}return Fs(i,s)},qx=function(e,t,i){var r=e.labels,s=Ci,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},hi=function(e,t,i){var r=e.vars,s=r[t],o=It,a=e._ctx,l,u,c;if(s)return l=r[t+"Params"],u=r.callbackScope||e,i&&ws.length&&Vf(),a&&(It=a),c=l?s.apply(u,l):s.call(u),It=o,c},Tl=function(e){return Ps(e),e.scrollTrigger&&e.scrollTrigger.kill(!!_n),e.progress()<1&&hi(e,"onInterrupt"),e},aa,nw=[],iw=function(e){if(e)if(e=!e.name&&e.default||e,bg()||e.headless){var t=e.name,i=qt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:yu,render:kg,add:Ig,kill:pN,modifier:dN,rawVars:0},o={targetTest:0,get:0,getSetter:Og,aliases:{},register:0};if(Oa(),e!==r){if(ai[t])return;xi(r,xi(Wf(e,s),o)),Ia(r.prototype,Ia(s,Wf(e,o))),ai[r.prop=t]=r,e.targetTest&&(rf.push(r),Pg[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}BM(t,r),e.register&&e.register(ni,r,Qn)}else nw.push(e)},Et=255,Al={aqua:[0,Et,Et],lime:[0,Et,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Et],navy:[0,0,128],white:[Et,Et,Et],olive:[128,128,0],yellow:[Et,Et,0],orange:[Et,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Et,0,0],pink:[Et,192,203],cyan:[0,Et,Et],transparent:[Et,Et,Et,0]},Wd=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Et+.5|0},rw=function(e,t,i){var r=e?Xr(e)?[e>>16,e>>8&Et,e&Et]:0:Al.black,s,o,a,l,u,c,h,f,p,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Al[e])r=Al[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Et,r&Et,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Et,e&Et]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(Gx),!t)l=+r[0]%360/360,u=+r[1]/100,c=+r[2]/100,o=c<=.5?c*(u+1):c+u-c*u,s=c*2-o,r.length>3&&(r[3]*=1),r[0]=Wd(l+1/3,s,o),r[1]=Wd(l,s,o),r[2]=Wd(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(UM),i&&r.length<4&&(r[3]=1),r}else r=e.match(Gx)||Al.transparent;r=r.map(Number)}return t&&!m&&(s=r[0]/Et,o=r[1]/Et,a=r[2]/Et,h=Math.max(s,o,a),f=Math.min(s,o,a),c=(h+f)/2,h===f?l=u=0:(p=h-f,u=c>.5?p/(2-h-f):p/(h+f),l=h===s?(o-a)/p+(o<a?6:0):h===o?(a-s)/p+2:(s-o)/p+4,l*=60),r[0]=~~(l+.5),r[1]=~~(u*100+.5),r[2]=~~(c*100+.5)),i&&r.length<4&&(r[3]=1),r},sw=function(e){var t=[],i=[],r=-1;return e.split(Es).forEach(function(s){var o=s.match(oa)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},$x=function(e,t,i){var r="",s=(e+r).match(Es),o=t?"hsla(":"rgba(",a=0,l,u,c,h;if(!s)return e;if(s=s.map(function(f){return(f=rw(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(c=sw(e),l=i.c,l.join(r)!==c.c.join(r)))for(u=e.replace(Es,"1").split(oa),h=u.length-1;a<h;a++)r+=u[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(c.length?c:s.length?s:i).shift());if(!u)for(u=e.split(Es),h=u.length-1;a<h;a++)r+=u[a]+s[a];return r+u[h]},Es=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Al)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),jD=/hsl[a]?\(/,ow=function(e){var t=e.join(" "),i;if(Es.lastIndex=0,Es.test(t))return i=jD.test(t),e[1]=$x(e[1],i),e[0]=$x(e[0],i,sw(e[1])),!0},Mu,ci=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,u,c,h,f,p,m=function x(_){var d=n()-r,v=_===!0,S,w,E,y;if((d>e||d<0)&&(i+=d-t),r+=d,E=r-i,S=E-o,(S>0||v)&&(y=++h.frame,f=E-h.time*1e3,h.time=E=E/1e3,o+=S+(S>=s?4:s-S),w=1),v||(l=u(x)),w)for(p=0;p<a.length;p++)a[p](E,f,y,_)};return h={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(_){return f/(1e3/(_||60))},wake:function(){OM&&(!Fm&&bg()&&(or=Fm=window,Rg=or.document||{},vi.gsap=ni,(or.gsapVersions||(or.gsapVersions=[])).push(ni.version),kM(Gf||or.GreenSockGlobals||!or.gsap&&or||{}),nw.forEach(iw)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),u=c||function(_){return setTimeout(_,o-h.time*1e3+1|0)},Mu=1,m(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),Mu=0,u=yu},lagSmoothing:function(_,d){e=_||1/0,t=Math.min(d||33,e)},fps:function(_){s=1e3/(_||240),o=h.time*1e3+s},add:function(_,d,v){var S=d?function(w,E,y,g){_(w,E,y,g),h.remove(S)}:_;return h.remove(_),a[v?"unshift":"push"](S),Oa(),S},remove:function(_,d){~(d=a.indexOf(_))&&a.splice(d,1)&&p>=d&&p--},_listeners:a},h}(),Oa=function(){return!Mu&&ci.wake()},lt={},QD=/^[\d.\-M][\d.\-,\s]/,eN=/["']/g,tN=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,u;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,u=l.substr(0,a),t[r]=isNaN(u)?u.replace(eN,"").trim():+u,r=l.substr(a+1).trim();return t},nN=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},iN=function(e){var t=(e+"").split("("),i=lt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[tN(t[1])]:nN(e).split(",").map(VM)):lt._CE&&QD.test(e)?lt._CE("",e):i},rN=function(e){return function(t){return 1-e(1-t)}},ao=function(e,t){return e&&(qt(e)?e:lt[e]||iN(e))||t},Ao=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return jn(e,function(a){lt[a]=vi[a]=s,lt[o=a.toLowerCase()]=i;for(var l in s)lt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=lt[a+"."+l]=s[l]}),s},aw=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Xd=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/Um*(Math.asin(1/r)||0),a=function(c){return c===1?1:r*Math.pow(2,-10*c)*RD((c-o)*s)+1},l=e==="out"?a:e==="in"?function(u){return 1-a(1-u)}:aw(a);return s=Um/s,l.config=function(u,c){return n(e,u,c)},l},Yd=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:aw(i);return r.config=function(s){return n(e,s)},r};jn("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;Ao(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});lt.Linear.easeNone=lt.none=lt.Linear.easeIn;Ao("Elastic",Xd("in"),Xd("out"),Xd());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};Ao("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ao("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});Ao("Circ",function(n){return-(NM(1-n*n)-1)});Ao("Sine",function(n){return n===1?1:-bD(n*TD)+1});Ao("Back",Yd("in"),Yd("out"),Yd());lt.SteppedEase=lt.steps=vi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-Tt;return function(a){return((r*Du(0,o,a)|0)+s)*i}}};vu.ease=lt["quad.out"];jn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Lg+=n+","+n+"Params,"});var lw=function(e,t){this.id=AD++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:HM,this.set=t?t.getSetter:Og},wu=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Fa(this,+t.duration,1,1),this.data=t.data,It&&(this._ctx=It,It.data.push(this)),Mu||ci.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,Fa(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(Oa(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Lh(this,i),!s._dp||s.parent||YM(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&ur(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Tt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),GM(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Xx(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Xx(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?Ua(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-Tt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Xf(this.parent._time,this):this._tTime;return this._rts=+i||0,this._ts=this._ps||i===-Tt?0:this._rts,this.totalTime(Du(-Math.abs(this._delay),this.totalDuration(),s),r!==!1),Ph(this),kD(this)},e.paused=function(i){return arguments.length?(this._ps!==i&&(this._ps=i,i?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Oa(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Tt&&(this._tTime-=Tt)))),this):this._ps},e.startTime=function(i){if(arguments.length){this._start=Ft(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&ur(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Jn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Xf(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=ID);var r=_n;return _n=i,Ng(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),_n=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Yx(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,Yx(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(Ei(this,i),Jn(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Jn(r)),this._dur||(this._zTime=-Tt),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Tt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Tt,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-Tt)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(o){var a=qt(i)?i:WM,l=function(){var c=r.then;r.then=null,s&&s(),qt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=c),o(a),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Tl(this)},n}();xi(wu.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Tt,_prom:0,_ps:!1,_rts:1});var Gn=function(n){DM(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Jn(i.sortChildren),kt&&ur(i.parent||kt,Er(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&qM(Er(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Gl(0,arguments,this),this},t.from=function(r,s,o){return Gl(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Gl(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Hl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Qt(r,s,Ei(this,o),1),this},t.call=function(r,s,o){return ur(this,Qt.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,u,c){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=u,o.onCompleteParams=c,o.parent=this,new Qt(r,o,Ei(this,l)),this},t.staggerFrom=function(r,s,o,a,l,u,c){return o.runBackwards=1,Hl(o).immediateRender=Jn(o.immediateRender),this.staggerTo(r,s,o,a,l,u,c)},t.staggerFromTo=function(r,s,o,a,l,u,c,h){return a.startAt=o,Hl(a).immediateRender=Jn(a.immediateRender),this.staggerTo(r,s,a,l,u,c,h)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,c=r<=0?0:Ft(r),h=this._zTime<0!=r<0&&(this._initted||!u),f,p,m,x,_,d,v,S,w,E,y,g;if(this!==kt&&c>l&&r>=0&&(c=l),c!==this._tTime||o||h){if(a!==this._time&&u&&(c+=this._time-a,r+=this._time-a),f=c,w=this._start,S=this._ts,d=!S,h&&(u||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(y=this._yoyo,_=u+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(_*100+r,s,o);if(f=Ft(c%_),c===l?(x=this._repeat,f=u):(E=Ft(c/_),x=~~E,x&&x===E&&(f=u,x--),f>u&&(f=u)),E=Ua(this._tTime,_),!a&&this._tTime&&E!==x&&this._tTime-E*_-this._dur<=0&&(E=x),y&&x&1&&(f=u-f,g=1),x!==E&&!this._lock){var M=y&&E&1,R=M===(y&&x&1);if(x<E&&(M=!M),a=M?0:c%u?u:c,this._lock=1,this.render(a||(g?0:Ft(x*_)),s,!u)._lock=0,this._tTime=c,!s&&this.parent&&hi(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,E=x),a&&a!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,R&&(this._lock=2,a=M?u:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!d)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=GD(this,Ft(a),Ft(f)),v&&(c-=f-(f=v._start))),this._tTime=c,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&c&&u&&!s&&!E&&(hi(this,"onStart"),this._tTime!==c))return this;if(f>=a&&r>=0)for(p=this._first;p;){if(m=p._next,(p._act||f>=p._start)&&p._ts&&v!==p){if(p.parent!==this)return this.render(r,s,o);if(p.render(p._ts>0?(f-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(f-p._start)*p._ts,s,o),f!==this._time||!this._ts&&!d){v=0,m&&(c+=this._zTime=-Tt);break}}p=m}else{p=this._last;for(var T=r<0?r:f;p;){if(m=p._prev,(p._act||T<=p._end)&&p._ts&&v!==p){if(p.parent!==this)return this.render(r,s,o);if(p.render(p._ts>0?(T-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(T-p._start)*p._ts,s,o||_n&&Ng(p)),f!==this._time||!this._ts&&!d){v=0,m&&(c+=this._zTime=T?-Tt:Tt);break}}p=m}}if(v&&!s&&(this.pause(),v.render(f>=a?0:-Tt)._zTime=f>=a?1:-1,this._ts))return this._start=w,Ph(this),this.render(r,s,o);this._onUpdate&&!s&&hi(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&a)&&(w===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!u)&&(c===l&&this._ts>0||!c&&this._ts<0)&&Ps(this,1),!s&&!(r<0&&!a)&&(c||a||!l)&&(hi(this,c===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Xr(s)||(s=Ei(this,s,r)),!(r instanceof wu)){if(Pn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(dn(r))return this.addLabel(r,s);if(qt(r))r=Qt.delayedCall(0,r);else return this}return this!==r?ur(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ci);for(var l=[],u=this._first;u;)u._start>=a&&(u instanceof Qt?s&&l.push(u):(o&&l.push(u),r&&l.push.apply(l,u.getChildren(!0,s,o)))),u=u._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return dn(r)?this.removeLabel(r):qt(r)?this.killTweensOf(r):(r.parent===this&&Ch(this,r),r===this._recent&&(this._recent=this._last),oo(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ft(ci.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Ei(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=Qt.delayedCall(0,s||yu,o);return a.data="isPause",this._hasPause=1,ur(this,a,Ei(this,r))},t.removePause=function(r){var s=this._first;for(r=Ei(this,r);s;)s._start===r&&s.data==="isPause"&&Ps(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)hs!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Pi(r),l=this._first,u=Xr(s),c;l;)l instanceof Qt?UD(l._targets,a)&&(u?(!hs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(c=l.getTweensOf(a,s)).length&&o.push.apply(o,c),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Ei(o,r),l=s,u=l.startAt,c=l.onStart,h=l.onStartParams,f=l.immediateRender,p,m=Qt.to(o,xi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale())||Tt,onStart:function(){if(o.pause(),!p){var _=s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale());m._dur!==_&&Fa(m,_,0,1).render(m._time,!0,!0),p=1}c&&c.apply(m,h||[])}},s));return f?m.render(0):m},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,xi({startAt:{time:Ei(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),qx(this,Ei(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),qx(this,Ei(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Tt)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,u;for(r=Ft(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(u in l)l[u]>=o&&(l[u]+=r);return oo(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),oo(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=Ci,u,c,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)u=a._prev,a._dirty&&a.totalDuration(),c=a._start,c>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ur(o,a,c-a._delay,1)._lock=0):l=c,c<0&&a._ts&&(s-=c,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=Ft(c/o._ts),o._time-=c,o._tTime-=c),o.shiftChildren(-c,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=u;Fa(o,o===kt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(kt._ts&&(GM(kt,Xf(r,kt)),zM=ci.frame),ci.frame>=Vx){Vx+=gi.autoSleep||120;var s=kt._first;if((!s||!s._ts)&&gi.autoSleep&&ci._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ci.sleep()}}},e}(wu);xi(Gn.prototype,{_lock:0,_hasPause:0,_forcing:0});var sN=function(e,t,i,r,s,o,a){var l=new Qn(this._pt,e,t,0,1,pw,null,s),u=0,c=0,h,f,p,m,x,_,d,v;for(l.b=i,l.e=r,i+="",r+="",(d=~r.indexOf("random("))&&(r=Su(r)),o&&(v=[i,r],o(v,e,t),i=v[0],r=v[1]),f=i.match(Gd)||[];h=Gd.exec(r);)m=h[0],x=r.substring(u,h.index),p?p=(p+1)%5:x.substr(-5)==="rgba("&&(p=1),m!==f[c++]&&(_=parseFloat(f[c-1])||0,l._pt={_next:l._pt,p:x||c===1?x:",",s:_,c:m.charAt(1)==="="?ma(_,m)-_:parseFloat(m)-_,m:p&&p<4?Math.round:0},u=Gd.lastIndex);return l.c=u<r.length?r.substring(u,r.length):"",l.fp=a,(FM.test(r)||d)&&(l.e=0),this._pt=l,l},Ig=function(e,t,i,r,s,o,a,l,u,c){qt(r)&&(r=r(s||0,e,o));var h=e[t],f=i!=="get"?i:qt(h)?u?e[t.indexOf("set")||!qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](u):e[t]():h,p=qt(h)?u?cN:hw:Fg,m;if(dn(r)&&(~r.indexOf("random(")&&(r=Su(r)),r.charAt(1)==="="&&(m=ma(f,r)+(An(f)||0),(m||m===0)&&(r=m))),!c||f!==r||Vm)return!isNaN(f*r)&&r!==""?(m=new Qn(this._pt,e,t,+f||0,r-(f||0),typeof h=="boolean"?hN:dw,0,p),u&&(m.fp=u),a&&m.modifier(a,this,e),this._pt=m):(!h&&!(t in e)&&Cg(t,r),sN.call(this,e,t,f,r,p,l||gi.stringFilter,u))},oN=function(e,t,i,r,s){if(qt(e)&&(e=Vl(e,s,t,i,r)),!gr(e)||e.style&&e.nodeType||Pn(e)||IM(e))return dn(e)?Vl(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=Vl(e[a],s,t,i,r);return o},uw=function(e,t,i,r,s,o){var a,l,u,c;if(ai[e]&&(a=new ai[e]).init(s,a.rawVars?t[e]:oN(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new Qn(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==aa))for(u=i._ptLookup[i._targets.indexOf(s)],c=a._props.length;c--;)u[a._props[c]]=l;return a},hs,Vm,Ug=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,u=r.onUpdate,c=r.runBackwards,h=r.yoyoEase,f=r.keyframes,p=r.autoRevert,m=e._dur,x=e._startAt,_=e._targets,d=e.parent,v=d&&d.data==="nested"?d.vars.targets:_,S=e._overwrite==="auto"&&!Tg,w=e.timeline,E=r.easeReverse||h,y,g,M,R,T,C,N,D,I,P,B,U,k;if(w&&(!f||!s)&&(s="none"),e._ease=ao(s,vu.ease),e._rEase=E&&(ao(E)||e._ease),e._from=!w&&!!r.runBackwards,e._from&&(e.ratio=1),!w||f&&!r.stagger){if(D=_[0]?so(_[0]).harness:0,U=D&&r[D.prop],y=Wf(r,Pg),x&&(x._zTime<0&&x.progress(1),t<0&&c&&a&&!p?x.render(-1,!0):x.revert(c&&m?nf:ND),x._lazy=0),o){if(Ps(e._startAt=Qt.set(_,xi({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!x&&Jn(l),startAt:null,delay:0,onUpdate:u&&function(){return hi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(_n||!a&&!p)&&e._startAt.revert(nf),a&&m&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(c&&m&&!x){if(t&&(a=!1),M=xi({overwrite:!1,data:"isFromStart",lazy:a&&!x&&Jn(l),immediateRender:a,stagger:0,parent:d},y),U&&(M[D.prop]=U),Ps(e._startAt=Qt.set(_,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(_n?e._startAt.revert(nf):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,Tt,Tt);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Jn(l)||l&&!m,g=0;g<_.length;g++){if(T=_[g],N=T._gsap||Dg(_)[g]._gsap,e._ptLookup[g]=P={},Om[N.id]&&ws.length&&Vf(),B=v===_?g:v.indexOf(T),D&&(I=new D).init(T,U||y,e,B,v)!==!1&&(e._pt=R=new Qn(e._pt,T,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(G){P[G]=R}),I.priority&&(C=1)),!D||U)for(M in y)ai[M]&&(I=uw(M,y,e,B,T,v))?I.priority&&(C=1):P[M]=R=Ig.call(e,T,M,"get",y[M],B,v,0,r.stringFilter);e._op&&e._op[g]&&e.kill(T,e._op[g]),S&&e._pt&&(hs=e,kt.killTweensOf(T,P,e.globalTime(t)),k=!e.parent,hs=0),e._pt&&l&&(Om[N.id]=1)}C&&mw(e),e._onInit&&e._onInit(e)}e._onUpdate=u,e._initted=(!e._op||e._pt)&&!k,f&&t<=0&&w.render(Ci,!0,!0)},aN=function(e,t,i,r,s,o,a,l){var u=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,h,f,p;if(!u)for(u=e._ptCache[t]=[],f=e._ptLookup,p=e._targets.length;p--;){if(c=f[p][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return Vm=1,e.vars[t]="+=0",Ug(e,a),Vm=0,l?xu(t+" not eligible for reset. Try splitting into individual properties"):1;u.push(c)}for(p=u.length;p--;)h=u[p],c=h._pt||h,c.s=(r||r===0)&&!s?r:c.s+(r||0)+o*c.c,c.c=i-c.s,h.e&&(h.e=$t(i)+An(h.e)),h.b&&(h.b=c.s+An(h.b))},lN=function(e,t){var i=e[0]?so(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=Ia({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},uN=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(Pn(t))a=i[e]||(i[e]=[]),t.forEach(function(l,u){return a.push({t:u/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Vl=function(e,t,i,r,s){return qt(e)?e.call(t,i,r,s):dn(e)&&~e.indexOf("random(")?Su(e):e},cw=Lg+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",fw={};jn(cw+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return fw[n]=1});var Qt=function(n){DM(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:Hl(r))||this;var l=a.vars,u=l.duration,c=l.delay,h=l.immediateRender,f=l.stagger,p=l.overwrite,m=l.keyframes,x=l.defaults,_=l.scrollTrigger,d=r.parent||kt,v=(Pn(i)||IM(i)?Xr(i[0]):"length"in r)?[i]:Pi(i),S,w,E,y,g,M,R,T;if(a._targets=v.length?Dg(v):xu("GSAP target "+i+" not found. https://gsap.com",!gi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=p,m||f||Dc(u)||Dc(c)){r=a.vars;var C=r.easeReverse||r.yoyoEase;if(S=a.timeline=new Gn({data:"nested",defaults:x||{},targets:d&&d.data==="nested"?d.vars.targets:v}),S.kill(),S.parent=S._dp=Er(a),S._start=0,f||Dc(u)||Dc(c)){if(y=v.length,R=f&&JM(f),gr(f))for(g in f)~cw.indexOf(g)&&(T||(T={}),T[g]=f[g]);for(w=0;w<y;w++)E=Wf(r,fw),E.stagger=0,C&&(E.easeReverse=C),T&&Ia(E,T),M=v[w],E.duration=+Vl(u,Er(a),w,M,v),E.delay=(+Vl(c,Er(a),w,M,v)||0)-a._delay,!f&&y===1&&E.delay&&(a._delay=c=E.delay,a._start+=c,E.delay=0),S.to(M,E,R?R(w,M,v):0),S._ease=lt.none;S.duration()?u=c=0:a.timeline=0}else if(m){Hl(xi(S.vars.defaults,{ease:"none"})),S._ease=ao(m.ease||r.ease||"none");var N=0,D,I,P;if(Pn(m))m.forEach(function(B){return S.to(v,B,">")}),S.duration();else{E={};for(g in m)g==="ease"||g==="easeEach"||uN(g,m[g],E,m.easeEach);for(g in E)for(D=E[g].sort(function(B,U){return B.t-U.t}),N=0,w=0;w<D.length;w++)I=D[w],P={ease:I.e,duration:(I.t-(w?D[w-1].t:0))/100*u},P[g]=I.v,S.to(v,P,N),N+=P.duration;S.duration()<u&&S.to({},{duration:u-S.duration()})}}u||a.duration(u=S.duration())}else a.timeline=0;return p===!0&&!Tg&&(hs=Er(a),kt.killTweensOf(v),hs=0),ur(d,Er(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!u&&!m&&a._start===Ft(d._time)&&Jn(h)&&BD(Er(a))&&d.data!=="nested")&&(a._tTime=-Tt,a.render(Math.max(0,-c)||0)),_&&qM(Er(a),_),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,u=this._dur,c=r<0,h=r>l-Tt&&!c?l:r<Tt?0:r,f,p,m,x,_,d,v,S;if(!u)HD(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(f=h,S=this.timeline,this._repeat){if(x=u+this._rDelay,this._repeat<-1&&c)return this.totalTime(x*100+r,s,o);if(f=Ft(h%x),h===l?(m=this._repeat,f=u):(_=Ft(h/x),m=~~_,m&&m===_?(f=u,m--):f>u&&(f=u)),d=this._yoyo&&m&1,d&&(f=u-f),_=Ua(this._tTime,x),f===a&&!o&&this._initted&&m===_)return this._tTime=h,this;m!==_&&this.vars.repeatRefresh&&!d&&!this._lock&&f!==x&&this._initted&&(this._lock=o=1,this.render(Ft(x*m),!0).invalidate()._lock=0)}if(!this._initted){if($M(this,c?r:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==_))return this;if(u!==this._dur)return this.render(r,s,o)}if(this._rEase){var w=f<a;if(w!==this._inv){var E=w?a:u-a;this._inv=w,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(w?-1:1)/E:0,this._invScale=w?-this.ratio:1-this.ratio,this._invEase=w?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/u);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!_&&(hi(this,"onStart"),this._tTime!==h))return this;for(p=this._pt;p;)p.r(v,p.d),p=p._next;S&&S.render(r<0?r:S._dur*S._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(c&&km(this,r,s,o),hi(this,"onUpdate")),this._repeat&&m!==_&&this.vars.onRepeat&&!s&&this.parent&&hi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(c&&!this._onUpdate&&km(this,r,!0,!0),(r||!u)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Ps(this,1),!s&&!(c&&!a)&&(h||a||d)&&(hi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Mu||ci.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||Ug(this,u),c=this._ease(u/this._dur),aN(this,r,s,o,a,c,u,l)?this.resetTo(r,s,o,a,1):(Lh(this,0),this.parent||XM(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Tl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!_n),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,hs&&hs.vars.overwrite!==!0)._first||Tl(this),this.parent&&o!==this.timeline.totalDuration()&&Fa(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Pi(r):a,u=this._ptLookup,c=this._pt,h,f,p,m,x,_,d;if((!s||s==="all")&&OD(a,l))return s==="all"&&(this._pt=0),Tl(this);for(h=this._op=this._op||[],s!=="all"&&(dn(s)&&(x={},jn(s,function(v){return x[v]=1}),s=x),s=lN(a,s)),d=a.length;d--;)if(~l.indexOf(a[d])){f=u[d],s==="all"?(h[d]=s,m=f,p={}):(p=h[d]=h[d]||{},m=s);for(x in m)_=f&&f[x],_&&((!("kill"in _.d)||_.d.kill(x)===!0)&&Ch(this,_,"_pt"),delete f[x]),p!=="all"&&(p[x]=1)}return this._initted&&!this._pt&&c&&Tl(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Gl(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Gl(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return kt.killTweensOf(r,s,o)},e}(wu);xi(Qt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});jn("staggerTo,staggerFrom,staggerFromTo",function(n){Qt[n]=function(){var e=new Gn,t=zm.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Fg=function(e,t,i){return e[t]=i},hw=function(e,t,i){return e[t](i)},cN=function(e,t,i,r){return e[t](r.fp,i)},fN=function(e,t,i){return e.setAttribute(t,i)},Og=function(e,t){return qt(e[t])?hw:Ag(e[t])&&e.setAttribute?fN:Fg},dw=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},hN=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},pw=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},kg=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},dN=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},pN=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Ch(this,t,"_pt"):t.dep||(i=1),t=r;return!i},mN=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},mw=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},Qn=function(){function n(t,i,r,s,o,a,l,u,c){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||dw,this.d=l||this,this.set=u||Fg,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=mN,this.m=i,this.mt=s,this.tween=r},n}();jn(Lg+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return Pg[n]=1});vi.TweenMax=vi.TweenLite=Qt;vi.TimelineLite=vi.TimelineMax=Gn;kt=new Gn({sortChildren:!1,defaults:vu,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});gi.stringFilter=ow;var lo=[],sf={},gN=[],Kx=0,_N=0,qd=function(e){return(sf[e]||gN).map(function(t){return t()})},Wm=function(){var e=Date.now(),t=[];e-Kx>2&&(qd("matchMediaInit"),lo.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,u;for(a in r)o=or.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,u=1);u&&(i.revert(),l&&t.push(i))}),qd("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),Kx=e,qd("matchMedia"))},gw=function(){function n(t,i){this.selector=i&&Hm(i),this.data=[],this._r=[],this.isReverted=!1,this.id=_N++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){qt(i)&&(s=r,r=i,i=qt);var o=this,a=function(){var u=It,c=o.selector,h;return u&&u!==o&&u.data.push(o),s&&(o.selector=Hm(s)),It=o,h=r.apply(o,arguments),qt(h)&&o._r.push(h),It=u,o.selector=c,o.isReverted=!1,h};return o.last=a,i===qt?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=It;It=null,i(this),It=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof Qt&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var a=s.getTweens(),l=s.data.length,u;l--;)u=s.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(c){return a.splice(a.indexOf(c),1)}));for(a.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,h){return h.g-c.g||-1/0}).forEach(function(c){return c.t.revert(i)}),l=s.data.length;l--;)u=s.data[l],u instanceof Gn?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof Qt)&&u.revert&&u.revert(i);s._r.forEach(function(c){return c(i,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=lo.length;o--;)lo[o].id===this.id&&lo.splice(o,1)},e.revert=function(i){this.kill(i||{})},n}(),vN=function(){function n(t){this.contexts=[],this.scope=t,It&&It.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){gr(i)||(i={matches:i});var o=new gw(0,s||this.scope),a=o.conditions={},l,u,c;It&&!o.selector&&(o.selector=It.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(u in i)u==="all"?c=1:(l=or.matchMedia(i[u]),l&&(lo.indexOf(o)<0&&lo.push(o),(a[u]=l.matches)&&(c=1),l.addListener?l.addListener(Wm):l.addEventListener("change",Wm)));return c&&r(o,function(h){return o.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),Yf={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return iw(r)})},timeline:function(e){return new Gn(e)},getTweensOf:function(e,t){return kt.getTweensOf(e,t)},getProperty:function(e,t,i,r){dn(e)&&(e=Pi(e)[0]);var s=so(e||{}).get,o=i?WM:VM;return i==="native"&&(i=""),e&&(t?o((ai[t]&&ai[t].get||s)(e,t,i,r)):function(a,l,u){return o((ai[a]&&ai[a].get||s)(e,a,l,u))})},quickSetter:function(e,t,i){if(e=Pi(e),e.length>1){var r=e.map(function(c){return ni.quickSetter(c,t,i)}),s=r.length;return function(c){for(var h=s;h--;)r[h](c)}}e=e[0]||{};var o=ai[t],a=so(e),l=a.harness&&(a.harness.aliases||{})[t]||t,u=o?function(c){var h=new o;aa._pt=0,h.init(e,i?c+i:c,aa,0,[e]),h.render(1,h),aa._pt&&kg(1,aa)}:a.set(e,l);return o?u:function(c){return u(e,l,i?c+i:c,a,1)}},quickTo:function(e,t,i){var r,s=ni.to(e,xi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(l,u,c){return s.resetTo(t,l,u,c)};return o.tween=s,o},isTweening:function(e){return kt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ao(e.ease,vu.ease)),Wx(vu,e||{})},config:function(e){return Wx(gi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!ai[a]&&!vi[a]&&xu(t+" effect requires "+a+" plugin.")}),Vd[t]=function(a,l,u){return i(Pi(a),xi(l||{},s),u)},o&&(Gn.prototype[t]=function(a,l,u){return this.add(Vd[t](a,gr(l)?l:(u=l)&&{},this),u)})},registerEase:function(e,t){lt[e]=ao(t)},parseEase:function(e,t){return arguments.length?ao(e,t):lt},getById:function(e){return kt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Gn(e),r,s;for(i.smoothChildTiming=Jn(e.smoothChildTiming),kt.remove(i),i._dp=0,i._time=i._tTime=kt._time,r=kt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof Qt&&r.vars.onComplete===r._targets[0]))&&ur(i,r,r._start-r._delay),r=s;return ur(kt,i,0),i},context:function(e,t){return e?new gw(e,t):It},matchMedia:function(e){return new vN(e)},matchMediaRefresh:function(){return lo.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Wm()},addEventListener:function(e,t){var i=sf[e]||(sf[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=sf[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:KD,wrapYoyo:ZD,distribute:JM,random:QM,snap:jM,normalize:$D,getUnit:An,clamp:WD,splitColor:rw,toArray:Pi,selector:Hm,mapRange:tw,pipe:YD,unitize:qD,interpolate:JD,shuffle:ZM},install:kM,effects:Vd,ticker:ci,updateRoot:Gn.updateRoot,plugins:ai,globalTimeline:kt,core:{PropTween:Qn,globals:BM,Tween:Qt,Timeline:Gn,Animation:wu,getCache:so,_removeLinkedListItem:Ch,reverting:function(){return _n},context:function(e){return e&&It&&(It.data.push(e),e._ctx=It),It},suppressOverwrites:function(e){return Tg=e}}};jn("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Yf[n]=Qt[n]});ci.add(Gn.updateRoot);aa=Yf.to({},{duration:0});var xN=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},yN=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=xN(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},$d=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,u;if(dn(s)&&(l={},jn(s,function(c){return l[c]=1}),s=l),t){l={};for(u in s)l[u]=t(s[u]);s=l}yN(a,s)}}}},ni=Yf.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)_n?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},$d("roundProps",Gm),$d("modifiers"),$d("snap",jM))||Yf;Qt.version=Gn.version=ni.version="3.15.0";OM=1;bg()&&Oa();lt.Power0;lt.Power1;lt.Power2;lt.Power3;lt.Power4;lt.Linear;lt.Quad;lt.Cubic;lt.Quart;lt.Quint;lt.Strong;lt.Elastic;lt.Back;lt.SteppedEase;lt.Bounce;lt.Sine;lt.Expo;lt.Circ;/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Zx,ds,ga,Bg,eo,Jx,zg,SN=function(){return typeof window<"u"},Yr={},Zs=180/Math.PI,_a=Math.PI/180,Yo=Math.atan2,jx=1e8,Hg=/([A-Z])/g,MN=/(left|right|width|margin|padding|x)/i,wN=/[\s,\(]\S/,hr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Xm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},EN=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},TN=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},AN=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},bN=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},_w=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},vw=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},RN=function(e,t,i){return e.style[t]=i},CN=function(e,t,i){return e.style.setProperty(t,i)},PN=function(e,t,i){return e._gsap[t]=i},LN=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},DN=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},NN=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},zt="transform",ei=zt+"Origin",IN=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in Yr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=hr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=br(r,a)}):this.tfm[e]=o.x?o[e]:br(r,e),e===ei&&(this.tfm.zOrigin=o.zOrigin);else return hr.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(zt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(ei,t,"")),e=zt}(s||t)&&this.props.push(e,t,s[e])},xw=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},UN=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Hg,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=zg(),(!s||!s.isStart)&&!i[zt]&&(xw(i),r.zOrigin&&i[ei]&&(i[ei]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},yw=function(e,t){var i={target:e,props:[],revert:UN,save:IN};return e._gsap||ni.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},Sw,Ym=function(e,t){var i=ds.createElementNS?ds.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ds.createElement(e);return i&&i.style?i:ds.createElement(e)},di=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Hg,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,ka(t)||t,1)||""},Qx="O,Moz,ms,Ms,Webkit".split(","),ka=function(e,t,i){var r=t||eo,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Qx[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Qx[o]:"")+e},qm=function(){SN()&&window.document&&(Zx=window,ds=Zx.document,ga=ds.documentElement,eo=Ym("div")||{style:{}},Ym("div"),zt=ka(zt),ei=zt+"Origin",eo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Sw=!!ka("perspective"),zg=ni.core.reverting,Bg=1)},ey=function(e){var t=e.ownerSVGElement,i=Ym("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),ga.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),ga.removeChild(i),s},ty=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Mw=function(e){var t,i;try{t=e.getBBox()}catch{t=ey(e),i=1}return t&&(t.width||t.height)||i||(t=ey(e)),t&&!t.width&&!t.x&&!t.y?{x:+ty(e,["x","cx","x1"])||0,y:+ty(e,["y","cy","y1"])||0,width:0,height:0}:t},ww=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Mw(e))},Ls=function(e,t){if(t){var i=e.style,r;t in Yr&&t!==ei&&(t=zt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(Hg,"-$1").toLowerCase())):i.removeAttribute(t)}},ps=function(e,t,i,r,s,o){var a=new Qn(e._pt,t,i,0,1,o?vw:_w);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},ny={deg:1,rad:1,turn:1},FN={grid:1,flex:1},Ds=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=eo.style,l=MN.test(t),u=e.tagName.toLowerCase()==="svg",c=(u?"client":"offset")+(l?"Width":"Height"),h=100,f=r==="px",p=r==="%",m,x,_,d;if(r===o||!s||ny[r]||ny[o])return s;if(o!=="px"&&!f&&(s=n(e,t,i,"px")),d=e.getCTM&&ww(e),(p||o==="%")&&(Yr[t]||~t.indexOf("adius")))return m=d?e.getBBox()[l?"width":"height"]:e[c],$t(p?s/m*h:s/100*m);if(a[l?"width":"height"]=h+(f?o:r),x=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!u?e:e.parentNode,d&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===ds||!x.appendChild)&&(x=ds.body),_=x._gsap,_&&p&&_.width&&l&&_.time===ci.time&&!_.uncache)return $t(s/_.width*h);if(p&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+r,m=e[c],v?e.style[t]=v:Ls(e,t)}else(p||o==="%")&&!FN[di(x,"display")]&&(a.position=di(e,"position")),x===e&&(a.position="static"),x.appendChild(eo),m=eo[c],x.removeChild(eo),a.position="absolute";return l&&p&&(_=so(x),_.time=ci.time,_.width=x[c]),$t(f?m*s/h:m&&s?h/m*s:0)},br=function(e,t,i,r){var s;return Bg||qm(),t in hr&&t!=="transform"&&(t=hr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Yr[t]&&t!=="transform"?(s=Tu(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:$f(di(e,ei))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=qf[t]&&qf[t](e,t,i)||di(e,t)||HM(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?Ds(e,t,s,i)+i:s},ON=function(e,t,i,r){if(!i||i==="none"){var s=ka(t,e,1),o=s&&di(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=di(e,"borderTopColor"))}var a=new Qn(this._pt,e.style,t,0,1,pw),l=0,u=0,c,h,f,p,m,x,_,d,v,S,w,E;if(a.b=i,a.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=di(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(x=e.style[t],e.style[t]=r,r=di(e,t)||r,x?e.style[t]=x:Ls(e,t)),c=[i,r],ow(c),i=c[0],r=c[1],f=i.match(oa)||[],E=r.match(oa)||[],E.length){for(;h=oa.exec(r);)_=h[0],v=r.substring(l,h.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),_!==(x=f[u++]||"")&&(p=parseFloat(x)||0,w=x.substr((p+"").length),_.charAt(1)==="="&&(_=ma(p,_)+w),d=parseFloat(_),S=_.substr((d+"").length),l=oa.lastIndex-S.length,S||(S=S||gi.units[t]||w,l===r.length&&(r+=S,a.e+=S)),w!==S&&(p=Ds(e,t,x,S)||0),a._pt={_next:a._pt,p:v||u===1?v:",",s:p,c:d-p,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?vw:_w;return FM.test(r)&&(a.e=0),this._pt=a,a},iy={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},kN=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=iy[i]||i,t[1]=iy[r]||r,t.join(" ")},BN=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,u;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),u=s.length;--u>-1;)a=s[u],Yr[a]&&(l=1,a=a==="transformOrigin"?ei:zt),Ls(i,a);l&&(Ls(i,zt),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Tu(i,1),o.uncache=1,xw(r)))}},qf={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new Qn(e._pt,t,i,0,0,BN);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},Eu=[1,0,0,1,0,0],Ew={},Tw=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},ry=function(e){var t=di(e,zt);return Tw(t)?Eu:t.substr(7).match(UM).map($t)},Gg=function(e,t){var i=e._gsap||so(e),r=e.style,s=ry(e),o,a,l,u;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Eu:s):(s===Eu&&!e.offsetParent&&e!==ga&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(u=1,a=e.nextElementSibling,ga.appendChild(e)),s=ry(e),l?r.display=l:Ls(e,"display"),u&&(a?o.insertBefore(e,a):o?o.appendChild(e):ga.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},$m=function(e,t,i,r,s,o){var a=e._gsap,l=s||Gg(e,!0),u=a.xOrigin||0,c=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,p=l[0],m=l[1],x=l[2],_=l[3],d=l[4],v=l[5],S=t.split(" "),w=parseFloat(S[0])||0,E=parseFloat(S[1])||0,y,g,M,R;i?l!==Eu&&(g=p*_-m*x)&&(M=w*(_/g)+E*(-x/g)+(x*v-_*d)/g,R=w*(-m/g)+E*(p/g)-(p*v-m*d)/g,w=M,E=R):(y=Mw(e),w=y.x+(~S[0].indexOf("%")?w/100*y.width:w),E=y.y+(~(S[1]||S[0]).indexOf("%")?E/100*y.height:E)),r||r!==!1&&a.smooth?(d=w-u,v=E-c,a.xOffset=h+(d*p+v*x)-d,a.yOffset=f+(d*m+v*_)-v):a.xOffset=a.yOffset=0,a.xOrigin=w,a.yOrigin=E,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[ei]="0px 0px",o&&(ps(o,a,"xOrigin",u,w),ps(o,a,"yOrigin",c,E),ps(o,a,"xOffset",h,a.xOffset),ps(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",w+" "+E)},Tu=function(e,t){var i=e._gsap||new lw(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),u=di(e,ei)||"0",c,h,f,p,m,x,_,d,v,S,w,E,y,g,M,R,T,C,N,D,I,P,B,U,k,G,X,ee,se,Be,q,le;return c=h=f=x=_=d=v=S=w=0,p=m=1,i.svg=!!(e.getCTM&&ww(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[zt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[zt]!=="none"?l[zt]:"")),r.scale=r.rotate=r.translate="none"),g=Gg(e,i.svg),i.svg&&(i.uncache?(k=e.getBBox(),u=i.xOrigin-k.x+"px "+(i.yOrigin-k.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),$m(e,U||u,!!U||i.originIsAbsolute,i.smooth!==!1,g)),E=i.xOrigin||0,y=i.yOrigin||0,g!==Eu&&(C=g[0],N=g[1],D=g[2],I=g[3],c=P=g[4],h=B=g[5],g.length===6?(p=Math.sqrt(C*C+N*N),m=Math.sqrt(I*I+D*D),x=C||N?Yo(N,C)*Zs:0,v=D||I?Yo(D,I)*Zs+x:0,v&&(m*=Math.abs(Math.cos(v*_a))),i.svg&&(c-=E-(E*C+y*D),h-=y-(E*N+y*I))):(le=g[6],Be=g[7],X=g[8],ee=g[9],se=g[10],q=g[11],c=g[12],h=g[13],f=g[14],M=Yo(le,se),_=M*Zs,M&&(R=Math.cos(-M),T=Math.sin(-M),U=P*R+X*T,k=B*R+ee*T,G=le*R+se*T,X=P*-T+X*R,ee=B*-T+ee*R,se=le*-T+se*R,q=Be*-T+q*R,P=U,B=k,le=G),M=Yo(-D,se),d=M*Zs,M&&(R=Math.cos(-M),T=Math.sin(-M),U=C*R-X*T,k=N*R-ee*T,G=D*R-se*T,q=I*T+q*R,C=U,N=k,D=G),M=Yo(N,C),x=M*Zs,M&&(R=Math.cos(M),T=Math.sin(M),U=C*R+N*T,k=P*R+B*T,N=N*R-C*T,B=B*R-P*T,C=U,P=k),_&&Math.abs(_)+Math.abs(x)>359.9&&(_=x=0,d=180-d),p=$t(Math.sqrt(C*C+N*N+D*D)),m=$t(Math.sqrt(B*B+le*le)),M=Yo(P,B),v=Math.abs(M)>2e-4?M*Zs:0,w=q?1/(q<0?-q:q):0),i.svg&&(U=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Tw(di(e,zt)),U&&e.setAttribute("transform",U))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(p*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=c-((i.xPercent=c&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=$t(p),i.scaleY=$t(m),i.rotation=$t(x)+a,i.rotationX=$t(_)+a,i.rotationY=$t(d)+a,i.skewX=v+a,i.skewY=S+a,i.transformPerspective=w+o,(i.zOrigin=parseFloat(u.split(" ")[2])||!t&&i.zOrigin||0)&&(r[ei]=$f(u)),i.xOffset=i.yOffset=0,i.force3D=gi.force3D,i.renderTransform=i.svg?HN:Sw?Aw:zN,i.uncache=0,i},$f=function(e){return(e=e.split(" "))[0]+" "+e[1]},Kd=function(e,t,i){var r=An(t);return $t(parseFloat(t)+parseFloat(Ds(e,"x",i+"px",r)))+r},zN=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Aw(e,t)},Xs="0deg",_l="0px",Ys=") ",Aw=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,u=i.rotation,c=i.rotationY,h=i.rotationX,f=i.skewX,p=i.skewY,m=i.scaleX,x=i.scaleY,_=i.transformPerspective,d=i.force3D,v=i.target,S=i.zOrigin,w="",E=d==="auto"&&e&&e!==1||d===!0;if(S&&(h!==Xs||c!==Xs)){var y=parseFloat(c)*_a,g=Math.sin(y),M=Math.cos(y),R;y=parseFloat(h)*_a,R=Math.cos(y),o=Kd(v,o,g*R*-S),a=Kd(v,a,-Math.sin(y)*-S),l=Kd(v,l,M*R*-S+S)}_!==_l&&(w+="perspective("+_+Ys),(r||s)&&(w+="translate("+r+"%, "+s+"%) "),(E||o!==_l||a!==_l||l!==_l)&&(w+=l!==_l||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ys),u!==Xs&&(w+="rotate("+u+Ys),c!==Xs&&(w+="rotateY("+c+Ys),h!==Xs&&(w+="rotateX("+h+Ys),(f!==Xs||p!==Xs)&&(w+="skew("+f+", "+p+Ys),(m!==1||x!==1)&&(w+="scale("+m+", "+x+Ys),v.style[zt]=w||"translate(0, 0)"},HN=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,u=i.skewX,c=i.skewY,h=i.scaleX,f=i.scaleY,p=i.target,m=i.xOrigin,x=i.yOrigin,_=i.xOffset,d=i.yOffset,v=i.forceCSS,S=parseFloat(o),w=parseFloat(a),E,y,g,M,R;l=parseFloat(l),u=parseFloat(u),c=parseFloat(c),c&&(c=parseFloat(c),u+=c,l+=c),l||u?(l*=_a,u*=_a,E=Math.cos(l)*h,y=Math.sin(l)*h,g=Math.sin(l-u)*-f,M=Math.cos(l-u)*f,u&&(c*=_a,R=Math.tan(u-c),R=Math.sqrt(1+R*R),g*=R,M*=R,c&&(R=Math.tan(c),R=Math.sqrt(1+R*R),E*=R,y*=R)),E=$t(E),y=$t(y),g=$t(g),M=$t(M)):(E=h,M=f,y=g=0),(S&&!~(o+"").indexOf("px")||w&&!~(a+"").indexOf("px"))&&(S=Ds(p,"x",o,"px"),w=Ds(p,"y",a,"px")),(m||x||_||d)&&(S=$t(S+m-(m*E+x*g)+_),w=$t(w+x-(m*y+x*M)+d)),(r||s)&&(R=p.getBBox(),S=$t(S+r/100*R.width),w=$t(w+s/100*R.height)),R="matrix("+E+","+y+","+g+","+M+","+S+","+w+")",p.setAttribute("transform",R),v&&(p.style[zt]=R)},GN=function(e,t,i,r,s){var o=360,a=dn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Zs:1),u=l-r,c=r+u+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(u%=o,u!==u%(o/2)&&(u+=u<0?o:-o)),h==="cw"&&u<0?u=(u+o*jx)%o-~~(u/o)*o:h==="ccw"&&u>0&&(u=(u-o*jx)%o-~~(u/o)*o)),e._pt=f=new Qn(e._pt,t,i,r,u,EN),f.e=c,f.u="deg",e._props.push(i),f},sy=function(e,t){for(var i in t)e[i]=t[i];return e},VN=function(e,t,i){var r=sy({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,u,c,h,f,p,m;r.svg?(u=i.getAttribute("transform"),i.setAttribute("transform",""),o[zt]=t,a=Tu(i,1),Ls(i,zt),i.setAttribute("transform",u)):(u=getComputedStyle(i)[zt],o[zt]=t,a=Tu(i,1),o[zt]=u);for(l in Yr)u=r[l],c=a[l],u!==c&&s.indexOf(l)<0&&(p=An(u),m=An(c),h=p!==m?Ds(i,l,u,m):parseFloat(u),f=parseFloat(c),e._pt=new Qn(e._pt,a,l,h,f-h,Xm),e._pt.u=m||0,e._props.push(l));sy(a,r)};jn("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});qf[e>1?"border"+n:n]=function(a,l,u,c,h){var f,p;if(arguments.length<4)return f=o.map(function(m){return br(a,m,u)}),p=f.join(" "),p.split(f[0]).length===5?f[0]:p;f=(c+"").split(" "),p={},o.forEach(function(m,x){return p[m]=f[x]=f[x]||f[(x-1)/2|0]}),a.init(l,p,h)}});var bw={name:"css",register:qm,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,u,c,h,f,p,m,x,_,d,v,S,w,E,y,g,M,R;Bg||qm(),this.styles=this.styles||yw(e),M=this.styles.props,this.tween=i;for(x in t)if(x!=="autoRound"&&(c=t[x],!(ai[x]&&uw(x,t,i,r,e,s)))){if(p=typeof c,m=qf[x],p==="function"&&(c=c.call(i,r,e,s),p=typeof c),p==="string"&&~c.indexOf("random(")&&(c=Su(c)),m)m(this,e,x,c,i)&&(g=1);else if(x.substr(0,2)==="--")u=(getComputedStyle(e).getPropertyValue(x)+"").trim(),c+="",Es.lastIndex=0,Es.test(u)||(_=An(u),d=An(c),d?_!==d&&(u=Ds(e,x,u,d)+d):_&&(c+=_)),this.add(a,"setProperty",u,c,r,s,0,0,x),o.push(x),M.push(x,0,a[x]);else if(p!=="undefined"){if(l&&x in l?(u=typeof l[x]=="function"?l[x].call(i,r,e,s):l[x],dn(u)&&~u.indexOf("random(")&&(u=Su(u)),An(u+"")||u==="auto"||(u+=gi.units[x]||An(br(e,x))||""),(u+"").charAt(1)==="="&&(u=br(e,x))):u=br(e,x),f=parseFloat(u),v=p==="string"&&c.charAt(1)==="="&&c.substr(0,2),v&&(c=c.substr(2)),h=parseFloat(c),x in hr&&(x==="autoAlpha"&&(f===1&&br(e,"visibility")==="hidden"&&h&&(f=0),M.push("visibility",0,a.visibility),ps(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),x!=="scale"&&x!=="transform"&&(x=hr[x],~x.indexOf(",")&&(x=x.split(",")[0]))),S=x in Yr,S){if(this.styles.save(x),R=c,p==="string"&&c.substring(0,6)==="var(--"){if(c=di(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var T=e.style.perspective;e.style.perspective=c,c=di(e,"perspective"),T?e.style.perspective=T:Ls(e,"perspective")}h=parseFloat(c)}if(w||(E=e._gsap,E.renderTransform&&!t.parseTransform||Tu(e,t.parseTransform),y=t.smoothOrigin!==!1&&E.smooth,w=this._pt=new Qn(this._pt,a,zt,0,1,E.renderTransform,E,0,-1),w.dep=1),x==="scale")this._pt=new Qn(this._pt,E,"scaleY",E.scaleY,(v?ma(E.scaleY,v+h):h)-E.scaleY||0,Xm),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){M.push(ei,0,a[ei]),c=kN(c),E.svg?$m(e,c,0,y,0,this):(d=parseFloat(c.split(" ")[2])||0,d!==E.zOrigin&&ps(this,E,"zOrigin",E.zOrigin,d),ps(this,a,x,$f(u),$f(c)));continue}else if(x==="svgOrigin"){$m(e,c,1,y,0,this);continue}else if(x in Ew){GN(this,E,x,f,v?ma(f,v+c):c);continue}else if(x==="smoothOrigin"){ps(this,E,"smooth",E.smooth,c);continue}else if(x==="force3D"){E[x]=c;continue}else if(x==="transform"){VN(this,c,e);continue}}else x in a||(x=ka(x)||x);if(S||(h||h===0)&&(f||f===0)&&!wN.test(c)&&x in a)_=(u+"").substr((f+"").length),h||(h=0),d=An(c)||(x in gi.units?gi.units[x]:_),_!==d&&(f=Ds(e,x,u,d)),this._pt=new Qn(this._pt,S?E:a,x,f,(v?ma(f,v+h):h)-f,!S&&(d==="px"||x==="zIndex")&&t.autoRound!==!1?bN:Xm),this._pt.u=d||0,S&&R!==c?(this._pt.b=u,this._pt.e=R,this._pt.r=AN):_!==d&&d!=="%"&&(this._pt.b=u,this._pt.r=TN);else if(x in a)ON.call(this,e,x,u,v?v+c:c);else if(x in e)this.add(e,x,u||e[x],v?v+c:c,r,s);else if(x!=="parseTransform"){Cg(x,c);continue}S||(x in a?M.push(x,0,a[x]):typeof e[x]=="function"?M.push(x,2,e[x]()):M.push(x,1,u||e[x])),o.push(x)}}g&&mw(this)},render:function(e,t){if(t.tween._time||!zg())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:br,aliases:hr,getSetter:function(e,t,i){var r=hr[t];return r&&r.indexOf(",")<0&&(t=r),t in Yr&&t!==ei&&(e._gsap.x||br(e,"x"))?i&&Jx===i?t==="scale"?LN:PN:(Jx=i||{})&&(t==="scale"?DN:NN):e.style&&!Ag(e.style[t])?RN:~t.indexOf("-")?CN:Og(e,t)},core:{_removeProperty:Ls,_getMatrix:Gg}};ni.utils.checkPrefix=ka;ni.core.getStyleSaver=yw;(function(n,e,t,i){var r=jn(n+","+e+","+t,function(s){Yr[s]=1});jn(e,function(s){gi.units[s]="deg",Ew[s]=1}),hr[r[13]]=n+","+e,jn(i,function(s){var o=s.split(":");hr[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");jn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){gi.units[n]="px"});ni.registerPlugin(bw);var is=ni.registerPlugin(bw)||ni;is.core.Tween;const oy=44;function WN({photos:n,opened:e,onClosed:t}){const[i,r]=Ie.useState({index:e.index,aspect:e.aspect,direction:0}),s=Ie.useRef(null),o=Ie.useRef(null),a=Ie.useRef(null),l=Ie.useRef({}),u=Ie.useRef(null),c=Ie.useRef(0),h=n[i.index];Ie.useLayoutEffect(()=>{var S;const{from:x}=e,_=o.current.getBoundingClientRect(),d=window.matchMedia("(prefers-reduced-motion: reduce)").matches;l.current=d?{opacity:0}:{x:x.left+x.width/2-(_.left+_.width/2),y:x.top+x.height/2-(_.top+_.height/2),scale:Math.max(x.width/_.width,x.height/_.height),opacity:0};const v=is.context(()=>{is.from(o.current,{...l.current,duration:.5,ease:"power3.out"}),is.from(s.current,{opacity:0,duration:.3,ease:"power1.out"})});return(S=a.current)==null||S.focus({preventScroll:!0}),()=>v.revert()},[e]),Ie.useLayoutEffect(()=>{i.direction&&is.fromTo(o.current,{x:i.direction*70,y:0,scale:1,opacity:0},{x:0,opacity:1,duration:.32,ease:"power3.out"})},[i]);const f=Ie.useCallback(x=>{const _=(i.index+x+n.length)%n.length,d=++c.current,v=new Image;v.onload=()=>{d===c.current&&(l.current={x:0,y:0,scale:.92,opacity:0},r({index:_,aspect:v.naturalWidth/v.naturalHeight,direction:x}))},v.src=n[_].thumb},[n,i.index]),p=Ie.useCallback(()=>{c.current++,is.killTweensOf([o.current,s.current]),is.to(s.current,{opacity:0,duration:.25,ease:"power1.out"}),is.to(o.current,{...l.current,duration:.28,ease:"power2.inOut",onComplete:t})},[t]);Ie.useEffect(()=>{const x=_=>{_.key==="Escape"&&p(),_.key==="ArrowLeft"&&f(-1),_.key==="ArrowRight"&&f(1)};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[p,f]);const m=x=>{const _=u.current;if(u.current=null,!_||x.target.closest("button"))return;const d=x.clientX-_.x,v=x.clientY-_.y;Math.abs(d)>oy&&Math.abs(d)>Math.abs(v)?f(d<0?1:-1):(v>oy||Math.hypot(d,v)<8&&!o.current.contains(x.target))&&p()};return oe.jsxs("div",{className:"lightbox",role:"dialog","aria-modal":"true","aria-label":h.caption||"Foto ampliada",onPointerDown:x=>u.current={x:x.clientX,y:x.clientY},onPointerUp:m,onPointerCancel:()=>u.current=null,children:[oe.jsx("div",{ref:s,className:"lightbox-backdrop"}),oe.jsxs("figure",{ref:o,style:{"--aspect":i.aspect},children:[oe.jsx("img",{src:h.thumb,alt:"",draggable:!1},h.thumb),oe.jsx("img",{src:h.large,alt:h.caption,draggable:!1},h.large),h.caption&&oe.jsx("figcaption",{children:h.caption})]}),n.length>1&&oe.jsxs(oe.Fragment,{children:[oe.jsx("button",{className:"icon-btn lightbox-prev","aria-label":"Foto anterior",onClick:()=>f(-1),children:oe.jsx(_2,{size:22})}),oe.jsx("button",{className:"icon-btn lightbox-next","aria-label":"Próxima foto",onClick:()=>f(1),children:oe.jsx(v2,{size:22})})]}),oe.jsx("button",{ref:a,className:"icon-btn lightbox-close","aria-label":"Fechar foto",onClick:p,children:oe.jsx(ES,{size:20})})]})}const Rw=[{id:"pista",name:"Pista 77",about:"Molduras ao vento e jukebox de arco"},{id:"espelho",name:"Espelho",about:"Fotos em órbita e console dos anos 70"},{id:"neon",name:"Neon",about:"Telão de LED e cabine de DJ"},{id:"foguete",name:"Foguete",about:"Varal de polaroides e jukebox de vidro"}],Cw="discoteca.ambiente";function XN(){try{const n=localStorage.getItem(Cw);if(Rw.some(e=>e.id===n))return n}catch{}return"pista"}function YN(n){try{localStorage.setItem(Cw,n)}catch{}}function qN({theme:n,onPick:e,onClose:t}){return oe.jsxs("div",{className:"picker",role:"dialog","aria-modal":"true","aria-label":"Escolher ambiente",onClick:t,children:[oe.jsx("div",{className:"picker-row",onClick:i=>i.stopPropagation(),children:Rw.map((i,r)=>oe.jsxs("button",{className:"picker-card",style:{"--i":r},"aria-pressed":i.id===n,onClick:()=>e(i.id),children:[oe.jsx("img",{src:`/Discoteca/ambientes/${i.id}.jpg`,alt:""}),oe.jsx("strong",{children:i.name}),oe.jsx("span",{children:i.about})]},i.id))}),oe.jsx("button",{className:"icon-btn corner","aria-label":"Fechar",onClick:t,children:oe.jsx(ES,{size:20})})]})}function $N({tracks:n,index:e,isPlaying:t,onPlay:i}){const r=Ie.useRef(null);return Ie.useEffect(()=>{var s;(s=r.current)==null||s.scrollIntoView({block:"nearest",behavior:"smooth"})},[e]),oe.jsx("ol",{className:"track-list","aria-label":"Músicas",children:n.map((s,o)=>oe.jsx("li",{style:{"--i":Math.min(o,8)},children:oe.jsxs("button",{ref:o===e?r:void 0,className:"track","aria-current":o===e||void 0,onClick:()=>i(o),children:[oe.jsx("span",{className:"track-code",children:o===e&&t?oe.jsxs("span",{className:"eq","aria-label":"Tocando",children:[oe.jsx("i",{}),oe.jsx("i",{}),oe.jsx("i",{})]}):Eg(o)}),s.image?oe.jsx("img",{src:s.image,alt:"",loading:"lazy"}):oe.jsx("span",{className:"track-blank"}),oe.jsxs("span",{className:"track-text",children:[oe.jsx("strong",{children:s.name}),oe.jsx("span",{children:s.artist})]})]})},`${s.uri}-${o}`))})}const ay=n=>{const e=Math.floor(n/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function KN({progress:n,isPlaying:e}){const{positionMs:t,durationMs:i,syncedAt:r}=n,[s,o]=Ie.useState(r);Ie.useEffect(()=>{if(!e)return;const u=window.setInterval(()=>o(performance.now()),500);return()=>window.clearInterval(u)},[e]);const a=e?Math.max(0,s-r):0,l=Math.min(t+a,i);return oe.jsxs("div",{className:"progress",style:{visibility:i>0?"visible":"hidden"},children:[oe.jsx("span",{children:ay(l)}),oe.jsx("div",{className:"progress-track",children:oe.jsx("div",{style:{transform:`scaleX(${i>0?l/i:0})`}})}),oe.jsx("span",{children:ay(i)})]})}function Pw(n){let e="";return n.forEach(t=>e+=String.fromCharCode(t)),btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function ZN(){const n=crypto.getRandomValues(new Uint8Array(64));return Pw(n).slice(0,64)}async function JN(n){const e=new TextEncoder().encode(n),t=await crypto.subtle.digest("SHA-256",e);return Pw(new Uint8Array(t))}const Dh="cef46d7add1d46b897dc0693f52eade1",Vg="11DkvjTJJslXIuGe5xTbJx",jN=["streaming","user-read-email","user-read-private","user-modify-playback-state","playlist-read-private","playlist-read-collaborative"].join(" "),Lw="https://accounts.spotify.com/api/token",QN="https://accounts.spotify.com/authorize",Dw="https://api.spotify.com/v1";function eI(){return Dh.length>0&&Vg.length>0}function Nw(){return`${window.location.origin}${window.location.pathname}`}const Wg="discoteca_spotify_auth",Km="discoteca_spotify_pkce_verifier";function tI(){try{const n=localStorage.getItem(Wg);return n?JSON.parse(n):null}catch{return null}}function Iw(n){localStorage.setItem(Wg,JSON.stringify(n))}function nI(){localStorage.removeItem(Wg)}async function iI(){const n=ZN(),e=await JN(n);sessionStorage.setItem(Km,n);const t=new URLSearchParams({client_id:Dh,response_type:"code",redirect_uri:Nw(),scope:jN,code_challenge_method:"S256",code_challenge:e});window.location.href=`${QN}?${t.toString()}`}async function rI(n,e){const t=new URLSearchParams({grant_type:"authorization_code",code:n,redirect_uri:Nw(),client_id:Dh,code_verifier:e}),i=await fetch(Lw,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:t});if(!i.ok)throw new Error("Falha ao trocar o código de autorização pelo token do Spotify.");return i.json()}async function sI(){const n=new URL(window.location.href),e=n.searchParams.get("code"),t=sessionStorage.getItem(Km);if(!e||!t)return!1;sessionStorage.removeItem(Km),n.searchParams.delete("code"),n.searchParams.delete("state"),window.history.replaceState({},"",n.toString());const i=await rI(e,t);return Iw({accessToken:i.access_token,refreshToken:i.refresh_token??"",expiresAt:Date.now()+i.expires_in*1e3}),!0}async function oI(n){const e=new URLSearchParams({grant_type:"refresh_token",refresh_token:n,client_id:Dh}),t=await fetch(Lw,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:e});if(!t.ok)throw new Error("invalid_grant");const i=await t.json(),r={accessToken:i.access_token,refreshToken:i.refresh_token??n,expiresAt:Date.now()+i.expires_in*1e3};return Iw(r),r}async function Zd(){const n=tI();if(!n)return null;if(n.expiresAt-Date.now()>6e4)return n.accessToken;try{return(await oI(n.refreshToken)).accessToken}catch{return nI(),null}}async function Uw(n){var e;try{const t=await n.json();if((e=t.error)!=null&&e.message)return`${n.status} ${t.error.message}`}catch{}return`${n.status} ${n.statusText}`}async function aI(n){const e=encodeURIComponent("items(item(uri,id,name,artists(name),album(images)))"),t=await fetch(`${Dw}/playlists/${Vg}/items?fields=${e}&limit=50`,{headers:{Authorization:`Bearer ${n}`}});if(!t.ok)throw new Error(`Falha ao buscar as faixas da playlist do Spotify (${await Uw(t)}).`);return(await t.json()).items.map(r=>r.item).filter(r=>!!r&&!!r.artists&&!!r.album).map(r=>{var s;return{uri:r.uri,id:r.id,name:r.name,artist:r.artists.map(o=>o.name).join(", "),image:((s=r.album.images[0])==null?void 0:s.url)??""}})}async function lI(n,e,t){const i=await fetch(`${Dw}/me/player/play?device_id=${e}`,{method:"PUT",headers:{Authorization:`Bearer ${n}`,"Content-Type":"application/json"},body:JSON.stringify({context_uri:`spotify:playlist:${Vg}`,offset:{uri:t}})});if(!i.ok&&i.status!==204)throw new Error(`Falha ao iniciar a reprodução no Spotify (${await Uw(i)}).`)}const ly="https://sdk.scdn.co/spotify-player.js";let Nc=null;function uI(){return window.Spotify?Promise.resolve():Nc||(Nc=new Promise(n=>{const e=window.onSpotifyWebPlaybackSDKReady;if(window.onSpotifyWebPlaybackSDKReady=()=>{e==null||e(),n()},document.querySelector(`script[src="${ly}"]`))return;const t=document.createElement("script");t.src=ly,t.async=!0,document.body.appendChild(t)}),Nc)}const cI=1e4;function fI(){const[n,e]=Ie.useState("checking"),[t,i]=Ie.useState(null),[r,s]=Ie.useState([]),[o,a]=Ie.useState(null),[l,u]=Ie.useState(!1),[c,h]=Ie.useState({positionMs:0,durationMs:0,syncedAt:0}),f=Ie.useRef(null),p=Ie.useRef(null),m=Ie.useRef([]),x=Ie.useRef(null);Ie.useEffect(()=>{if(!eI()){e("unconfigured");return}let y=!1;return(async()=>{try{await sI()}catch(C){y||i(C instanceof Error?C.message:String(C))}const M=await Zd();if(y)return;if(!M){e("logged_out");return}e("connecting");try{const C=await aI(M);if(y)return;m.current=C,s(C)}catch(C){y||(i(C instanceof Error?C.message:String(C)),e("unavailable"));return}if(await uI(),y)return;const R=new window.Spotify.Player({name:"Discoteca — Vinyl Jukebox",getOAuthToken:C=>{Zd().then(N=>C(N??""))},volume:.7});f.current=R;const T=window.setTimeout(()=>{!y&&p.current===null&&(i("O player do Spotify não respondeu neste navegador."),e("unavailable"))},cI);R.addListener("ready",({device_id:C})=>{y||(p.current=C,window.clearTimeout(T),e("ready"))}),R.addListener("not_ready",()=>{p.current=null}),R.addListener("player_state_changed",C=>{y||!C||(u(!C.paused),h({positionMs:C.position,durationMs:C.duration,syncedAt:performance.now()}),x.current=C.track_window.current_track.uri,a(x.current))}),R.addListener("initialization_error",({message:C})=>{y||(i(C),e("unavailable"))}),R.addListener("authentication_error",({message:C})=>{y||(i(C),e("unavailable"))}),R.addListener("account_error",({message:C})=>{y||(i("É preciso Spotify Premium para tocar no navegador: "+C),e("unavailable"))}),await R.connect()})(),()=>{var M;y=!0,(M=f.current)==null||M.disconnect(),f.current=null}},[]);const _=Ie.useCallback(()=>{iI()},[]),d=Ie.useCallback(y=>{var R;(R=f.current)==null||R.activateElement();const g=m.current[y],M=p.current;!g||!M||Zd().then(T=>{T&&lI(T,M,g.uri).catch(C=>{i(C instanceof Error?C.message:String(C))})})},[]),v=Ie.useCallback(()=>{var y,g;if((y=f.current)==null||y.activateElement(),x.current===null){d(0);return}(g=f.current)==null||g.togglePlay()},[d]),S=Ie.useCallback(()=>{var y,g;if((y=f.current)==null||y.activateElement(),x.current===null){d(0);return}(g=f.current)==null||g.nextTrack()},[d]),w=Ie.useCallback(()=>{var y,g;if((y=f.current)==null||y.activateElement(),x.current===null){d(0);return}(g=f.current)==null||g.previousTrack()},[d]),E=Ie.useCallback(y=>{var g;(g=f.current)==null||g.setVolume(y)},[]);return{status:n,errorMessage:t,tracks:r,currentTrackUri:o,isPlaying:l,progress:c,login:_,playTrackAt:d,togglePlay:v,next:S,previous:w,setVolume:E}}const uy={sala:"Toque no globo, no piso, nas fotos ou na jukebox",fotos:"Toque numa foto para abrir ou arraste para mexer",perto:"Toque nas teclas ou nas etiquetas para escolher"},hI=5e3;function dI(){var g;const n=fI(),{tracks:e,isPlaying:t,currentTrackUri:i}=n,[r,s]=Ie.useState(XN),[o,a]=Ie.useState("sala"),[l,u]=Ie.useState(!1),[c,h]=Ie.useState(null),[f,p]=Ie.useState(null),[m,x]=Ie.useState([]),_=n.status==="ready",d=e.findIndex(M=>M.uri===i),v=d>=0?e[d]:null,S=e.length===0;_&&uy[o]&&!m.includes(o)&&(x([...m,o]),p(o)),Ie.useEffect(()=>{if(!f)return;const M=window.setTimeout(()=>p(null),hI);return()=>window.clearTimeout(M)},[f]);const w=M=>{YN(M),s(M),u(!1)};let E="Escolha uma música",y=e.length===1?"1 música na jukebox":`${e.length} músicas na jukebox`;return S?(E="Nenhuma música por aqui",y="Adicione músicas à playlist no Spotify"):v&&(E=v.name,y=`${Eg(d)} · ${v.artist}`),oe.jsxs("div",{className:"app","data-theme":r,"data-view":_?o:"entrada",children:[oe.jsx(ED,{theme:r,view:o,energy:_?t?1:0:.4,unlocked:_,tracks:e,index:d,onView:M=>_&&a(M),onOpenPhoto:(M,R,T)=>h({index:M,from:R,aspect:T}),onPlayTrack:n.playTrackAt,onTogglePlay:n.togglePlay}),oe.jsx("div",{className:"shade"}),_?oe.jsxs(oe.Fragment,{children:[o!=="sala"&&oe.jsx("button",{className:"icon-btn corner-left",onClick:()=>a(o==="perto"?"musicas":"sala"),"aria-label":"Voltar",children:oe.jsx(g2,{size:20})}),o==="musicas"&&!S&&oe.jsx($N,{tracks:e,index:d,isPlaying:t,onPlay:n.playTrackAt}),f===o&&!c&&!l&&oe.jsx("p",{className:"hint",children:uy[o]}),oe.jsxs("footer",{className:"player",children:[oe.jsxs("div",{className:"controls",children:[oe.jsx("button",{className:"icon-btn",onClick:n.previous,disabled:S,"aria-label":"Faixa anterior",children:oe.jsx(E2,{size:18,fill:"currentColor"})}),oe.jsx("button",{className:"icon-btn play-btn",onClick:n.togglePlay,disabled:S,"aria-label":t?"Pausar":"Tocar",children:t?oe.jsx(M2,{size:20,fill:"currentColor"}):oe.jsx(w2,{size:20,fill:"currentColor",style:{marginLeft:2}})}),oe.jsx("button",{className:"icon-btn",onClick:n.next,disabled:S,"aria-label":"Próxima faixa",children:oe.jsx(T2,{size:18,fill:"currentColor"})})]}),oe.jsxs("div",{className:"now",children:[oe.jsx("strong",{children:E},E),oe.jsx("span",{children:y}),oe.jsx(KN,{progress:n.progress,isPlaying:t})]})]}),oe.jsxs("nav",{className:"places","aria-label":"Lugares da sala",children:[oe.jsxs("button",{className:"place","aria-pressed":o==="fotos",onClick:()=>a(o==="fotos"?"sala":"fotos"),children:[oe.jsx(x2,{size:18})," Fotos"]}),oe.jsxs("button",{className:"place","aria-pressed":o==="musicas"||o==="perto",onClick:()=>a(o==="musicas"||o==="perto"?"sala":"musicas"),children:[oe.jsx(y2,{size:18})," Músicas"]})]})]}):oe.jsxs("main",{className:"gate",children:[oe.jsx("h1",{children:"Discoteca"}),n.status==="unconfigured"?oe.jsxs("p",{children:["Configure ",oe.jsx("code",{children:"SPOTIFY_CLIENT_ID"})," e ",oe.jsx("code",{children:"SPOTIFY_PLAYLIST_ID"})," em ",oe.jsx("code",{children:"src/lib/spotify/config.ts"}),"."]}):n.status==="logged_out"?oe.jsxs(oe.Fragment,{children:[oe.jsx("p",{children:"Conecte seu Spotify para ligar a jukebox e acender as fotos."}),oe.jsx("button",{className:"gate-btn",onClick:n.login,children:"Conectar Spotify"})]}):n.status==="unavailable"?oe.jsxs(oe.Fragment,{children:[oe.jsxs("p",{children:["Não foi possível ativar o Spotify neste navegador",n.errorMessage?`: ${n.errorMessage}`:".",!((g=n.errorMessage)!=null&&g.includes("faixas da playlist"))&&" Para tocar no navegador, a conta precisa ser Premium."]}),oe.jsx("button",{className:"gate-btn",onClick:()=>window.location.reload(),children:"Tentar novamente"})]}):oe.jsx("p",{children:"Ligando a jukebox…"})]}),!l&&oe.jsx("button",{className:"icon-btn corner",onClick:()=>u(!0),"aria-label":"Escolher ambiente",children:oe.jsx(S2,{size:19})}),l&&oe.jsx(qN,{theme:r,onPick:w,onClose:()=>u(!1)}),c&&oe.jsx(WN,{photos:LM,opened:c,onClosed:()=>h(null)}),oe.jsxs("div",{className:"orientation-warning",children:[oe.jsxs("svg",{width:"60",height:"60",viewBox:"0 0 24 24",fill:"none",stroke:"var(--accent)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[oe.jsx("rect",{x:"5",y:"2",width:"14",height:"20",rx:"2"}),oe.jsx("path",{d:"M12 18h.01"})]}),oe.jsx("h2",{children:"Gire o celular"}),oe.jsx("p",{children:"A discoteca foi montada na horizontal. Vire seu iPhone de lado para entrar."})]})]})}MS(document.getElementById("root")).render(oe.jsx(Ie.StrictMode,{children:oe.jsx(dI,{})}));
