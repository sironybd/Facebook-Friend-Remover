var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=(e=>typeof require<`u`?require:typeof Proxy<`u`?new Proxy(e,{get:(e,t)=>(typeof require<`u`?require:e)[t]}):e)(function(e){if(typeof require<`u`)return require.apply(this,arguments);throw Error('Calling `require` for "'+e+"\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.")});(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var u=o((e=>{(function(){function t(){if(x=!1,w){var t=e.unstable_now();D=t;var n=!0;try{e:{y=!1,b&&(b=!1,S(T),T=-1),v=!0;var a=_;try{t:{for(o(t),g=r(p);g!==null&&!(g.expirationTime>t&&c());){var u=g.callback;if(typeof u==`function`){g.callback=null,_=g.priorityLevel;var d=u(g.expirationTime<=t);if(t=e.unstable_now(),typeof d==`function`){g.callback=d,o(t),n=!0;break t}g===r(p)&&i(p),o(t)}else i(p);g=r(p)}if(g!==null)n=!0;else{var f=r(m);f!==null&&l(s,f.startTime-t),n=!1}}break e}finally{g=null,_=a,v=!1}n=void 0}}finally{n?O():w=!1}}}function n(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,i=e[r];if(0<a(i,t))e[r]=t,e[n]=i,n=r;else break}}function r(e){return e.length===0?null:e[0]}function i(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,i=e.length,o=i>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>a(c,n))l<i&&0>a(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<i&&0>a(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function a(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}function o(e){for(var t=r(m);t!==null;){if(t.callback===null)i(m);else if(t.startTime<=e)i(m),t.sortIndex=t.expirationTime,n(p,t);else break;t=r(m)}}function s(e){if(b=!1,o(e),!y){if(r(p)!==null)y=!0,w||(w=!0,O());else{var t=r(m);t!==null&&l(s,t.startTime-e)}}}function c(){return x?!0:!(e.unstable_now()-D<E)}function l(t,n){T=ee(function(){t(e.unstable_now())},n)}if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart==`function`&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()),e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var u=performance;e.unstable_now=function(){return u.now()}}else{var d=Date,f=d.now();e.unstable_now=function(){return d.now()-f}}var p=[],m=[],h=1,g=null,_=3,v=!1,y=!1,b=!1,x=!1,ee=typeof setTimeout==`function`?setTimeout:null,S=typeof clearTimeout==`function`?clearTimeout:null,C=typeof setImmediate<`u`?setImmediate:null,w=!1,T=-1,E=5,D=-1;if(typeof C==`function`)var O=function(){C(t)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,te=k.port2;k.port1.onmessage=t,O=function(){te.postMessage(null)}}else O=function(){ee(t,0)};e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):E=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return _},e.unstable_next=function(e){switch(_){case 1:case 2:case 3:var t=3;break;default:t=_}var n=_;_=t;try{return e()}finally{_=n}},e.unstable_requestPaint=function(){x=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=_;_=e;try{return t()}finally{_=n}},e.unstable_scheduleCallback=function(t,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,t){case 1:var c=-1;break;case 2:c=250;break;case 5:c=0x3fffffff;break;case 4:c=1e4;break;default:c=5e3}return c=a+c,t={id:h++,callback:i,priorityLevel:t,startTime:a,expirationTime:c,sortIndex:-1},a>o?(t.sortIndex=a,n(m,t),r(p)===null&&t===r(m)&&(b?(S(T),T=-1):b=!0,l(s,a-o))):(t.sortIndex=c,n(p,t),y||v||(y=!0,w||(w=!0,O()))),t},e.unstable_shouldYield=c,e.unstable_wrapCallback=function(e){var t=_;return function(){var n=_;_=t;try{return e.apply(this,arguments)}finally{_=n}}},typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop==`function`&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())})()})),d=o(((e,t)=>{t.exports=u()})),f=o(((e,t)=>{(function(){function n(e,t){Object.defineProperty(i.prototype,e,{get:function(){console.warn(`%s(...) is deprecated in plain JavaScript React classes. %s`,t[0],t[1])}})}function r(e,t){e=(e=e.constructor)&&(e.displayName||e.name)||`ReactClass`;var n=e+`.`+t;ue[n]||(console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",t,e),ue[n]=!0)}function i(e,t,n){this.props=e,this.context=t,this.refs=pe,this.updater=n||de}function a(){}function o(e,t,n){this.props=e,this.context=t,this.refs=pe,this.updater=n||de}function s(){}function c(e){return``+e}function l(e){try{c(e);var t=!1}catch{t=!0}if(t){t=console;var n=t.error,r=typeof Symbol==`function`&&Symbol.toStringTag&&e[Symbol.toStringTag]||e.constructor.name||`Object`;return n.call(t,`The provided key is an unsupported type %s. This value must be coerced to a string before using it here.`,r),c(e)}}function u(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ge?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case j:return`Fragment`;case N:return`Profiler`;case M:return`StrictMode`;case I:return`Suspense`;case ae:return`SuspenseList`;case se:return`Activity`;case ce:return`ViewTransition`}if(typeof e==`object`)switch(typeof e.tag==`number`&&console.error(`Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.`),e.$$typeof){case re:return`Portal`;case F:return e.displayName||`Context`;case P:return(e._context.displayName||`Context`)+`.Consumer`;case ie:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case oe:return(t=e.displayName||null)===null?u(e.type)||`Memo`:t;case L:t=e._payload,e=e._init;try{return u(e(t))}catch{}}return null}function d(e){if(e===j)return`<>`;if(typeof e==`object`&&e&&e.$$typeof===L)return`<...>`;try{var t=u(e);return t?`<`+t+`>`:`<...>`}catch{return`<...>`}}function f(){var e=R.A;return e===null?null:e.getOwner()}function p(){return Error(`react-stack-top-frame`)}function m(e){if(_e.call(e,`key`)){var t=Object.getOwnPropertyDescriptor(e,`key`).get;if(t&&t.isReactWarning)return!1}return e.key!==void 0}function h(){var e=u(this.type);return xe[e]||(xe[e]=!0,console.error(`Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.`)),(e=this.props.ref)===void 0?null:e}function g(e,t,n,r,i,a){var o=n.ref;return e={$$typeof:ne,type:e,key:t,props:n,_owner:r},(o===void 0?null:o)===null?Object.defineProperty(e,"ref",{enumerable:!1,value:null}):Object.defineProperty(e,"ref",{enumerable:!1,get:h}),e._store={},Object.defineProperty(e._store,"validated",{configurable:!1,enumerable:!1,writable:!0,value:0}),Object.defineProperty(e,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),Object.defineProperty(e,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:i}),Object.defineProperty(e,"_debugTask",{configurable:!1,enumerable:!1,writable:!0,value:a}),Object.freeze&&(Object.freeze(e.props),Object.freeze(e)),e}function _(e){v(e)?e._store&&(e._store.validated=1):typeof e==`object`&&e&&e.$$typeof===L&&(e._payload.status===`fulfilled`?v(e._payload.value)&&e._payload.value._store&&(e._payload.value._store.validated=1):e._store&&(e._store.validated=1))}function v(e){return typeof e==`object`&&!!e&&e.$$typeof===ne}function y(e,t){return typeof e==`object`&&e&&e.key!=null?(l(e.key),function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key)):t.toString(36)}function b(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(s,s):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function x(e,t,n,r,i){var a=typeof e;(a===`undefined`||a===`boolean`)&&(e=null);var o=!1;if(e===null)o=!0;else switch(a){case`bigint`:case`string`:case`number`:o=!0;break;case`object`:switch(e.$$typeof){case ne:case re:o=!0;break;case L:return o=e._init,x(o(e._payload),t,n,r,i)}}if(o){o=e,i=i(o);var s=r===``?`.`+y(o,0):r;return he(i)?(n=``,s!=null&&(n=s.replace(we,`$&/`)+`/`),x(i,t,n,``,function(e){return e})):i!=null&&(v(i)&&(i.key!=null&&(o&&o.key===i.key||l(i.key)),n=function(e,t){return t=g(e.type,t,e.props,e._owner,e._debugStack,e._debugTask),e._store&&(t._store.validated=e._store.validated),t}(i,n+(i.key==null||o&&o.key===i.key?``:(``+i.key).replace(we,`$&/`)+`/`)+s),r!==``&&o!=null&&v(o)&&o.key==null&&o._store&&!o._store.validated&&(n._store.validated=2),i=n),t.push(i)),1}if(o=0,s=r===``?`.`:r+`:`,he(e))for(var c=0;c<e.length;c++)r=e[c],a=s+y(r,c),o+=x(r,t,n,a,i);else if(typeof(c=function(e){return typeof e!=`object`||!e?null:typeof(e=le&&e[le]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(c===e.entries&&(Ce||console.warn(`Using Maps as children is not supported. Use an array of keyed ReactElements instead.`),Ce=!0),e=c.call(e),c=0;!(r=e.next()).done;)r=r.value,a=s+y(r,c++),o+=x(r,t,n,a,i);else if(a===`object`){if(typeof e.then==`function`)return x(b(e),t,n,r,i);throw t=String(e),Error(`Objects are not valid as a React child (found: `+(t===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:t)+`). If you meant to render a collection of children, use an array instead.`)}return o}function ee(e,t,n){if(e==null)return e;var r=[],i=0;return x(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function S(e){if(e._status===-1){var t=null,n=null,r=e._ioInfo;r!=null&&(r.start=r.end=performance.now(),r.value=new Promise(function(e,r){t=e,n=r})),r=e._result;var i=r();if(i.then(function(n){if(e._status===0||e._status===-1){e._status=1,e._result=n;var r=e._ioInfo;if(r!=null){r.end=performance.now();var a=n?.default;t(a),r.value.status=`fulfilled`,r.value.value=a}i.status===void 0&&(i.status=`fulfilled`,i.value=n)}},function(t){if(e._status===0||e._status===-1){e._status=2,e._result=t;var r=e._ioInfo;r!=null&&(r.end=performance.now(),r.value.then(s,s),n(t),r.value.status=`rejected`,r.value.reason=t),i.status===void 0&&(i.status=`rejected`,i.reason=t)}}),(r=e._ioInfo)!=null){var a=i.displayName;typeof a==`string`&&(r.name=a)}e._status===-1&&(e._status=0,e._result=i)}if(e._status===1)return(r=e._result)===void 0&&console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`,r),`default`in r||console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`,r),r.default;throw e._result}function C(){var e=R.H;return e===null&&console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`),e}function w(){R.asyncTransitions--}function T(e){var t=R.T,n={};n.types=t===null?null:t.types,n._updatedFibers=new Set,R.T=n;try{var r=e(),i=R.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&(R.asyncTransitions++,r.then(w,w),r.then(s,Te))}catch(e){Te(e)}finally{t===null&&n._updatedFibers&&(e=n._updatedFibers.size,n._updatedFibers.clear(),10<e&&console.warn(`Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.`)),t!==null&&n.types!==null&&(t.types!==null&&t.types!==n.types&&console.error(`We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React.`),t.types=n.types),R.T=t}}function E(e){var t=R.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else R.asyncTransitions===0&&console.error("addTransitionType can only be called inside a `startTransition()` callback. It must be associated with a specific Transition."),T(E.bind(null,e))}function D(e){if(et===null)try{var n=(`require`+Math.random()).slice(0,7);et=(t&&t[n]).call(t,`timers`).setImmediate}catch{et=function(e){!1===Ee&&(Ee=!0,typeof MessageChannel>`u`&&console.error(`This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning.`));var t=new MessageChannel;t.port1.onmessage=e,t.port2.postMessage(void 0)}}return et(e)}function O(e){return 1<e.length&&typeof AggregateError==`function`?AggregateError(e):e[0]}function k(e,t){t!==tt-1&&console.error(`You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. `),tt=t}function te(e,t,n){var r=R.actQueue;if(r!==null){if(r.length!==0)try{A(r),D(function(){return te(e,t,n)});return}catch(e){R.thrownErrors.push(e)}else R.actQueue=null}0<R.thrownErrors.length?(r=O(R.thrownErrors),R.thrownErrors.length=0,n(r)):t(e)}function A(e){if(!rt){rt=!0;var t=0;try{for(;t<e.length;t++){var n=e[t];do{R.didUsePromise=!1;var r=n(!1);if(r!==null){if(R.didUsePromise){e[t]=n,e.splice(0,t);return}n=r}else break}while(1)}e.length=0}catch(n){e.splice(0,t+1),R.thrownErrors.push(n)}finally{rt=!1}}}typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart==`function`&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());var ne=Symbol.for(`react.transitional.element`),re=Symbol.for(`react.portal`),j=Symbol.for(`react.fragment`),M=Symbol.for(`react.strict_mode`),N=Symbol.for(`react.profiler`),P=Symbol.for(`react.consumer`),F=Symbol.for(`react.context`),ie=Symbol.for(`react.forward_ref`),I=Symbol.for(`react.suspense`),ae=Symbol.for(`react.suspense_list`),oe=Symbol.for(`react.memo`),L=Symbol.for(`react.lazy`),se=Symbol.for(`react.activity`),ce=Symbol.for(`react.view_transition`),le=Symbol.iterator,ue={},de={isMounted:function(){return!1},enqueueForceUpdate:function(e){r(e,`forceUpdate`)},enqueueReplaceState:function(e){r(e,`replaceState`)},enqueueSetState:function(e){r(e,`setState`)}},fe=Object.assign,pe={};Object.freeze(pe),i.prototype.isReactComponent={},i.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},i.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};var me={isMounted:[`isMounted`,`Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks.`],replaceState:[`replaceState`,`Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236).`]};for(at in me)me.hasOwnProperty(at)&&n(at,me[at]);a.prototype=i.prototype,me=o.prototype=new a,me.constructor=o,fe(me,i.prototype),me.isPureReactComponent=!0;var he=Array.isArray,ge=Symbol.for(`react.client.reference`),R={H:null,A:null,T:null,S:null,actQueue:null,asyncTransitions:0,isBatchingLegacy:!1,didScheduleLegacyUpdate:!1,didUsePromise:!1,thrownErrors:[],getCurrentStack:null,recentlyCreatedOwnerStacks:0},_e=Object.prototype.hasOwnProperty,ve=console.createTask?console.createTask:function(){return null};me={react_stack_bottom_frame:function(e){return e()}};var ye,be,xe={},Se=me.react_stack_bottom_frame.bind(me,p)(),z=ve(d(p)),Ce=!1,we=/\/+/g,Te=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ee=!1,et=null,tt=0,nt=!1,rt=!1,it=typeof queueMicrotask==`function`?function(e){queueMicrotask(function(){return queueMicrotask(e)})}:D;me=Object.freeze({__proto__:null,c:function(e){return C().useMemoCache(e)}});var at={map:ee,forEach:function(e,t,n){ee(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ee(e,function(){t++}),t},toArray:function(e){return ee(e,function(e){return e})||[]},only:function(e){if(!v(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=se,e.Children=at,e.Component=i,e.Fragment=j,e.Profiler=N,e.PureComponent=o,e.StrictMode=M,e.Suspense=I,e.ViewTransition=ce,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=R,e.__COMPILER_RUNTIME=me,e.act=function(e){var t=R.actQueue,n=tt;tt++;var r=R.actQueue=t===null?[]:t,i=!1;try{var a=e()}catch(e){R.thrownErrors.push(e)}if(0<R.thrownErrors.length)throw k(t,n),e=O(R.thrownErrors),R.thrownErrors.length=0,e;if(typeof a==`object`&&a&&typeof a.then==`function`){var o=a;return it(function(){i||nt||(nt=!0,console.error(`You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);`))}),{then:function(e,a){i=!0,o.then(function(i){if(k(t,n),n===0){try{A(r),D(function(){return te(i,e,a)})}catch(e){R.thrownErrors.push(e)}if(0<R.thrownErrors.length){var o=O(R.thrownErrors);R.thrownErrors.length=0,a(o)}}else e(i)},function(e){k(t,n),0<R.thrownErrors.length&&(e=O(R.thrownErrors),R.thrownErrors.length=0),a(e)})}}}var s=a;if(k(t,n),n===0&&(A(r),r.length!==0&&it(function(){i||nt||(nt=!0,console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"))}),R.actQueue=null),0<R.thrownErrors.length)throw e=O(R.thrownErrors),R.thrownErrors.length=0,e;return{then:function(e,t){i=!0,n===0?(R.actQueue=r,D(function(){return te(s,e,t)})):e(s)}}},e.addTransitionType=E,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.captureOwnerStack=function(){var e=R.getCurrentStack;return e===null?null:e()},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=fe({},e.props),i=e.key,a=e._owner;if(t!=null){var o;e:{if(_e.call(t,`ref`)&&(o=Object.getOwnPropertyDescriptor(t,`ref`).get)&&o.isReactWarning){o=!1;break e}o=t.ref!==void 0}for(s in o&&(a=f()),m(t)&&(l(t.key),i=``+t.key),t)!_e.call(t,s)||s===`key`||s===`__self`||s===`__source`||s===`ref`&&t.ref===void 0||(r[s]=t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){o=Array(s);for(var c=0;c<s;c++)o[c]=arguments[c+2];r.children=o}for(r=g(e.type,i,r,a,e._debugStack,e._debugTask),i=2;i<arguments.length;i++)_(arguments[i]);return r},e.createContext=function(e){return e={$$typeof:F,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:P,_context:e},e._currentRenderer=null,e._currentRenderer2=null,e},e.createElement=function(e,t,n){for(var r=2;r<arguments.length;r++)_(arguments[r]);var i;r={};var a=null;if(t!=null)for(i in be||!(`__self`in t)||`key`in t||(be=!0,console.warn(`Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform`)),m(t)&&(l(t.key),a=``+t.key),t)_e.call(t,i)&&i!==`key`&&i!==`__self`&&i!==`__source`&&(r[i]=t[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];Object.freeze&&Object.freeze(s),r.children=s}if(e&&e.defaultProps)for(i in o=e.defaultProps)r[i]===void 0&&(r[i]=o[i]);return a&&function(e,t){function n(){ye||(ye=!0,console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",t))}n.isReactWarning=!0,Object.defineProperty(e,"key",{get:n,configurable:!0})}(r,typeof e==`function`?e.displayName||e.name||`Unknown`:e),(i=1e4>R.recentlyCreatedOwnerStacks++)?(s=Error.stackTraceLimit,Error.stackTraceLimit=10,o=Error(`react-stack-top-frame`),Error.stackTraceLimit=s):o=Se,g(e,a,r,f(),o,i?ve(d(e)):z)},e.createRef=function(){var e={current:null};return Object.seal(e),e},e.forwardRef=function(e){e!=null&&e.$$typeof===oe?console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."):typeof e==`function`?e.length!==0&&e.length!==2&&console.error(`forwardRef render functions accept exactly two parameters: props and ref. %s`,e.length===1?`Did you forget to use the ref parameter?`:`Any additional parameter will be undefined.`):console.error(`forwardRef requires a render function but was given %s.`,e===null?`null`:typeof e),e!=null&&e.defaultProps!=null&&console.error(`forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?`);var t={$$typeof:ie,render:e},n;return Object.defineProperty(t,"displayName",{enumerable:!1,configurable:!0,get:function(){return n},set:function(t){n=t,e.name||e.displayName||(Object.defineProperty(e,"name",{value:t}),e.displayName=t)}}),t},e.isValidElement=v,e.lazy=function(e){e={_status:-1,_result:e};var t={$$typeof:L,_payload:e,_init:S},n={name:`lazy`,start:-1,end:-1,value:null,owner:null,debugStack:Error(`react-stack-top-frame`),debugTask:console.createTask?console.createTask(`lazy()`):null};return e._ioInfo=n,t._debugInfo=[{awaited:n}],t},e.memo=function(e,t){e??console.error(`memo: The first argument must be a component. Instead received: %s`,e===null?`null`:typeof e),t={$$typeof:oe,type:e,compare:t===void 0?null:t};var n;return Object.defineProperty(t,"displayName",{enumerable:!1,configurable:!0,get:function(){return n},set:function(t){n=t,e.name||e.displayName||(Object.defineProperty(e,"name",{value:t}),e.displayName=t)}}),t},e.startTransition=T,e.unstable_useCacheRefresh=function(){return C().useCacheRefresh()},e.use=function(e){return C().use(e)},e.useActionState=function(e,t,n){return C().useActionState(e,t,n)},e.useCallback=function(e,t){return C().useCallback(e,t)},e.useContext=function(e){var t=C();return e.$$typeof===P&&console.error(`Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?`),t.useContext(e)},e.useDebugValue=function(e,t){return C().useDebugValue(e,t)},e.useDeferredValue=function(e,t){return C().useDeferredValue(e,t)},e.useEffect=function(e,t){return e??console.warn(`React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?`),C().useEffect(e,t)},e.useEffectEvent=function(e){return C().useEffectEvent(e)},e.useId=function(){return C().useId()},e.useImperativeHandle=function(e,t,n){return C().useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return e??console.warn(`React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?`),C().useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return e??console.warn(`React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?`),C().useLayoutEffect(e,t)},e.useMemo=function(e,t){return C().useMemo(e,t)},e.useOptimistic=function(e,t){return C().useOptimistic(e,t)},e.useReducer=function(e,t,n){return C().useReducer(e,t,n)},e.useRef=function(e){return C().useRef(e)},e.useState=function(e){return C().useState(e)},e.useSyncExternalStore=function(e,t,n){return C().useSyncExternalStore(e,t,n)},e.useTransition=function(){return C().useTransition()},e.version=`19.3.1`,typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop==`function`&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())})()})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{(function(){function t(){}function n(e){return``+e}function r(e,t,r){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;if(i==null)i=null;else if(i===f)i=f;else{try{n(i);var a=!1}catch{a=!0}a&&(console.error(`The provided key is an unsupported type %s. This value must be coerced to a string before using it here.`,typeof Symbol==`function`&&Symbol.toStringTag&&i[Symbol.toStringTag]||i.constructor.name||`Object`),n(i)),i=``+i}return{$$typeof:u,key:i,children:e,containerInfo:t,implementation:r}}function i(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}function a(e){return e===null?"`null`":e===void 0?"`undefined`":e===``?`an empty string`:`something with type "`+typeof e+`"`}function o(e){return e===null?"`null`":e===void 0?"`undefined`":e===``?`an empty string`:typeof e==`string`?JSON.stringify(e):typeof e==`number`?"`"+e+"`":`something with type "`+typeof e+`"`}function s(){var e=m.H;return e===null&&console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`),e}typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart==`function`&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());var c=p(),l={d:{f:t,r:function(){throw Error(`Invalid form element. requestFormReset must be passed a form that was rendered by React.`)},D:t,C:t,L:t,m:t,X:t,S:t,M:t},p:0,findDOMNode:null},u=Symbol.for(`react.portal`),d=Symbol.for(`react.recoverable`),f=Symbol.for(`react.optimistic_key`),m=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;typeof Map==`function`&&Map.prototype!=null&&typeof Map.prototype.forEach==`function`&&typeof Set==`function`&&Set.prototype!=null&&typeof Set.prototype.clear==`function`&&typeof Set.prototype.forEach==`function`||console.error(`React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills`),e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=l,e.browser=function(e){return{$$typeof:d,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(`Target container is not a DOM element.`);return r(e,t,null,n)},e.flushSync=function(e){var t=m.T,n=l.p;try{if(m.T=null,l.p=2,e)return e()}finally{m.T=t,l.p=n,l.d.f()&&console.error(`flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.`)}},e.preconnect=function(e,t){typeof e==`string`&&e?t!=null&&typeof t!=`object`?console.error("ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.",o(t)):t!=null&&typeof t.crossOrigin!=`string`&&console.error("ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.",a(t.crossOrigin)):console.error("ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",a(e)),typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,l.d.C(e,t))},e.prefetchDNS=function(e){if(typeof e!=`string`||!e)console.error("ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",a(e));else if(1<arguments.length){var t=arguments[1];typeof t==`object`&&t.hasOwnProperty(`crossOrigin`)?console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",o(t)):console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",o(t))}typeof e==`string`&&l.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&e?typeof t!=`object`||!t?console.error("ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.",o(t)):t.as!==`style`&&t.as!==`script`&&console.error('ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are "style" and "script".',o(t.as)):console.error("ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",a(e)),typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=i(n,t.crossOrigin),s=typeof t.integrity==`string`?t.integrity:void 0,c=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?l.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:s,fetchPriority:c}):n===`script`&&l.d.X(e,{crossOrigin:r,integrity:s,fetchPriority:c,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){var n=``;typeof e==`string`&&e||(n+=" The `href` argument encountered was "+a(e)+`.`),t!==void 0&&typeof t!=`object`?n+=" The `options` argument encountered was "+a(t)+`.`:t&&`as`in t&&t.as!==`script`&&(n+=" The `as` option encountered was "+o(t.as)+`.`),n?console.error("ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s",n):(n=t&&typeof t.as==`string`?t.as:`script`)===`script`||(n=o(n),console.error('ReactDOM.preinitModule(): Currently the only supported "as" type for this function is "script" but received "%s" instead. This warning was generated for `href` "%s". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)',n,e)),typeof e==`string`&&(typeof t==`object`&&t?(t.as==null||t.as===`script`)&&(n=i(t.as,t.crossOrigin),l.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})):t??l.d.M(e))},e.preload=function(e,t){var n=``;if(typeof e==`string`&&e||(n+=" The `href` argument encountered was "+a(e)+`.`),typeof t!=`object`||!t?n+=" The `options` argument encountered was "+a(t)+`.`:typeof t.as==`string`&&t.as||(n+=" The `as` option encountered was "+a(t.as)+`.`),n&&console.error('ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel="preload" as="..." />` tag.%s',n),typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){n=t.as;var r=i(n,t.crossOrigin);l.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){var n=``;typeof e==`string`&&e||(n+=" The `href` argument encountered was "+a(e)+`.`),t!==void 0&&typeof t!=`object`?n+=" The `options` argument encountered was "+a(t)+`.`:t&&`as`in t&&typeof t.as!=`string`&&(n+=" The `as` option encountered was "+a(t.as)+`.`),n&&console.error('ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel="modulepreload" as="..." />` tag.%s',n),typeof e==`string`&&(t?(n=i(t.as,t.crossOrigin),l.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})):l.d.m(e))},e.requestFormReset=function(e){l.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s().useFormState(e,t,n)},e.useFormStatus=function(){return s().useHostTransitionStatus()},e.version=`19.3.1`,typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop==`function`&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())})()})),h=o(((e,t)=>{t.exports=m()})),g=o((e=>{(function(){function t(e,t){for(e=e.memoizedState;e!==null&&0<t;)e=e.next,t--;return e}function n(e,t,r,i){if(r>=t.length)return i;var a=t[r],o=o5(e)?e.slice():V({},e);return o[a]=n(e[a],t,r+1,i),o}function r(e,t,n){if(t.length!==n.length)console.warn(`copyWithRename() expects paths of the same length`);else{for(var r=0;r<n.length-1;r++)if(t[r]!==n[r]){console.warn(`copyWithRename() expects paths to be the same except for the deepest key`);return}return i(e,t,n,0)}}function i(e,t,n,r){var a=t[r],o=o5(e)?e.slice():V({},e);return r+1===t.length?(o[n[r]]=o[a],o5(o)?o.splice(a,1):delete o[a]):o[a]=i(e[a],t,n,r+1),o}function a(e,t,n){var r=t[n],i=o5(e)?e.slice():V({},e);return n+1===t.length?(o5(i)?i.splice(r,1):delete i[r],i):(i[r]=a(e[r],t,n+1),i)}function o(){return!1}function s(){return null}function c(){console.error(`Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks`)}function l(){console.error(`Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().`)}function u(){}function f(){}function m(e){var t=[];return e.forEach(function(e){t.push(e)}),t.sort().join(`, `)}function g(e,t,n,r){return new wo(e,t,n,r)}function _(e,t){e.context===EE&&(l8(e.current,2,t,e,null,null),w0())}function v(e,t){if(eD!==null){var n=t.staleFamilies;t=t.updatedFamilies,ty(),Co(e.current,t,n),w0()}}function y(e){eD=e}function b(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function x(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function ee(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function S(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function C(e){if(x(e)!==e)throw Error(`Unable to find node on an unmounted component.`)}function w(e){var t=e.alternate;if(!t){if((t=x(e))===null)throw Error(`Unable to find node on an unmounted component.`);return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if((r=i.return)!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return C(i),e;if(a===r)return C(i),t;a=a.sibling}throw Error(`Unable to find node on an unmounted component.`)}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,s=i.child;s;){if(s===n){o=!0,n=i,r=a;break}if(s===r){o=!0,r=i,n=a;break}s=s.sibling}if(!o){for(s=a.child;s;){if(s===n){o=!0,n=a,r=i;break}if(s===r){o=!0,r=a,n=i;break}s=s.sibling}if(!o)throw Error(`Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.`)}}if(n.alternate!==r)throw Error(`Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.`)}if(n.tag!==3)throw Error(`Unable to find node on an unmounted component.`);return n.stateNode.current===n?e:t}function T(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=T(e))!==null)return t;e=e.sibling}return null}function E(e,t,n,r,i){D(e.child,!1,t,n,r,i)}function D(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&D(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function O(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function k(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function te(e){var t=[null,null],n=O(e);return n===null||A(t,e,n.child,{foundSelf:!1}),t}function A(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&A(e,t,n.child,r))return!0;n=n.sibling}return!1}function ne(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(`Expected to find a host node. This is a bug in React.`)}}function re(e,t,n){return e===n||e===t&&(dx=e,!0)}function j(e,t,n){return e===n?(fx=e,!1):e===t&&(fx!==null&&(dx=e),!0)}function M(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function N(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}function P(e){return typeof e!=`object`||!e?null:typeof(e=i5&&e[i5]||e[`@@iterator`])==`function`?e:null}function F(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===a5?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case gx:return`Fragment`;case vx:return`Profiler`;case _x:return`StrictMode`;case Sx:return`Suspense`;case Cx:return`SuspenseList`;case Ex:return`Activity`;case n5:return`ViewTransition`}if(typeof e==`object`)switch(typeof e.tag==`number`&&console.error(`Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.`),e.$$typeof){case hx:return`Portal`;case bx:return e.displayName||`Context`;case yx:return(e._context.displayName||`Context`)+`.Consumer`;case xx:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case wx:return(t=e.displayName||null)===null?F(e.type)||`Memo`:t;case Tx:t=e._payload,e=e._init;try{return F(e(t))}catch{}}return null}function ie(e){return typeof e.tag==`number`?I(e):typeof e.name==`string`?e.name:null}function I(e){var t=e.type;switch(e.tag){case 31:return`Activity`;case 24:return`Cache`;case 9:return(t._context.displayName||`Context`)+`.Consumer`;case 10:return t.displayName||`Context`;case 18:return`DehydratedFragment`;case 11:return e=t.render,e=e.displayName||e.name||``,t.displayName||(e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case 7:return`Fragment`;case 26:case 27:case 5:return t;case 4:return`Portal`;case 3:return`Root`;case 6:return`Text`;case 16:return F(t);case 8:return t===_x?`StrictMode`:`Mode`;case 22:if(e.return!==null)return I(e.return);break;case 12:return`Profiler`;case 21:return`Scope`;case 13:return`Suspense`;case 19:return`SuspenseList`;case 25:return`TracingMarker`;case 30:return`ViewTransition`;case 1:case 0:case 14:case 15:if(typeof t==`function`)return t.displayName||t.name||null;if(typeof t==`string`)return t;break;case 29:if((t=e._debugInfo)!=null){for(var n=t.length-1;0<=n;n--)if(typeof t[n].name==`string`)return t[n].name}if(e.return!==null)return I(e.return)}return null}function ae(e){return{current:e}}function oe(e,t){0>d5?console.error(`Unexpected pop.`):(t!==u5[d5]&&console.error(`Unexpected Fiber popped.`),e.current=l5[d5],l5[d5]=null,u5[d5]=null,d5--)}function L(e,t,n){d5++,l5[d5]=e.current,u5[d5]=n,e.current=t}function se(e){return e===null&&console.error(`Expected host context to exist. This error is likely caused by a bug in React. Please file an issue.`),e}function ce(e,t){L(m5,t,e),L(p5,e,e),L(f5,null,e);var n=t.nodeType;switch(n){case 9:case 11:n=n===9?`#document`:`#fragment`,t=(t=t.documentElement)&&(t=t.namespaceURI)?u4(t):oB;break;default:if(n=t.tagName,t=t.namespaceURI)t=u4(t),t=d4(t,n);else switch(n){case`svg`:t=sB;break;case`math`:t=cB;break;default:t=oB}}n=n.toLowerCase(),n=br(null,n),n={context:t,ancestorInfo:n},oe(f5,e),L(f5,n,e)}function le(e){oe(f5,e),oe(p5,e),oe(m5,e)}function ue(){return se(f5.current)}function de(e){var t=e.memoizedState;t!==null&&(hV._currentValue=t.memoizedState,L(h5,e,e)),t=se(f5.current);var n=e.type,r=d4(t.context,n);n=br(t.ancestorInfo,n),r={context:r,ancestorInfo:n},t!==r&&(L(p5,e,e),L(f5,r,e))}function fe(e){p5.current===e&&(oe(f5,e),oe(p5,e)),h5.current===e&&(oe(h5,e),hV._currentValue=mV)}function pe(){}function me(){if(g5===0){_5=console.log,v5=console.info,y5=console.warn,b5=console.error,x5=console.group,S5=console.groupCollapsed,C5=console.groupEnd;var e={configurable:!0,enumerable:!0,value:pe,writable:!0};Object.defineProperties(console,{info:e,log:e,warn:e,error:e,group:e,groupCollapsed:e,groupEnd:e})}g5++}function he(){if(--g5===0){var e={configurable:!0,enumerable:!0,writable:!0};Object.defineProperties(console,{log:V({},e,{value:_5}),info:V({},e,{value:v5}),warn:V({},e,{value:y5}),error:V({},e,{value:b5}),group:V({},e,{value:x5}),groupCollapsed:V({},e,{value:S5}),groupEnd:V({},e,{value:C5})})}0>g5&&console.error(`disabledDepth fell below zero. This is a bug in React. Please file an issue.`)}function ge(e){var t=Error.prepareStackTrace;if(Error.prepareStackTrace=void 0,e=e.stack,Error.prepareStackTrace=t,e.startsWith(`Error: react-stack-top-frame
`)&&(e=e.slice(29)),(t=e.indexOf(`
`))!==-1&&(e=e.slice(t+1)),(t=e.indexOf(`react_stack_bottom_frame`))!==-1&&(t=e.lastIndexOf(`
`,t)),t!==-1)e=e.slice(0,t);else return``;return e}function R(e){if(w5===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);w5=t&&t[1]||``,T5=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+w5+e+T5}function _e(e,t){if(!e||E5)return``;var n=e7.get(e);if(n!==void 0)return n;E5=!0,n=Error.prepareStackTrace,Error.prepareStackTrace=void 0;var r=null;r=H.H,H.H=null,me();try{var i={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,`name`);a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var o=i.DetermineComponentFrameRoot(),s=o[0],c=o[1];if(s&&c){var l=s.split(`
`),u=c.split(`
`);for(o=a=0;a<l.length&&!l[a].includes(`DetermineComponentFrameRoot`);)a++;for(;o<u.length&&!u[o].includes(`DetermineComponentFrameRoot`);)o++;if(a===l.length||o===u.length)for(a=l.length-1,o=u.length-1;1<=a&&0<=o&&l[a]!==u[o];)o--;for(;1<=a&&0<=o;a--,o--)if(l[a]!==u[o]){if(a!==1||o!==1)do if(a--,o--,0>o||l[a]!==u[o]){var d=`
`+l[a].replace(` at new `,` at `);return e.displayName&&d.includes(`<anonymous>`)&&(d=d.replace(`<anonymous>`,e.displayName)),typeof e==`function`&&e7.set(e,d),d}while(1<=a&&0<=o);break}}}finally{E5=!1,H.H=r,he(),Error.prepareStackTrace=n}return l=(l=e?e.displayName||e.name:``)?R(l):``,typeof e==`function`&&e7.set(e,l),l}function ve(e,t){switch(e.tag){case 26:case 27:case 5:return R(e.type);case 16:return R(`Lazy`);case 13:return e.child!==t&&t!==null?R(`Suspense Fallback`):R(`Suspense`);case 19:return R(`SuspenseList`);case 0:case 15:return _e(e.type,!1);case 11:return _e(e.type.render,!1);case 1:return _e(e.type,!0);case 31:return R(`Activity`);case 30:return R(`ViewTransition`);default:return``}}function ye(e){try{var t=``,n=null;do{t+=ve(e,n);var r=e._debugInfo;if(r)for(var i=r.length-1;0<=i;i--){var a=r[i];if(typeof a.name==`string`){var o=t;e:{var s=a.name,c=a.env,l=a.debugLocation;if(l!=null){var u=ge(l),d=u.lastIndexOf(`
`),f=d===-1?u:u.slice(d+1);if(f.indexOf(s)!==-1){var p=`
`+f;break e}}p=R(s+(c?` [`+c+`]`:``))}t=o+p}}n=e,e=e.return}while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}function be(e){return(e=e?e.displayName||e.name:``)?R(e):``}function xe(){if(t7===null)return null;var e=t7._debugOwner;return e==null?null:ie(e)}function Se(){if(t7===null)return``;var e=t7;try{var t=``;switch(e.tag===6&&(e=e.return),e.tag){case 26:case 27:case 5:t+=R(e.type);break;case 13:t+=R(`Suspense`);break;case 19:t+=R(`SuspenseList`);break;case 31:t+=R(`Activity`);break;case 30:t+=R(`ViewTransition`);break;case 0:case 15:case 1:e._debugOwner||t!==``||(t+=be(e.type));break;case 11:e._debugOwner||t!==``||(t+=be(e.type.render))}for(;e;)if(typeof e.tag==`number`){var n=e;e=n._debugOwner;var r=n._debugStack;if(e&&r){var i=ge(r);i!==``&&(t+=`
`+i)}}else if(e.debugStack!=null){var a=e.debugStack;(e=e.owner)&&a&&(t+=`
`+ge(a))}else break;var o=t}catch(e){o=`
Error generating stack: `+e.message+`
`+e.stack}return o}function z(e,t,n,r,i,a,o){var s=t7;Ce(e);try{return e!==null&&e._debugTask?e._debugTask.run(t.bind(null,n,r,i,a,o)):t(n,r,i,a,o)}finally{Ce(s)}throw Error(`runWithFiberInDEV should never be called in production. This is a bug in React.`)}function Ce(e){H.getCurrentStack=e===null?null:Se,n7=!1,t7=e}function we(e){return typeof Symbol==`function`&&Symbol.toStringTag&&e[Symbol.toStringTag]||e.constructor.name||`Object`}function Te(e){try{return Ee(e),!1}catch{return!0}}function Ee(e){return``+e}function et(e,t){if(Te(e))return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.",t,we(e)),Ee(e)}function tt(e,t){if(Te(e))return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.",t,we(e)),Ee(e)}function nt(e){if(Te(e))return console.error(`Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.`,we(e)),Ee(e)}function rt(e){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`)return!1;var t=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(t.isDisabled)return!0;if(!t.supportsFiber)return console.error(`The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools`),!0;try{_7=t.inject(e),v7=t}catch(e){console.error(`React instrumentation encountered an error: %o.`,e)}return!!t.checkDCE}function it(e){if(typeof h7==`function`&&g7(e),v7&&typeof v7.setStrictMode==`function`)try{v7.setStrictMode(_7,e)}catch(e){y7||(y7=!0,console.error(`React instrumentation encountered an error: %o`,e))}}function at(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return console.error(`Should have found matching lanes. This is a bug in React.`),e}}function ot(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=at(n)):i=at(o):i=at(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=at(n)):i=at(o):i=at(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function st(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ct(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-x7(n),i=1<<r;t|=e[r],n&=~i}return t}function lt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:case 0x8000000:case 268435456:case 536870912:case 0x40000000:return-1;default:return console.error(`Should have found matching lanes. This is a bug in React.`),-1}}function ut(){var e=E7;return!((E7<<=1)&62914560)&&(E7=4194304),e}function dt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ft(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-x7(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&mt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function mt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-x7(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function ht(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-x7(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function gt(e,t){var n=t&-t;return((n=n&42?1:_t(n))&(e.suspendedLanes|t))===0?n:0}function _t(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function vt(e,t,n){if(b7)for(e=e.pendingUpdatersLaneMap;0<n;){var r=31-x7(n),i=1<<r;e[r].add(t),n&=~i}}function yt(e,t){if(b7)for(var n=e.pendingUpdatersLaneMap,r=e.memoizedUpdaters;0<t;){var i=31-x7(t);e=1<<i,i=n[i],0<i.size&&(i.forEach(function(e){var t=e.alternate;t!==null&&r.has(t)||r.add(e)}),i.clear()),t&=~e}}function bt(e){return e&=-e,e9!==0&&e9<e?t9!==0&&t9<e?e&0x7ffffff?n9:r9:t9:e9}function xt(){var e=s5.p;return e===0?(e=window.event)===void 0?n9:b8(e.type):e}function St(e,t){var n=s5.p;try{return s5.p=e,t()}finally{s5.p=n}}function Ct(e){delete e[a9],delete e[o9],delete e[l9],delete e[u9]}function wt(e){var t;if(t=e[a9])return t;for(var n=e.parentNode;n;){if(t=n[s9]||n[a9]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=C6(e);e!==null;){if(n=e[a9])return n;e=C6(e)}return t}e=n,n=e.parentNode}return null}function Tt(e){if(e=e[a9]||e[s9]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Et(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(`getNodeFromInstance: Invalid argument.`)}function en(e){var t=e[d9];return t||=e[d9]={hoistableStyles:new Map,hoistableScripts:new Map}}function tn(e){e[f9]=!0}function nn(e){e[p9]=void 0}function rn(e,t){an(e,t),an(e+`Capture`,t)}function an(e,t){h9[e]&&console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.",e),h9[e]=t;var n=e.toLowerCase();for(g9[n]=e,e===`onDoubleClick`&&(g9.ondblclick=e),e=0;e<t.length;e++)m9.add(t[e])}function on(e,t){_9[t.type]||t.onChange||t.onInput||t.readOnly||t.disabled||t.value==null||console.error(e===`select`?"You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`.":"You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."),t.onChange||t.readOnly||t.disabled||t.checked==null||console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.")}function sn(e){return r7.call(b9,e)?!0:r7.call(y9,e)?!1:v9.test(e)?b9[e]=!0:(y9[e]=!0,console.error("Invalid attribute name: `%s`",e),!1)}function cn(){var e=x9;return x9=!1,e}function ln(e,t,n){if(sn(t)){if(!e.hasAttribute(t)){switch(typeof n){case`symbol`:case`object`:case`function`:return n;case`boolean`:if(!1===n)return n}return n===void 0?void 0:null}return(e=t.toLowerCase()===`nonce`?e.nonce:e.getAttribute(t))===``&&!0===n||(et(n,t),e===``+n?n:e)}}function un(e,t,n){if(sn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}et(n,t),e.setAttribute(t,n)}}}function dn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}et(n,t),e.setAttribute(t,n)}}function fn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}et(r,n),e.setAttributeNS(t,n,r)}}function pn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return nt(e),e;default:return``}}function mn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function hn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){nt(e),n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){nt(e),n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function gn(e){if(!e._valueTracker){var t=mn(e)?`checked`:`value`;e._valueTracker=hn(e,t,``+e[t])}}function _n(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=mn(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}function vn(e){return e.replace(S9,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function yn(e,t){t.checked===void 0||t.defaultChecked===void 0||w9||(console.error(`%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components`,xe()||`A component`,t.type),w9=!0),t.value===void 0||t.defaultValue===void 0||C9||(console.error(`%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components`,xe()||`A component`,t.type),C9=!0)}function bn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?(et(o,`type`),e.type=o):e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+pn(t)):e.value!==``+pn(t)&&(e.value=``+pn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Sn(e,pn(n)):o===`number`&&e.value==t?Sn(e,pn(e.value)):Sn(e,pn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?(et(s,`name`),e.name=``+pn(s)):e.removeAttribute(`name`)}function xn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(et(a,`type`),e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){gn(e);return}n=n==null?``:``+pn(n),t=t==null?n:``+pn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(et(o,`name`),e.name=o),gn(e)}function Sn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function Cn(e,t){t.value??(typeof t.children==`object`&&t.children!==null?lx.Children.forEach(t.children,function(e){e==null||typeof e==`string`||typeof e==`number`||typeof e==`bigint`||E9||(E9=!0,console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."))}):t.dangerouslySetInnerHTML==null||eS||(eS=!0,console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))),t.selected==null||T9||(console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."),T9=!0)}function wn(){var e=xe();return e?`

Check the render method of \``+e+"`.":``}function Tn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+pn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function En(e,t){for(e=0;e<nS.length;e++){var n=nS[e];if(t[n]!=null){var r=o5(t[n]);t.multiple&&!r?console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s",n,wn()):!t.multiple&&r&&console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s",n,wn())}}t.value===void 0||t.defaultValue===void 0||tS||(console.error(`Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components`),tS=!0)}function er(e,t){t.value===void 0||t.defaultValue===void 0||rS||(console.error(`%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components`,xe()||`A component`),rS=!0),t.children!=null&&t.value==null&&console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.")}function tr(e,t,n){t!=null&&((t=``+pn(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+pn(n)}function nr(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");if(o5(r)){if(1<r.length)throw Error(`<textarea> can only have at most one child.`);r=r[0]}n=r}t=n??=``}n=pn(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),gn(e)}function rr(e,t){return e.serverProps===void 0&&e.serverTail.length===0&&e.children.length===1&&3<e.distanceFromLeaf&&e.distanceFromLeaf>15-t?rr(e.children[0],t):e}function ir(e){return`  `+`  `.repeat(e)}function ar(e){return`+ `+`  `.repeat(e)}function or(e){return`- `+`  `.repeat(e)}function sr(e){switch(e.tag){case 26:case 27:case 5:return e.type;case 16:return`Lazy`;case 31:return`Activity`;case 13:return`Suspense`;case 19:return`SuspenseList`;case 0:case 15:return(e=e.type).displayName||e.name||null;case 11:return(e=e.type.render).displayName||e.name||null;case 1:return(e=e.type).displayName||e.name||null;default:return null}}function cr(e,t){return iS.test(e)?(e=JSON.stringify(e)).length>t-2?8>t?`{"..."}`:`{`+e.slice(0,t-7)+`..."}`:`{`+e+`}`:e.length>t?5>t?`{"..."}`:e.slice(0,t-3)+`...`:e}function lr(e,t,n){var r=120-2*n;if(t===null)return ar(n)+cr(e,r)+`
`;if(typeof t==`string`){for(var i=0;i<t.length&&i<e.length&&t.charCodeAt(i)===e.charCodeAt(i);i++);return i>r-8&&10<i&&(e=`...`+e.slice(i-8),t=`...`+t.slice(i-8)),ar(n)+cr(e,r)+`
`+or(n)+cr(t,r)+`
`}return ir(n)+cr(e,r)+`
`}function ur(e){return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/,function(e,t){return t})}function dr(e,t){switch(typeof e){case`string`:return(e=JSON.stringify(e)).length>t?5>t?`"..."`:e.slice(0,t-4)+`..."`:e;case`object`:if(e===null)return`null`;if(o5(e))return`[...]`;if(e.$$typeof===mx)return(t=F(e.type))?`<`+t+`>`:`<...>`;var n=ur(e);if(n===`Object`){for(var r in n=``,t-=2,e)if(e.hasOwnProperty(r)){var i=JSON.stringify(r);if(i!==`"`+r+`"`&&(r=i),t-=r.length-2,i=dr(e[r],15>t?t:15),t-=i.length,0>t){n+=n===``?`...`:`, ...`;break}n+=(n===``?``:`,`)+r+`:`+i}return`{`+n+`}`}return n;case`function`:return(t=e.displayName||e.name)?`function `+t:`function`;default:return String(e)}}function fr(e,t){return typeof e!=`string`||iS.test(e)?`{`+dr(e,t-2)+`}`:e.length>t-2?5>t?`"..."`:`"`+e.slice(0,t-5)+`..."`:`"`+e+`"`}function pr(e,t,n){var r=120-n.length-e.length,i=[],a;for(a in t)if(t.hasOwnProperty(a)&&a!==`children`){var o=fr(t[a],120-n.length-a.length-1);r-=a.length+o.length+2,i.push(a+`=`+o)}return i.length===0?n+`<`+e+`>
`:0<r?n+`<`+e+` `+i.join(` `)+`>
`:n+`<`+e+`
`+n+`  `+i.join(`
`+n+`  `)+`
`+n+`>
`}function mr(e,t,n){var r=``,i=V({},t),a;for(a in e)if(e.hasOwnProperty(a)){delete i[a];var o=120-2*n-a.length-2,s=dr(e[a],o);t.hasOwnProperty(a)?(o=dr(t[a],o),r+=ar(n)+a+`: `+s+`
`,r+=or(n)+a+`: `+o+`
`):r+=ar(n)+a+`: `+s+`
`}for(var c in i)i.hasOwnProperty(c)&&(e=dr(i[c],120-2*n-c.length-2),r+=or(n)+c+`: `+e+`
`);return r}function hr(e,t,n,r){var i=``,a=new Map;for(l in n)n.hasOwnProperty(l)&&a.set(l.toLowerCase(),l);if(a.size===1&&a.has(`children`))i+=pr(e,t,ir(r));else{for(var o in t)if(t.hasOwnProperty(o)&&o!==`children`){var s=120-2*(r+1)-o.length-1,c=a.get(o.toLowerCase());if(c!==void 0){a.delete(o.toLowerCase());var l=t[o];c=n[c];var u=fr(l,s);s=fr(c,s),typeof l==`object`&&l&&typeof c==`object`&&c&&ur(l)===`Object`&&ur(c)===`Object`&&(2<Object.keys(l).length||2<Object.keys(c).length||-1<u.indexOf(`...`)||-1<s.indexOf(`...`))?i+=ir(r+1)+o+`={{
`+mr(l,c,r+2)+ir(r+1)+`}}
`:(i+=ar(r+1)+o+`=`+u+`
`,i+=or(r+1)+o+`=`+s+`
`)}else i+=ir(r+1)+o+`=`+fr(t[o],s)+`
`}a.forEach(function(e){if(e!==`children`){var t=120-2*(r+1)-e.length-1;i+=or(r+1)+e+`=`+fr(n[e],t)+`
`}}),i=i===``?ir(r)+`<`+e+`>
`:ir(r)+`<`+e+`
`+i+ir(r)+`>
`}return e=n.children,t=t.children,typeof e==`string`||typeof e==`number`||typeof e==`bigint`?(a=``,(typeof t==`string`||typeof t==`number`||typeof t==`bigint`)&&(a=``+t),i+=lr(a,``+e,r+1)):(typeof t==`string`||typeof t==`number`||typeof t==`bigint`)&&(i=e==null?i+lr(``+t,null,r+1):i+lr(``+t,void 0,r+1)),i}function gr(e,t){var n=sr(e);if(n===null){for(n=``,e=e.child;e;)n+=gr(e,t),e=e.sibling;return n}return ir(t)+`<`+n+`>
`}function _r(e,t){var n=rr(e,t);if(n!==e&&(e.children.length!==1||e.children[0]!==n))return ir(t)+`...
`+_r(n,t+1);n=``;var r=e.fiber._debugInfo;if(r)for(var i=0;i<r.length;i++){var a=r[i].name;typeof a==`string`&&(n+=ir(t)+`<`+a+`>
`,t++)}if(r=``,i=e.fiber.pendingProps,e.fiber.tag===6)r=lr(i,e.serverProps,t),t++;else if((a=sr(e.fiber))!==null){if(e.serverProps===void 0){r=t;var o=120-2*r-a.length-2,s=``;for(l in i)if(i.hasOwnProperty(l)&&l!==`children`){var c=fr(i[l],15);if(o-=l.length+c.length+2,0>o){s+=` ...`;break}s+=` `+l+`=`+c}r=ir(r)+`<`+a+s+`>
`,t++}else e.serverProps===null?(r=pr(a,i,ar(t)),t++):typeof e.serverProps==`string`?console.error(`Should not have matched a non HostText fiber to a Text node. This is a bug in React.`):(r=hr(a,i,e.serverProps,t),t++)}var l=``;for(i=e.fiber.child,a=0;i&&a<e.children.length;)(o=e.children[a]).fiber===i?(l+=_r(o,t),a++):l+=gr(i,t),i=i.sibling;for(i&&0<e.children.length&&(l+=ir(t)+`...
`),i=e.serverTail,e.serverProps===null&&t--,e=0;e<i.length;e++)a=i[e],l=typeof a==`string`?l+(or(t)+cr(a,120-2*t)+`
`):l+pr(a.type,a.props,or(t));return n+r+l}function vr(e){try{return`

`+_r(e,0)}catch{return``}}function yr(e,t,n){for(var r=t,i=null,a=0;r;)r===e&&(a=0),i={fiber:r,children:i===null?[]:[i],serverProps:r===t?n:r===e?null:void 0,serverTail:[],distanceFromLeaf:a},a++,r=r.return;return i===null?``:vr(i).replaceAll(/^[+-]/gm,`>`)}function br(e,t){var n=V({},e||lS),r={tag:t};return oS.indexOf(t)!==-1&&(n.aTagInScope=null,n.buttonTagInScope=null,n.nobrTagInScope=null),sS.indexOf(t)!==-1&&(n.pTagInButtonScope=null),aS.indexOf(t)!==-1&&t!==`address`&&t!==`div`&&t!==`p`&&(n.listItemTagAutoclosing=null,n.dlItemTagAutoclosing=null),n.current=r,t===`form`&&(n.formTag=r),t===`a`&&(n.aTagInScope=r),t===`button`&&(n.buttonTagInScope=r),t===`nobr`&&(n.nobrTagInScope=r),t===`p`&&(n.pTagInButtonScope=r),t===`li`&&(n.listItemTagAutoclosing=r),(t===`dd`||t===`dt`)&&(n.dlItemTagAutoclosing=r),t===`#document`||t===`html`?n.containerTagInScope=null:n.containerTagInScope||=r,e!==null||t!==`#document`&&t!==`html`&&t!==`body`?!0===n.implicitRootScope&&(n.implicitRootScope=!1):n.implicitRootScope=!0,n}function xr(e,t,n){switch(t){case`tr`:return e===`th`||e===`td`||e===`style`||e===`script`||e===`template`;case`tbody`:case`thead`:case`tfoot`:return e===`tr`||e===`style`||e===`script`||e===`template`;case`colgroup`:return e===`col`||e===`template`;case`table`:return e===`caption`||e===`colgroup`||e===`tbody`||e===`tfoot`||e===`thead`||e===`style`||e===`script`||e===`template`;case`head`:return e===`base`||e===`basefont`||e===`bgsound`||e===`link`||e===`meta`||e===`title`||e===`noscript`||e===`noframes`||e===`style`||e===`script`||e===`template`;case`html`:if(n)break;return e===`head`||e===`body`||e===`frameset`;case`frameset`:return e===`frame`;case`#document`:if(!n)return e===`html`}switch(e){case`h1`:case`h2`:case`h3`:case`h4`:case`h5`:case`h6`:return t!==`h1`&&t!==`h2`&&t!==`h3`&&t!==`h4`&&t!==`h5`&&t!==`h6`;case`rp`:case`rt`:return cS.indexOf(t)===-1;case`caption`:case`col`:case`colgroup`:case`input`:return t!==`select`;case`frameset`:case`frame`:case`tbody`:case`td`:case`tfoot`:case`th`:case`thead`:case`tr`:return t==null;case`head`:return n||t===null;case`html`:return n&&t===`#document`||t===null;case`body`:return n&&(t===`#document`||t===`html`)||t===null}return!0}function Sr(e,t){switch(e){case`address`:case`article`:case`aside`:case`blockquote`:case`center`:case`details`:case`dialog`:case`dir`:case`div`:case`dl`:case`fieldset`:case`figcaption`:case`figure`:case`footer`:case`header`:case`hgroup`:case`main`:case`menu`:case`nav`:case`ol`:case`p`:case`section`:case`summary`:case`ul`:case`pre`:case`listing`:case`table`:case`hr`:case`xmp`:case`h1`:case`h2`:case`h3`:case`h4`:case`h5`:case`h6`:return t.pTagInButtonScope;case`form`:return t.formTag||t.pTagInButtonScope;case`li`:return t.listItemTagAutoclosing;case`dd`:case`dt`:return t.dlItemTagAutoclosing;case`button`:return t.buttonTagInScope;case`a`:return t.aTagInScope;case`nobr`:return t.nobrTagInScope}return null}function Cr(e,t){for(;e;){switch(e.tag){case 5:case 26:case 27:if(e.type===t)return e}e=e.return}return null}function wr(e,t){t||=lS;var n=t.current;if(t=(n=xr(e,n&&n.tag,t.implicitRootScope)?null:n)?null:Sr(e,t),!(t=n||t))return!0;var r=t.tag;if(t=String(!!n)+`|`+e+`|`+r,uS[t])return!1;uS[t]=!0;var i=(t=t7)?Cr(t.return,r):null,a=t!==null&&i!==null?yr(i,t,null):``,o=`<`+e+`>`;return n?(n=``,r===`table`&&e===`tr`&&(n+=` Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser.`),console.error(`In HTML, %s cannot be a child of <%s>.%s
This will cause a hydration error.%s`,o,r,n,a)):console.error(`In HTML, %s cannot be a descendant of <%s>.
This will cause a hydration error.%s`,o,r,a),t&&(e=t.return,i===null||e===null||i===e&&e._debugOwner===t._debugOwner||z(i,function(){console.error(`<%s> cannot contain a nested %s.
See this log for the ancestor stack trace.`,r,o)})),!1}function Tr(e,t,n){if(n||xr(`#text`,t,!1))return!0;if(n=`#text|`+t,uS[n])return!1;uS[n]=!0;var r=(n=t7)?Cr(n,t):null;return n=n!==null&&r!==null?yr(r,n,n.tag===6?null:{children:null}):``,/\S/.test(e)?console.error(`In HTML, text nodes cannot be a child of <%s>.
This will cause a hydration error.%s`,t,n):console.error(`In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.
This will cause a hydration error.%s`,t,n),!1}function Er(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}function ei(e,t,n){var r=t.indexOf(`--`)===0;r||(-1<t.indexOf(`-`)?vS.hasOwnProperty(t)&&vS[t]||(vS[t]=!0,console.error(`Unsupported style property %s. Did you mean %s?`,t,t.replace(hS,`ms-`).replace(gS,function(e,t){return t.toUpperCase()}))):mS.test(t)?vS.hasOwnProperty(t)&&vS[t]||(vS[t]=!0,console.error(`Unsupported vendor-prefixed style property %s. Did you mean %s?`,t,t.charAt(0).toUpperCase()+t.slice(1))):!_S.test(n)||yS.hasOwnProperty(n)&&yS[n]||(yS[n]=!0,console.error(`Style property values shouldn't contain a semicolon. Try "%s: %s" instead.`,t,n.replace(_S,``))),typeof n==`number`&&(isNaN(n)?bS||(bS=!0,console.error("`NaN` is an invalid value for the `%s` css style property.",t)):isFinite(n)||xS||(xS=!0,console.error("`Infinity` is an invalid value for the `%s` css style property.",t)))),n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||SS.has(t)?t===`float`?e.cssFloat=n:(tt(n,t),e[t]=(``+n).trim()):e[t]=n+`px`}function ti(e,t,n){if(t!=null&&typeof t!=`object`)throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");if(t&&Object.freeze(t),e=e.style,n!=null){if(t){var r={};if(n){for(var i in n)if(n.hasOwnProperty(i)&&!t.hasOwnProperty(i))for(var a=dS[i]||[i],o=0;o<a.length;o++)r[a[o]]=i}for(var s in t)if(t.hasOwnProperty(s)&&(!n||n[s]!==t[s]))for(i=dS[s]||[s],a=0;a<i.length;a++)r[i[a]]=s;for(var c in s={},t)for(i=dS[c]||[c],a=0;a<i.length;a++)s[i[a]]=c;for(var l in c={},r)if(i=r[l],(a=s[l])&&i!==a&&(o=i+`,`+a,!c[o])){c[o]=!0,o=console;var u=t[i];o.error.call(o,`%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.`,u==null||typeof u==`boolean`||u===``?`Removing`:`Updating`,i,a)}}for(var d in n)!n.hasOwnProperty(d)||t!=null&&t.hasOwnProperty(d)||(d.indexOf(`--`)===0?e.setProperty(d,``):d===`float`?e.cssFloat=``:e[d]=``,x9=!0);for(var f in t)l=t[f],t.hasOwnProperty(f)&&n[f]!==l&&(ei(e,f,l),x9=!0)}else for(r in t)t.hasOwnProperty(r)&&ei(e,r,t[r])}function ni(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}function ri(e){return TS.get(e)||e}function ii(e,t){if(r7.call(tC,t)&&tC[t])return!0;if(rC.test(t)){if(e=`aria-`+t.slice(4).toLowerCase(),(e=eC.hasOwnProperty(e)?e:null)==null)return console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.",t),tC[t]=!0;if(t!==e)return console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?",t,e),tC[t]=!0}if(nC.test(t)){if(e=t.toLowerCase(),(e=eC.hasOwnProperty(e)?e:null)==null)return tC[t]=!0,!1;t!==e&&(console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?",t,e),tC[t]=!0)}return!0}function ai(e,t){var n=[],r;for(r in t)ii(e,r)||n.push(r);t=n.map(function(e){return"`"+e+"`"}).join(`, `),n.length===1?console.error(`Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props`,t,e):1<n.length&&console.error(`Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props`,t,e)}function oi(e,t,n,r){if(r7.call(aC,t)&&aC[t])return!0;var i=t.toLowerCase();if(i===`onfocusin`||i===`onfocusout`)return console.error(`React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React.`),aC[t]=!0;if(typeof n==`function`&&(e===`form`&&t===`action`||e===`input`&&t===`formAction`||e===`button`&&t===`formAction`))return!0;if(r!=null){if(e=r.possibleRegistrationNames,r.registrationNameDependencies.hasOwnProperty(t))return!0;if((r=e.hasOwnProperty(i)?e[i]:null)!=null)return console.error("Invalid event handler property `%s`. Did you mean `%s`?",t,r),aC[t]=!0;if(oC.test(t))return console.error("Unknown event handler property `%s`. It will be ignored.",t),aC[t]=!0}else if(oC.test(t))return sC.test(t)&&console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.",t),aC[t]=!0;if(cC.test(t)||lC.test(t))return!0;if(i===`innerhtml`)return console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."),aC[t]=!0;if(i===`aria`)return console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."),aC[t]=!0;if(i===`is`&&n!=null&&typeof n!=`string`)return console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.",typeof n),aC[t]=!0;if(typeof n==`number`&&isNaN(n))return console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.",t),aC[t]=!0;if(ES.hasOwnProperty(i)){if((i=ES[i])!==t)return console.error("Invalid DOM property `%s`. Did you mean `%s`?",t,i),aC[t]=!0}else if(t!==i)return console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.",t,i),aC[t]=!0;switch(t){case`dangerouslySetInnerHTML`:case`children`:case`style`:case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return!0}switch(typeof n){case`boolean`:switch(t){case`autoFocus`:case`checked`:case`multiple`:case`muted`:case`selected`:case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:case`capture`:case`download`:case`inert`:return!0;default:return(i=t.toLowerCase().slice(0,5))===`data-`||i===`aria-`||(n?console.error('Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.',n,t,t,n,t):console.error(`Received \`%s\` for a non-boolean attribute \`%s\`.

If you want to write it to the DOM, pass a string instead: %s="%s" or %s={value.toString()}.

If you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.`,n,t,t,n,t,t,t),aC[t]=!0)}case`function`:case`symbol`:return aC[t]=!0,!1;case`string`:if(n===`false`||n===`true`){switch(t){case`checked`:case`selected`:case`multiple`:case`muted`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:case`inert`:break;default:return!0}console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?",n,t,n===`false`?`The browser will interpret it as a truthy value.`:`Although this works, it will not work as expected if you pass the string "false".`,t,n),aC[t]=!0}}return!0}function si(e,t,n){var r=[],i;for(i in t)oi(e,i,t[i],n)||r.push(i);t=r.map(function(e){return"`"+e+"`"}).join(`, `),r.length===1?console.error(`Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior `,t,e):1<r.length&&console.error(`Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior `,t,e)}function ci(e){return uC.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function li(){}function ui(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}function di(e){var t=Tt(e);if(t&&(e=t.stateNode)){var n=e[o9]||null;switch(e=t.stateNode,t.type){case`input`:if(bn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(et(t,`name`),n=n.querySelectorAll(`input[name="`+vn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[o9]||null;if(!i)throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");bn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&_n(r)}break;case`textarea`:tr(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&Tn(e,!!n.multiple,t,!1)}}}function fi(e,t,n){if(mC)return e(t,n);mC=!0;try{return e(t)}finally{if(mC=!1,(fC!==null||pC!==null)&&(w0(),fC&&(t=fC,e=pC,pC=fC=null,di(t),e)))for(t=0;t<e.length;t++)di(e[t])}}function pi(e,t){var n=e.stateNode;if(n===null)return null;var r=n[o9]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error("Expected `"+t+"` listener to be a function, instead got a value of `"+typeof n+"` type.");return n}function mi(){if(bC)return bC;var e,t=yC,n=t.length,r,i=`value`in vC?vC.value:vC.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return bC=i.slice(e,1<r?1-r:void 0)}function hi(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function gi(){return!0}function _i(){return!1}function vi(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?gi:_i,this.isPropagationStopped=_i,this}return V(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=gi)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=gi)},persist:function(){},isPersistent:gi}),t}function yi(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=dw[e])?!!t[e]:!1}function bi(){return yi}function xi(e,t){switch(e){case`keyup`:return yw.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==bw;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Si(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}function Ci(e,t){switch(e){case`compositionend`:return Si(t);case`keypress`:return t.which===Tw?(eT=!0,Ew):null;case`textInput`:return(e=t.data)===Ew&&eT?null:e;default:return null}}function wi(e,t){if(tT)return e===`compositionend`||!xw&&xi(e,t)?(e=mi(),bC=yC=vC=null,tT=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ww&&t.locale!==`ko`?null:t.data;default:return null}}function Ti(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!nT[e.type]:t===`textarea`}function Ei(e,t,n,r){fC?pC?pC.push(r):pC=[r]:fC=r,t=c2(t,`onChange`),0<t.length&&(n=new SC(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}function ea(e){t2(e,0)}function ta(e){if(_n(Et(e)))return e}function na(e,t){if(e===`change`)return t}function ra(){rT&&(rT.detachEvent(`onpropertychange`,ia),iT=rT=null)}function ia(e){if(e.propertyName===`value`&&ta(iT)){var t=[];Ei(t,iT,e,ui(e)),fi(ea,t)}}function aa(e,t,n){e===`focusin`?(ra(),rT=t,iT=n,rT.attachEvent(`onpropertychange`,ia)):e===`focusout`&&ra()}function oa(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return ta(iT)}function sa(e,t){if(e===`click`)return ta(t)}function ca(e,t){if(e===`input`||e===`change`)return ta(t)}function la(e,t){if(oT(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!r7.call(t,i)||!oT(e[i],t[i]))return!1}return!0}function ua(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function da(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function fa(e,t){var n=da(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=da(n)}}function pa(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?pa(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ma(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ua(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ua(e.document)}return t}function ha(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}function ga(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;dT||cT==null||cT!==ua(r)||(r=cT,`selectionStart`in r&&ha(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),uT&&la(uT,r)||(uT=r,r=c2(lT,`onSelect`),0<r.length&&(t=new SC(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=cT)))}function _a(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}function va(e){if(pT[e])return pT[e];if(!fT[e])return e;var t=fT[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in mT)return pT[e]=t[n];return e}function ya(e,t){ST.set(e,t),rn(t,[e])}function ba(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bL.identifierPrefix;var n=wT++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function xa(e){if(e==null||typeof e==`string`)return e;var t=null,n=nR;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Sa(e,t){return e=xa(e),(t=xa(t))==null?e===`auto`?null:e:t===`auto`?null:t}function Ca(e){for(var t=iE,n=0;n<e.length&&n<cE;n++){var r=e[n];if(typeof r==`object`&&r){if(o5(r)&&r.length===2&&typeof r[0]==`string`){if(t!==iE&&t!==sE)return aE;t=sE}else return aE}else{if(typeof r==`function`||typeof r==`string`&&50<r.length||t!==iE&&t!==oE||typeof r==`bigint`)return aE;t=oE}}return t}function wa(e,t,n,r){if(!ArrayBuffer.isView(e)){var i=0,a;for(a in e)if(r7.call(e,a)&&a[0]!==`_`&&(i++,Ea(a,e[a],t,n,r),i>=cE)){t.push([r+`\xA0\xA0`.repeat(n)+`Only `+cE+` properties are shown. React will not log more properties of this object.`,``]);break}}}function Ta(e){return`$$typeof`in e&&r7.call(e,`$$typeof`)?e.$$typeof:void 0}function Ea(e,t,n,r,i){switch(typeof t){case`object`:if(t===null){t=`null`;break}if(Ta(t)===mx){var a=F(t.type)||`…`,o=t.key;t=t.props;var s=Object.keys(t),c=s.length;if(o==null&&c===0){t=`<`+a+` />`;break}if(3>r||c===1&&s[0]===`children`&&o==null){t=`<`+a+` … />`;break}for(var l in n.push([i+`\xA0\xA0`.repeat(r)+e,`<`+a]),o!==null&&Ea(`key`,o,n,r+1,i),e=!1,o=0,t)if(o++,l===`children`?t.children!=null&&(!o5(t.children)||0<t.children.length)&&(e=!0):r7.call(t,l)&&l[0]!==`_`&&Ea(l,t[l],n,r+1,i),o>=cE)break;n.push([``,e?`>…</`+a+`>`:`/>`]);return}if(a=Object.prototype.toString.call(t),a=a.slice(8,a.length-1),ArrayBuffer.isView(t)){t=t.length,t=typeof t==`number`?a+`(`+t+`)`:a;break}if(a===`Array`){if(l=t.length>cE,(o=Ca(t))===oE||o===iE){t=JSON.stringify(l?t.slice(0,cE).concat(`…`):t);break}if(o===sE){for(n.push([i+`\xA0\xA0`.repeat(r)+e,``]),e=0;e<t.length&&e<cE;e++)a=t[e],Ea(a[0],a[1],n,r+1,i);l&&Ea(cE.toString(),`…`,n,r+1,i);return}}if(a===`Promise`){if(t.status===`fulfilled`){if(a=n.length,Ea(e,t.value,n,r,i),n.length>a){n=n[a],n[1]=`Promise<`+(n[1]||`Object`)+`>`;return}}else if(t.status===`rejected`&&(a=n.length,Ea(e,t.reason,n,r,i),n.length>a)){n=n[a],n[1]=`Rejected Promise<`+n[1]+`>`;return}n.push([`\xA0\xA0`.repeat(r)+e,`Promise`]);return}a===`Object`&&(l=Object.getPrototypeOf(t))&&typeof l.constructor==`function`&&(a=l.constructor.name),n.push([i+`\xA0\xA0`.repeat(r)+e,a===`Object`?3>r?``:`…`:a]),3>r&&wa(t,n,r+1,i);return;case`function`:t=t.name,t=t===``||typeof t!=`string`?`() => {}`:t+`() {}`;break;case`string`:t=t===rE?`…`:JSON.stringify(1024<=t.length?t.slice(0,1023)+`…`:t);break;case`undefined`:t=`undefined`;break;case`boolean`:t=t?`true`:`false`;break;default:t=String(t)}n.push([i+`\xA0\xA0`.repeat(r)+e,t])}function eo(e,t,n,r){var i=!0,a=0;for(s in e){if(a>cE){n.push([`Previous object has more than `+cE+` properties. React will not attempt to diff objects with too many properties.`,``]),i=!1;break}s in t||(n.push([lE+`\xA0\xA0`.repeat(r)+s,`…`]),i=!1),a++}for(var o in a=0,t){if(a>cE){n.push([`Next object has more than `+cE+` properties. React will not attempt to diff objects with too many properties.`,``]),i=!1;break}if(o in e){var s=e[o],c=t[o];if(s!==c){if(r===0&&o===`children`){i=`\xA0\xA0`.repeat(r)+o,n.push([lE+i,`…`],[uE+i,`…`]),i=!1;continue}if(!(3<=r)){if(typeof s==`object`&&typeof c==`object`&&s!==null&&c!==null&&Ta(s)===Ta(c)){if(Ta(c)===mx){if(s.type===c.type&&s.key===c.key){s=F(c.type)||`…`,i=`\xA0\xA0`.repeat(r)+o,s=`<`+s+` … />`,n.push([lE+i,s],[uE+i,s]),i=!1;continue}}else{var l=Object.prototype.toString.call(s),u=Object.prototype.toString.call(c);if(l===u&&(u===`[object Object]`||u===`[object Array]`)){l=[dE+`\xA0\xA0`.repeat(r)+o,u===`[object Array]`?`Array`:``],n.push(l),u=n.length,eo(s,c,n,r+1)?u===n.length&&(l[1]=`Referentially unequal but deeply equal objects. Consider memoization.`):i=!1;continue}}}else if(typeof s==`function`&&typeof c==`function`&&s.name===c.name&&s.length===c.length&&(l=Function.prototype.toString.call(s),u=Function.prototype.toString.call(c),l===u)){s=c.name===``?`() => {}`:c.name+`() {}`,n.push([dE+`\xA0\xA0`.repeat(r)+o,s+` Referentially unequal function closure. Consider memoization.`]);continue}}Ea(o,s,n,r,lE),Ea(o,c,n,r,uE),i=!1}}else n.push([uE+`\xA0\xA0`.repeat(r)+o,`…`]),i=!1;a++}return i}function to(e){mE=e&63?`Blocking`:e&64?`Gesture`:e&4194176?`Transition`:e&62914560?`Suspense`:e&0x7c000000?`Idle`:`Other`}function no(e,t,n,r){fE&&(_E.start=t,_E.end=n,gE.color=`warning`,gE.tooltipText=r,gE.properties=null,(e=e._debugTask)?e.run(performance.measure.bind(performance,r,_E)):performance.measure(r,_E),performance.clearMeasures(r))}function ro(e,t,n){no(e,t,n,`Reconnect`)}function io(e,t,n,r,i){var a=I(e);if(a!==null&&fE){var o=e.alternate,s=e.actualDuration;if(o===null||o.child!==e.child)for(var c=e.child;c!==null;c=c.sibling)s-=c.actualDuration;s=.5>s?r?`tertiary-light`:`primary-light`:10>s?r?`tertiary`:`primary`:100>s?r?`tertiary-dark`:`primary-dark`:`error`;var l=e.memoizedProps;r=e._debugTask,l!==null&&o!==null&&o.memoizedProps!==l?(c=[vE],l=eo(o.memoizedProps,l,c,0),1<c.length?(l&&!hE&&(o.lanes&i)===0&&100<e.actualDuration?(hE=!0,c[0]=bE,gE.color=`warning`,gE.tooltipText=yE):(gE.color=s,gE.tooltipText=a),gE.properties=c,_E.start=t,_E.end=n,e=`​`+a,r==null?performance.measure(e,_E):r.run(performance.measure.bind(performance,e,_E)),performance.clearMeasures(e)):r==null?console.timeStamp(a,t,n,pE,void 0,s):r.run(console.timeStamp.bind(console,a,t,n,pE,void 0,s))):r==null?console.timeStamp(a,t,n,pE,void 0,s):r.run(console.timeStamp.bind(console,a,t,n,pE,void 0,s))}}function ao(e,t,n,r){if(fE){var i=I(e);if(i!==null){for(var a=null,o=[],s=0;s<r.length;s++){var c=r[s];a==null&&c.source!==null&&(a=c.source._debugTask),c=c.value,o.push([`Error`,typeof c==`object`&&c&&typeof c.message==`string`?String(c.message):String(c)])}e.key!==null&&Ea(`key`,e.key,o,0,``),e.memoizedProps!==null&&wa(e.memoizedProps,o,0,``),a??=e._debugTask,e={start:t,end:n,detail:{devtools:{color:`error`,track:pE,tooltipText:e.tag===13?`Hydration failed`:`Error boundary caught an error`,properties:o}}},i=`​`+i,a?a.run(performance.measure.bind(performance,i,e)):performance.measure(i,e),performance.clearMeasures(i)}}}function oo(e,t,n,r,i){if(i!==null){if(fE){var a=I(e);if(a!==null){r=[];for(var o=0;o<i.length;o++){var s=i[o].value;r.push([`Error`,typeof s==`object`&&s&&typeof s.message==`string`?String(s.message):String(s)])}e.key!==null&&Ea(`key`,e.key,r,0,``),e.memoizedProps!==null&&wa(e.memoizedProps,r,0,``),t={start:t,end:n,detail:{devtools:{color:`error`,track:pE,tooltipText:`A lifecycle or effect errored`,properties:r}}},e=e._debugTask,n=`​`+a,e?e.run(performance.measure.bind(performance,n,t)):performance.measure(n,t),performance.clearMeasures(n)}}}else(a=I(e))!==null&&fE&&(i=1>r?`secondary-light`:100>r?`secondary`:500>r?`secondary-dark`:`error`,(e=e._debugTask)?e.run(console.timeStamp.bind(console,a,t,n,pE,void 0,i)):console.timeStamp(a,t,n,pE,void 0,i))}function so(e,t,n,r){!fE||t<=e||(n=(n&738197653)===n?`tertiary-dark`:`primary-dark`,r?r.run(console.timeStamp.bind(console,`Prewarm`,e,t,mE,U,n)):console.timeStamp(`Prewarm`,e,t,mE,U,n))}function co(e,t,n,r){!fE||t<=e||(n=(n&738197653)===n?`tertiary-dark`:`primary-dark`,r?r.run(console.timeStamp.bind(console,`Suspended`,e,t,mE,U,n)):console.timeStamp(`Suspended`,e,t,mE,U,n))}function lo(e,t,n,r){!fE||t<=e||(r?r.run(console.timeStamp.bind(console,`Errored`,e,t,mE,U,`error`)):console.timeStamp(`Errored`,e,t,mE,U,`error`))}function uo(e,t,n,r,i){if(fE&&!(t<=e)){for(var a=[],o=0;o<n.length;o++){var s=n[o].value;a.push([`Error`,typeof s==`object`&&s&&typeof s.message==`string`?String(s.message):String(s)])}e={start:e,end:t,detail:{devtools:{color:`error`,track:mE,trackGroup:U,tooltipText:r?`Remaining Effects Errored`:`Commit Errored`,properties:a}}},i?i.run(performance.measure.bind(performance,`Errored`,e)):performance.measure(`Errored`,e),performance.clearMeasures(`Errored`)}}function fo(e,t,n,r,i){n===null?!fE||t<=e||(i?i.run(console.timeStamp.bind(console,r?`Commit Interrupted View Transition`:`Commit`,e,t,mE,U,r?`error`:`secondary-dark`)):console.timeStamp(r?`Commit Interrupted View Transition`:`Commit`,e,t,mE,U,r?`error`:`secondary-dark`)):uo(e,t,n,!1,i)}function po(e,t,n){!fE||t<=e||(n?n.run(console.timeStamp.bind(console,`Animating`,e,t,mE,U,`secondary-dark`)):console.timeStamp(`Animating`,e,t,mE,U,`secondary-dark`))}function mo(){for(var e=wE,t=TE=wE=0;t<e;){var n=CE[t];CE[t++]=null;var r=CE[t];CE[t++]=null;var i=CE[t];CE[t++]=null;var a=CE[t];if(CE[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&vo(n,i,a)}}function ho(e,t,n,r){CE[wE++]=e,CE[wE++]=t,CE[wE++]=n,CE[wE++]=r,TE|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function go(e,t,n,r){return ho(e,t,n,r),yo(e)}function _o(e,t){return ho(e,null,null,t),yo(e)}function vo(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&xE||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-x7(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function yo(e){if(sR>oR)throw fR=sR=0,pR=cR=null,Error(`Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.`);fR>dR&&(fR=0,pR=null,console.error(`Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.`)),e.alternate===null&&e.flags&4098&&py(e);for(var t=e,n=t.return;n!==null;)t.alternate===null&&t.flags&4098&&py(e),t=n,n=t.return;return t.tag===3?t.stateNode:null}function bo(e){if(eD===null)return e;var t=eD(e);return t===void 0?e:t.current}function xo(e,t){if(eD===null)return!1;var n=eD,r=e.elementType;t=t.type;var i=!1,a=typeof t==`object`&&t?t.$$typeof:null;switch(e.tag){case 1:typeof t==`function`&&(i=!0);break;case 0:(typeof t==`function`||a===Tx)&&(i=!0);break;case 11:(a===xx||a===Tx)&&(i=!0);break;case 14:case 15:(a===wx||a===Tx)&&(i=!0);break;default:return!1}return!!(i&&(e=n(r))!==void 0&&e===n(t))}function So(e){eD!==null&&typeof WeakSet==`function`&&(tD===null&&(tD=new WeakSet),tD.add(e))}function Co(e,t,n){do{var r=e,i=r.alternate,a=r.child,o=r.sibling,s=r.tag,c=r.type,l=r.elementType,u=null;switch(r=null,s){case 0:case 1:u=c;break;case 15:u=c,r=l;break;case 14:r=l;break;case 11:u=c.render,r=l}if(eD===null)throw Error(`Expected resolveFamily to be set during hot reload.`);var d=eD;if(c=l=!1,u!==null&&(u=d(u))!==void 0&&(n.has(u)?c=!0:t.has(u)&&(s===1?c=!0:l=!0)),c||r===null||((s=d(r))!==void 0&&n.has(s)||typeof r==`object`&&r.$$typeof===Tx&&(s=r._payload)._status===1&&(s=d(s._result.default))!==void 0&&n.has(s))&&(c=!0),tD!==null&&(tD.has(e)||i!==null&&tD.has(i))&&(c=!0),c&&(e._debugNeedsRemount=!0),(c||l)&&(i=_o(e,2))!==null&&y0(i,e,2),a===null||c||Co(a,t,n),o===null)break;e=o}while(1)}function wo(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null,this.actualDuration=-0,this.actualStartTime=-1.1,this.treeBaseDuration=this.selfBaseDuration=-0,this._debugTask=this._debugStack=this._debugOwner=this._debugInfo=null,this._debugNeedsRemount=!1,this._debugHookTypes=null,oD||typeof Object.preventExtensions!=`function`||Object.preventExtensions(this)}function To(e){return!(!(e=e.prototype)||!e.isReactComponent)}function Eo(e,t){var n=e.alternate;switch(n===null?(n=g(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n._debugOwner=e._debugOwner,n._debugStack=e._debugStack,n._debugTask=e._debugTask,n._debugHookTypes=e._debugHookTypes,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null,n.actualDuration=-0,n.actualStartTime=-1.1),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext,_debugThenableState:t._debugThenableState},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n.selfBaseDuration=e.selfBaseDuration,n.treeBaseDuration=e.treeBaseDuration,n._debugInfo=e._debugInfo,n._debugNeedsRemount=e._debugNeedsRemount,n.tag){case 0:case 15:case 14:case 1:case 11:n.type=bo(e.type)}return n}function es(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null,e.selfBaseDuration=0,e.treeBaseDuration=0):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext,_debugThenableState:t._debugThenableState},e.selfBaseDuration=n.selfBaseDuration,e.treeBaseDuration=n.treeBaseDuration),e}function ts(e,t,n,r,i,a){var o=0,s=bo(e);if(typeof s==`function`)To(s)&&(o=1);else if(typeof s==`string`)o=ue(),o=xb(e,n,o)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(s){case Ex:return t=g(31,n,t,i),t.elementType=Ex,t.lanes=a,t;case gx:return rs(n.children,i,a,t);case _x:o=8,i|=rD,i|=iD;break;case vx:return e=n,r=i,typeof e.id!=`string`&&console.error('Profiler must specify an "id" of type `string` as a prop. Received the type `%s` instead.',typeof e.id),t=g(12,e,t,r|G),t.elementType=vx,t.lanes=a,t.stateNode={effectDuration:0,passiveEffectDuration:0},t;case Sx:return t=g(13,n,t,i),t.elementType=Sx,t.lanes=a,t;case Cx:return t=g(19,n,t,i),t.elementType=Cx,t.lanes=a,t;case e5:case n5:return e=i|aD,t=g(30,n,t,e),t.elementType=n5,t.lanes=a,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s==`object`&&s)switch(s.$$typeof){case bx:o=10;break e;case yx:o=9;break e;case xx:o=11;break e;case wx:o=14;break e;case Tx:o=16,s=null;break e}n=``,(e===void 0||typeof e==`object`&&e&&Object.keys(e).length===0)&&(n+=` You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.`),e===null?s=`null`:o5(e)?s=`array`:e!==void 0&&e.$$typeof===mx?(s=`<`+(F(e.type)||`Unknown`)+` />`,n=` Did you accidentally export a JSX literal instead of a component?`):s=typeof e,(o=r?ie(r):null)&&(n+=`

Check the render method of \``+o+"`."),o=29,n=Error(`Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: `+(s+`.`)+n),s=null}return t=g(o,n,t,i),t.elementType=e,t.type=s,t.lanes=a,t._debugOwner=r,t}function ns(e,t,n){return t=ts(e.type,e.key,e.props,e._owner,t,n),t._debugOwner=e._owner,t._debugStack=e._debugStack,t._debugTask=e._debugTask,t}function rs(e,t,n,r){return e=g(7,e,r,t),e.lanes=n,e}function is(e,t,n){return e=g(6,e,null,t),e.lanes=n,e}function as(e){var t=g(18,null,null,W);return t.stateNode=e,t}function os(e,t,n){return t=g(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function ss(e,t){if(typeof e==`object`&&e){var n=sD.get(e);return n===void 0?(t={value:e,source:t,stack:ye(t)},sD.set(e,t),t):n}return{value:e,source:t,stack:ye(t)}}function cs(e,t){ms(),cD[lD++]=dD,cD[lD++]=uD,uD=e,dD=t}function ls(e,t,n){ms(),fD[pD++]=hD,fD[pD++]=gD,fD[pD++]=mD,mD=e;var r=hD;e=gD;var i=32-x7(r)-1;r&=~(1<<i),n+=1;var a=32-x7(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,hD=1<<32-x7(t)+i|n<<i|r,gD=a+e}else hD=1<<a|n<<i|r,gD=e}function us(e){ms(),e.return!==null&&(cs(e,1),ls(e,1,0))}function ds(e){for(;e===uD;)uD=cD[--lD],cD[lD]=null,dD=cD[--lD],cD[lD]=null;for(;e===mD;)mD=fD[--pD],fD[pD]=null,gD=fD[--pD],fD[pD]=null,hD=fD[--pD],fD[pD]=null}function fs(){return ms(),mD===null?null:{id:hD,overflow:gD}}function ps(e,t){ms(),fD[pD++]=hD,fD[pD++]=gD,fD[pD++]=mD,hD=t.id,gD=t.overflow,mD=e}function ms(){K||console.error(`Expected to be hydrating. This is a bug in React. Please file an issue.`)}function hs(e,t){if(e.return===null){if(bD===null)bD={fiber:e,children:[],serverProps:void 0,serverTail:[],distanceFromLeaf:t};else{if(bD.fiber!==e)throw Error(`Saw multiple hydration diff roots in a pass. This is a bug in React.`);bD.distanceFromLeaf>t&&(bD.distanceFromLeaf=t)}return bD}var n=hs(e.return,t+1).children;return 0<n.length&&n[n.length-1].fiber===e?((n=n[n.length-1]).distanceFromLeaf>t&&(n.distanceFromLeaf=t),n):(t={fiber:e,children:[],serverProps:void 0,serverTail:[],distanceFromLeaf:t},n.push(t),t)}function gs(){K&&console.error(`We should not be hydrating here. This is a bug in React. Please file a bug.`)}function _s(e,t){yD||(e=hs(e,0),e.serverProps=null,t!==null&&(t=b6(t),e.serverTail.push(t)))}function vs(e){var t=1<arguments.length&&arguments[1]!==void 0&&arguments[1],n=``,r=bD;throw r!==null&&(bD=null,n=vr(r)),ws(ss(Error(`Hydration failed because the server rendered `+(t?`text`:`HTML`)+` didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch`+n),e)),CD}function ys(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[a9]=e,t[o9]=r,d2(n,r),n){case`dialog`:n2(`cancel`,t),n2(`close`,t);break;case`iframe`:case`object`:case`embed`:n2(`load`,t);break;case`video`:case`audio`:for(n=0;n<tz.length;n++)n2(tz[n],t);break;case`source`:n2(`error`,t);break;case`img`:case`image`:case`link`:n2(`error`,t),n2(`load`,t);break;case`details`:n2(`toggle`,t);break;case`input`:on(`input`,r),n2(`invalid`,t),yn(t,r),xn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`option`:Cn(t,r);break;case`select`:on(`select`,r),n2(`invalid`,t),En(t,r);break;case`textarea`:on(`textarea`,r),n2(`invalid`,t),er(t,r),nr(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||y2(t.textContent,n)?(r.popover!=null&&(n2(`beforetoggle`,t),n2(`toggle`,t)),r.onScroll!=null&&n2(`scroll`,t),r.onScrollEnd!=null&&n2(`scrollend`,t),r.onClick!=null&&(t.onclick=li),t=!0):t=!1,t||vs(e,!0)}function bs(e){for(_D=e.return;_D;)switch(_D.tag){case 5:case 31:case 13:SD=!1;return;case 27:case 3:SD=!0;return;default:_D=_D.return}}function xs(e){if(e!==_D)return!1;if(!K)return bs(e),K=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||m4(e.type,e.memoizedProps)),n=!n),n&&vD){for(n=vD;n;){var r=hs(e,0),i=b6(n);r.serverTail.push(i),n=i.type===`Suspense`?S6(n):y6(n.nextSibling)}vs(e)}if(bs(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(`Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.`);vD=S6(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(`Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.`);vD=S6(e)}else t===27?(t=vD,w4(e.type)?(e=wB,wB=null,vD=e):vD=t):vD=_D?y6(e.stateNode.nextSibling):null;return!0}function Ss(){vD=_D=null,yD=K=!1}function Cs(){var e=xD;return e!==null&&(EI===null?EI=e:EI.push.apply(EI,e),xD=null),e}function ws(e){xD===null?xD=[e]:xD.push(e)}function Ts(){var e=bD;if(e!==null){bD=null;for(var t=vr(e);0<e.children.length;)e=e.children[0];z(e.fiber,function(){console.error(`A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

%s%s`,`https://react.dev/link/hydration-mismatch`,t)})}}function Es(){tO=eO=null,nO=!1}function ec(e,t,n){L(wD,t._currentValue,e),t._currentValue=n,L(TD,t._currentRenderer,e),t._currentRenderer!==void 0&&t._currentRenderer!==null&&t._currentRenderer!==ED&&console.error(`Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported.`),t._currentRenderer=ED}function tc(e,t){e._currentValue=wD.current;var n=TD.current;oe(TD,t),e._currentRenderer=n,oe(wD,t)}function nc(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}e!==n&&console.error(`Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.`)}function rc(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var s=a;a=i;for(var c=0;c<t.length;c++)if(s.context===t[c]){a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),nc(a.return,n,e),r||(o=null);break e}a=s.next}}else if(i.tag===18){if((o=i.return)===null)throw Error(`We just came from a parent so we must have had a parent. This is a bug in React.`);o.lanes|=n,(a=o.alternate)!==null&&(a.lanes|=n),nc(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,(o=i.alternate)!==null&&(o.lanes|=n),nc(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if((i=o.sibling)!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function ic(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(`Should have a current fiber. This is a bug in React.`);if((o=o.memoizedProps)!==null){var s=i.type;oT(i.pendingProps.value,o.value)||(e===null?e=[s]:e.push(s))}}else if(i===h5.current){if((o=i.alternate)===null)throw Error(`Should have a current fiber. This is a bug in React.`);o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[hV]:e.push(hV))}i=i.return}return e!==null&&rc(t,e,n,r),t.flags|=262144,e!==null}function ac(e){for(e=e.firstContext;e!==null;){if(!oT(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function oc(e){eO=e,tO=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function sc(e){return nO&&console.error(`Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().`),lc(eO,e)}function cc(e,t){return eO===null&&oc(e),lc(e,t)}function lc(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},tO===null){if(e===null)throw Error(`Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().`);tO=t,e.dependencies={lanes:0,firstContext:t,_debugThenableState:null},e.flags|=524288}else tO=tO.next=t;return n}function uc(){return{controller:new rO,data:new Map,refCount:0}}function dc(e){e.controller.signal.aborted&&console.warn(`A cache instance was retained after it was already freed. This likely indicates a bug in React.`),e.refCount++}function fc(e){e.refCount--,0>e.refCount&&console.warn(`A cache instance was released after it was already freed. This likely indicates a bug in React.`),e.refCount===0&&iO(aO,function(){e.controller.abort()})}function pc(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}function mc(e,t,n){e&127?0>SO&&(SO=cO(),CO=lO(t),TO=t,n!=null&&(EO=I(n)),(tI&(yF|bF))!==vF&&(bO=!0,wO=uO),e=g4(),t=h4(),e!==nk||t!==tk?nk=-1.1:t!==null&&(wO=uO),ek=e,tk=t):e&4194048&&0>ok&&(ok=cO(),ck=lO(t),lk=t,n!=null&&(uk=I(n)),0>ak)&&(e=g4(),t=h4(),(e!==pk||t!==fk)&&(pk=-1.1),dk=e,fk=t)}function hc(e){if(0>SO){SO=cO(),CO=e._debugTask==null?null:e._debugTask,(tI&(yF|bF))!==vF&&(wO=uO);var t=g4(),n=h4();t!==nk||n!==tk?nk=-1.1:n!==null&&(wO=uO),ek=t,tk=n}0>ok&&(ok=cO(),ck=e._debugTask==null?null:e._debugTask,0>ak)&&(e=g4(),t=h4(),(e!==pk||t!==fk)&&(pk=-1.1),dk=e,fk=t)}function gc(){var e=_O;return _O=0,e}function _c(e){var t=_O;return _O=e,t}function vc(e){var t=_O;return _O+=e,t}function yc(){J=q=-1.1}function bc(){var e=q;return q=-1.1,e}function xc(e){0<=e&&(q=e)}function Sc(){var e=vO;return vO=-0,e}function Cc(e){0<=e&&(vO=e)}function wc(){var e=yO;return yO=null,e}function Tc(){var e=bO;return bO=!1,e}function Ec(e){gO=cO(),0>e.actualStartTime&&(e.actualStartTime=gO)}function el(e){if(0<=gO){var t=cO()-gO;e.actualDuration+=t,e.selfBaseDuration=t,gO=-1}}function tl(e){if(0<=gO){var t=cO()-gO;e.actualDuration+=t,gO=-1}}function nl(){if(0<=gO){var e=cO(),t=e-gO;gO=-1,_O+=t,vO+=t,J=e}}function rl(e){yO===null&&(yO=[]),yO.push(e),hO===null&&(hO=[]),hO.push(e)}function il(){gO=cO(),0>q&&(q=gO)}function al(e){for(var t=e.child;t;)e.actualDuration+=t.actualDuration,t=t.sibling}function ol(e,t){if(Ck===null){var n=Ck=[];wk=0,Tk=wy(),Ek={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return wk++,t.then(sl,sl),t}function sl(){if(--wk===0&&(-1<ok||(ak=-1.1),sO=null,Ck!==null)){Ek!==null&&(Ek.status=`fulfilled`);var e=Ck;Ck=null,Tk=0,Ek=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function cl(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}function ll(){var e=tA.current;return e===null?nI.pooledCache:e}function ul(e,t){t===null?L(tA,tA.current,e):L(tA,t.pool,e)}function dl(){var e=ll();return e===null?null:{parent:oO._currentValue,pool:e}}function fl(){return{didWarnAboutUncachedPromise:!1,thenables:[]}}function pl(e){return(e=e.status)===`fulfilled`||e===`rejected`}function ml(e,t,n,r){H.actQueue!==null&&(H.didUsePromise=!0);var i=e.thenables;if((n=i[n])===void 0?i.push(t):n!==t&&(e.didWarnAboutUncachedPromise||(e.didWarnAboutUncachedPromise=!0,console.error(`A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.`)),t.then(li,li),t=n),t._debugInfo===void 0){e=performance.now(),i=t.displayName;var a={name:typeof i==`string`?i:`Promise`,start:e,end:e,value:t};t._debugInfo=[{awaited:a}],t.status!==`fulfilled`&&t.status!==`rejected`&&(e=function(){a.end=performance.now()},t.then(e,e))}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw r=t.reason,_l(r),r===void 0&&!(`reason`in t)?Error("A rejected Promise was passed to React without a `reason` property. React threw a generic error from where the Promise was used to assist in identifying the problematic Promise. Make sure that instrumented Promises correctly set the `reason` property when setting `status` to `'rejected'`."):r;default:if(typeof t.status==`string`)t.then(li,li);else{if((e=nI)!==null&&100<e.shellSuspendCounter)throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw r=t.reason,_l(r),r}throw dj=t,fj=!0,uj||r===null||r.alternate!==null||(cj=r,lj=Error(`This library called use() to suspend in a previous render but did not call use() when it finished. This indicates an incorrect use of use(). Learn more: https://react.dev/warnings/conditional-use-of-use`)),ij}}function hl(e){try{return rj(e)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(dj=e,fj=!0,ij):e}}function gl(){if(dj===null)throw Error(`Expected a suspended thenable. This is a bug in React. Please file an issue.`);var e=dj;return dj=null,fj=!1,e}function _l(e){if(e===ij||e===oj)throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.")}function vl(e,t){return e===t?!0:e.tag!==t.tag||e.type!==t.type||e.key!==t.key||e.index!==t.index||e.tag===3&&e.stateNode!==t.stateNode||e.return===null||t.return===null?!1:vl(e.return,t.return)}function yl(e){var t=Y;return e!=null&&(Y=t===null?e:t.concat(e)),t}function bl(){var e=Y;if(e!=null){for(var t=e.length-1;0<=t;t--)if(e[t].name!=null){var n=e[t].debugTask;if(n!=null)return n}}return null}function xl(e,t,n){for(var r=Object.keys(e.props),i=0;i<r.length;i++){var a=r[i];if(a!==`children`&&a!==`key`&&a!==`ref`){t===null&&(t=ns(e,n.mode,0),t._debugInfo=Y,t.return=n),z(t,function(e){console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key`, `ref`, and `children` props.",e)},a);break}}}function Sl(e){var t=mj;return mj+=1,pj===null&&(pj=fl()),ml(pj,e,t,null)}function Cl(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function wl(e,t){throw t.$$typeof===px?Error(`A React Element from an older version of React was rendered. This is not supported. It can happen if:
- Multiple copies of the "react" package is used.
- A library pre-bundled an old copy of "react" or "react/jsx-runtime".
- A compiler tries to "inline" JSX instead of using the runtime.`):(e=Object.prototype.toString.call(t),Error(`Objects are not valid as a React child (found: `+(e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)+`). If you meant to render a collection of children, use an array instead.`))}function Tl(e,t){var n=bl();n===null?wl(e,t):n.run(wl.bind(null,e,t))}function El(e,t){var n=I(e)||`Component`;vj[n]||(vj[n]=!0,t=t.displayName||t.name||`Component`,e.tag===3?console.error(`Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  root.render(%s)`,t,t,t):console.error(`Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.
  <%s>{%s}</%s>`,t,t,n,t,n))}function eu(e,t){var n=bl();n===null?El(e,t):n.run(El.bind(null,e,t))}function tu(e,t){var n=I(e)||`Component`;yj[n]||(yj[n]=!0,t=String(t),e.tag===3?console.error(`Symbols are not valid as a React child.
  root.render(%s)`,t):console.error(`Symbols are not valid as a React child.
  <%s>%s</%s>`,n,t,n))}function nu(e,t){var n=bl();n===null?tu(e,t):n.run(tu.bind(null,e,t))}function ru(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Eo(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function s(e,t,n,r){return t===null||t.tag!==6?(t=is(n,e.mode,r),t.return=e,t._debugOwner=e,t._debugTask=e._debugTask,t._debugInfo=Y,t):(t=i(t,n),t.return=e,t._debugInfo=Y,t)}function c(e,t,n,r){var a=n.type;return a===gx?(t=u(e,t,n.props.children,r,n.key),Cl(t,n),xl(n,t,e),t):t!==null&&(t.elementType===a||xo(t,n)||typeof a==`object`&&a&&a.$$typeof===Tx&&hl(a)===t.type)?(t=i(t,n.props),Cl(t,n),t.return=e,t._debugOwner=n._owner,t._debugInfo=Y,t):(t=ns(n,e.mode,r),Cl(t,n),t.return=e,t._debugInfo=Y,t)}function l(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=os(n,e.mode,r),t.return=e,t._debugInfo=Y,t):(t=i(t,n.children||[]),t.return=e,t._debugInfo=Y,t)}function u(e,t,n,r,a){return t===null||t.tag!==7?(t=rs(n,e.mode,r,a),t.return=e,t._debugOwner=e,t._debugTask=e._debugTask,t._debugInfo=Y,t):(t=i(t,n),t.return=e,t._debugInfo=Y,t)}function d(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=is(``+t,e.mode,n),t.return=e,t._debugOwner=e,t._debugTask=e._debugTask,t._debugInfo=Y,t;if(typeof t==`object`&&t){switch(t.$$typeof){case mx:return n=ns(t,e.mode,n),Cl(n,t),n.return=e,e=yl(t._debugInfo),n._debugInfo=Y,Y=e,n;case hx:return t=os(t,e.mode,n),t.return=e,t._debugInfo=Y,t;case Tx:var r=yl(t._debugInfo);return t=hl(t),e=d(e,t,n),Y=r,e}if(o5(t)||P(t))return n=rs(t,e.mode,n,null),n.return=e,n._debugOwner=e,n._debugTask=e._debugTask,e=yl(t._debugInfo),n._debugInfo=Y,Y=e,n;if(typeof t.then==`function`)return r=yl(t._debugInfo),e=d(e,Sl(t),n),Y=r,e;if(t.$$typeof===bx)return d(e,cc(e,t),n);Tl(e,t)}return typeof t==`function`&&eu(e,t),typeof t==`symbol`&&nu(e,t),null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?s(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case mx:return n.key===i?(i=yl(n._debugInfo),e=c(e,t,n,r),Y=i,e):null;case hx:return n.key===i?l(e,t,n,r):null;case Tx:return i=yl(n._debugInfo),n=hl(n),e=p(e,t,n,r),Y=i,e}if(o5(n)||P(n))return i===null?(i=yl(n._debugInfo),e=u(e,t,n,r,null),Y=i,e):null;if(typeof n.then==`function`)return i=yl(n._debugInfo),e=p(e,t,Sl(n),r),Y=i,e;if(n.$$typeof===bx)return p(e,t,cc(e,n),r);Tl(e,n)}return typeof n==`function`&&eu(e,n),typeof n==`symbol`&&nu(e,n),null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,s(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case mx:return n=e.get(r.key===null?n:r.key)||null,e=yl(r._debugInfo),t=c(t,n,r,i),Y=e,t;case hx:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case Tx:var a=yl(r._debugInfo);return r=hl(r),t=m(e,t,n,r,i),Y=a,t}if(o5(r)||P(r))return n=e.get(n)||null,e=yl(r._debugInfo),t=u(t,n,r,i,null),Y=e,t;if(typeof r.then==`function`)return a=yl(r._debugInfo),t=m(e,t,n,Sl(r),i),Y=a,t;if(r.$$typeof===bx)return m(e,t,n,cc(t,r),i);Tl(t,r)}return typeof r==`function`&&eu(t,r),typeof r==`symbol`&&nu(t,r),null}function h(e,t,n,r){if(typeof n!=`object`||!n)return r;switch(n.$$typeof){case mx:case hx:f(e,t,n);var i=n.key;if(typeof i!=`string`)break;if(r===null){(r=new Set).add(i);break}if(!r.has(i)){r.add(i);break}z(t,function(){console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.",i)});break;case Tx:n=hl(n),h(e,t,n,r)}return r}function _(i,o,s,c){for(var l=null,u=null,f=null,g=o,_=o=0,v=null;g!==null&&_<s.length;_++){g.index>_?(v=g,g=null):v=g.sibling;var y=p(i,g,s[_],c);if(y===null){g===null&&(g=v);break}l=h(i,y,s[_],l),e&&g&&y.alternate===null&&t(i,g),o=a(y,o,_),f===null?u=y:f.sibling=y,f=y,g=v}if(_===s.length)return n(i,g),K&&cs(i,_),u;if(g===null){for(;_<s.length;_++)(g=d(i,s[_],c))!==null&&(l=h(i,g,s[_],l),o=a(g,o,_),f===null?u=g:f.sibling=g,f=g);return K&&cs(i,_),u}for(g=r(g);_<s.length;_++)(v=m(g,i,_,s[_],c))!==null&&(l=h(i,v,s[_],l),e&&(y=v.alternate)!==null&&g.delete(y.key===null?_:y.key),o=a(v,o,_),f===null?u=v:f.sibling=v,f=v);return e&&g.forEach(function(e){return t(i,e)}),K&&cs(i,_),u}function v(i,o,s,c){if(s==null)throw Error(`An iterable object provided no iterator.`);for(var l=null,u=null,f=o,g=o=0,_=null,v=null,y=s.next();f!==null&&!y.done;g++,y=s.next()){f.index>g?(_=f,f=null):_=f.sibling;var b=p(i,f,y.value,c);if(b===null){f===null&&(f=_);break}v=h(i,b,y.value,v),e&&f&&b.alternate===null&&t(i,f),o=a(b,o,g),u===null?l=b:u.sibling=b,u=b,f=_}if(y.done)return n(i,f),K&&cs(i,g),l;if(f===null){for(;!y.done;g++,y=s.next())(f=d(i,y.value,c))!==null&&(v=h(i,f,y.value,v),o=a(f,o,g),u===null?l=f:u.sibling=f,u=f);return K&&cs(i,g),l}for(f=r(f);!y.done;g++,y=s.next())(_=m(f,i,g,y.value,c))!==null&&(v=h(i,_,y.value,v),e&&(y=_.alternate)!==null&&f.delete(y.key===null?g:y.key),o=a(_,o,g),u===null?l=_:u.sibling=_,u=_);return e&&f.forEach(function(e){return t(i,e)}),K&&cs(i,g),l}function y(e,r,a,s){if(typeof a==`object`&&a&&a.type===gx&&a.key===null&&a.props.ref===void 0&&(xl(a,null,e),a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case mx:var c=yl(a._debugInfo);e:{for(var l=a.key;r!==null;){if(r.key===l){if((l=a.type)===gx){if(r.tag===7){n(e,r.sibling),s=i(r,a.props.children),Cl(s,a),s.return=e,s._debugOwner=a._owner,s._debugInfo=Y,xl(a,s,e),e=s;break e}}else if(r.elementType===l||xo(r,a)||typeof l==`object`&&l&&l.$$typeof===Tx&&hl(l)===r.type){n(e,r.sibling),s=i(r,a.props),Cl(s,a),s.return=e,s._debugOwner=a._owner,s._debugInfo=Y,e=s;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===gx?(s=rs(a.props.children,e.mode,s,a.key),Cl(s,a),s.return=e,s._debugOwner=e,s._debugTask=e._debugTask,s._debugInfo=Y,xl(a,s,e),e=s):(s=ns(a,e.mode,s),Cl(s,a),s.return=e,s._debugInfo=Y,e=s)}return e=o(e),Y=c,e;case hx:e:{for(c=a,a=c.key;r!==null;){if(r.key===a){if(r.tag===4&&r.stateNode.containerInfo===c.containerInfo&&r.stateNode.implementation===c.implementation){n(e,r.sibling),s=i(r,c.children||[]),s.return=e,e=s;break e}n(e,r);break}t(e,r),r=r.sibling}s=os(c,e.mode,s),s.return=e,e=s}return o(e);case Tx:return c=yl(a._debugInfo),a=hl(a),e=y(e,r,a,s),Y=c,e}if(o5(a))return _(e,r,a,s);if(P(a)){if(c=a,typeof(a=P(c))!=`function`)throw Error(`An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.`);return(l=a.call(c))===c?(e.tag!==0||Object.prototype.toString.call(e.type)!==`[object GeneratorFunction]`||Object.prototype.toString.call(l)!==`[object Generator]`)&&(gj||console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."),gj=!0):c.entries!==a||hj||(console.error(`Using Maps as children is not supported. Use an array of keyed ReactElements instead.`),hj=!0),v(e,r,l,s)}if(typeof a.then==`function`)return c=yl(a._debugInfo),e=y(e,r,Sl(a),s),Y=c,e;if(a.$$typeof===bx)return y(e,r,cc(e,a),s);Tl(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(c=``+a,r!==null&&r.tag===6?(n(e,r.sibling),s=i(r,c),s.return=e,e=s):(n(e,r),s=is(c,e.mode,s),s.return=e,s._debugOwner=e,s._debugTask=e._debugTask,s._debugInfo=Y,e=s),o(e)):(typeof a==`function`&&eu(e,a),typeof a==`symbol`&&nu(e,a),n(e,r))}return function(e,t,n,r){var i=Y;Y=null;try{mj=0;var a=y(e,t,n,r);return pj=null,a}catch(t){if(t===ij||t===oj)throw t;var o=g(29,t,null,e.mode);o.lanes=r,o.return=e;var s=o._debugInfo=Y;if(o._debugOwner=e._debugOwner,o._debugTask=e._debugTask,s!=null){for(var c=s.length-1;0<=c;c--)if(typeof s[c].stack==`string`){o._debugOwner=s[c],o._debugTask=s[c].debugTask;break}}return o}finally{Y=i}}}function iu(e,t){var n=o5(e);return e=!n&&typeof P(e)==`function`,n||e?(n=n?`array`:`iterable`,console.error(`A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>`,n,t,n),!1):!0}function au(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ou(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function su(e){return{lane:e,tag:Sj,payload:null,callback:null,next:null}}function cu(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,tM===r&&!eM){var i=I(e);console.error(`An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.

Please update the following component: %s`,i),eM=!0}return(tI&yF)===vF?(ho(e,r,t,n),yo(e)):((i=r.pending)===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=yo(e),vo(e,null,n),t)}function lu(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ht(e,n)}}function uu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function du(){if(nM){var e=Ek;if(e!==null)throw e}}function fu(e,t,n,r){nM=!1;var i=e.updateQueue;Ej=!1,tM=i.shared;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?($&f)===f:(r&f)===f){f!==0&&f===Tk&&(nM=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{f=e;var m=s,h=t,g=n;switch(m.tag){case Cj:if(typeof(m=m.payload)==`function`){nO=!0;var _=m.call(g,d,h);if(f.mode&rD){it(!0);try{m.call(g,d,h)}finally{it(!1)}}nO=!1,d=_;break e}d=m;break e;case Tj:f.flags=f.flags&-65537|128;case Sj:if(typeof(_=m.payload)==`function`){if(nO=!0,m=_.call(g,d,h),f.mode&rD){it(!0);try{_.call(g,d,h)}finally{it(!1)}}nO=!1}else m=_;if(m==null)break e;d=V({},d,m);break e;case wj:Ej=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),bI|=o,e.lanes=o,e.memoizedState=d}tM=null}function pu(e,t){if(typeof e!=`function`)throw Error(`Invalid argument passed as callback. Expected a function. Instead received: `+e);e.call(t)}function mu(e,t){var n=e.shared.hiddenCallbacks;if(n!==null)for(e.shared.hiddenCallbacks=null,e=0;e<n.length;e++)pu(n[e],t)}function hu(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)pu(n[e],t)}function gu(e,t){var n=vI;L(iM,n,e),L(rM,t,e),vI=n|t.baseLanes}function _u(e){L(iM,vI,e),L(rM,rM.current,e)}function vu(e){vI=iM.current,oe(rM,e),oe(iM,e)}function yu(e){var t=e.alternate;L(lM,lM.current&sM,e),L(aM,e,e),oM===null&&(t===null||rM.current!==null||t.memoizedState!==null)&&(oM=e)}function bu(e){L(lM,lM.current,e),L(aM,e,e),oM===null&&(oM=e)}function xu(e){e.tag===22?(L(lM,lM.current,e),L(aM,e,e),oM===null&&(oM=e)):Su(e)}function Su(e){L(lM,lM.current,e),L(aM,aM.current,e)}function Cu(e){oe(aM,e),oM===e&&(oM=null),oe(lM,e)}function wu(e,t){L(aM,aM.current,e),L(lM,t,e)}function Tu(e){oe(lM,e),oe(aM,e),oM===e&&(oM=null)}function Eu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||g6(n)||_6(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function ed(){var e=Z;iN===null?iN=[e]:iN.push(e)}function B(){var e=Z;if(iN!==null&&(aN++,iN[aN]!==e)){var t=I(X);if(!gM.has(t)&&(gM.add(t),iN!==null)){for(var n=``,r=0;r<=aN;r++){var i=iN[r],a=r===aN?e:i;for(i=r+1+`. `+i;30>i.length;)i+=` `;i+=a+`
`,n+=i}console.error(`React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks

   Previous render            Next render
   ------------------------------------------------------
%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
`,t,n)}}}function td(e){e==null||o5(e)||console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.",Z,typeof e)}function nd(){var e=I(X);yM.has(e)||(yM.add(e),console.error(`ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.`,e))}function rd(){throw Error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`)}function id(e,t){if(oN)return!1;if(t===null)return console.error(`%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.`,Z),!1;e.length!==t.length&&console.error(`The final argument passed to %s changed size between renders. The order and size of this array must remain constant.

Previous: %s
Incoming: %s`,Z,`[`+t.join(`, `)+`]`,`[`+e.join(`, `)+`]`);for(var n=0;n<t.length&&n<e.length;n++)if(!oT(e[n],t[n]))return!1;return!0}function ad(e,t,n,r,i,a){bM=a,X=t,iN=e===null?null:e._debugHookTypes,aN=-1,oN=e!==null&&e.type!==t.type,(Object.prototype.toString.call(n)===`[object AsyncFunction]`||Object.prototype.toString.call(n)===`[object AsyncGeneratorFunction]`)&&(a=I(X),vM.has(a)||(vM.add(a),console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.",a===null?`An unknown Component`:`<`+a+`>`))),t.memoizedState=null,t.updateQueue=null,t.lanes=0,H.H=e!==null&&e.memoizedState!==null?uN:iN===null?cN:lN,TM=a=(t.mode&rD)!==W;var o=mA(n,r,i);if(TM=!1,wM&&(o=sd(t,n,r,i)),a){it(!0);try{o=sd(t,n,r,i)}finally{it(!1)}}return od(e,t),o}function od(e,t){t._debugHookTypes=iN,t.dependencies===null?tN!==null&&(t.dependencies={lanes:0,firstContext:null,_debugThenableState:tN}):t.dependencies._debugThenableState=tN;var n=tN;if(cj!==null&&vl(cj,t)&&(n!==null||lj===null||uj||(uj=!0,console.error(lj)),lj=cj=null),H.H=sN,n=xM!==null&&xM.next!==null,bM=0,iN=Z=SM=xM=X=null,aN=-1,e!==null&&(e.flags&0x47f00000)!=(t.flags&0x47f00000)&&console.error(`Internal React error: Expected static flag was missing. Please notify the React team.`),CM=!1,eN=0,tN=null,n)throw Error(`Rendered fewer hooks than expected. This may be caused by an accidental early return statement.`);e===null||rP||(e=e.dependencies)!==null&&ac(e)&&(rP=!0),fj?(fj=!1,e=!0):e=!1,e&&(t=I(t)||`Unknown`,_M.has(t)||vM.has(t)||(_M.add(t),console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")))}function sd(e,t,n,r){X=e;var i=0;do{if(wM&&(tN=null),eN=0,wM=!1,i>=rN)throw Error(`Too many re-renders. React limits the number of renders to prevent an infinite loop.`);if(i+=1,oN=!1,SM=xM=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}aN=-1,H.H=dN,a=mA(t,n,r)}while(wM);return a}function cd(){var e=H.H,t=e.useState()[0];return t=typeof t.then==`function`?hd(t):t,e=e.useState()[0],(xM===null?null:xM.memoizedState)!==e&&(X.flags|=1024),t}function ld(){var e=EM!==0;return EM=0,e}function ud(e,t,n){t.updateQueue=e.updateQueue,t.flags=(t.mode&iD)===W?t.flags&-2053:t.flags&-805308421,e.lanes&=~n}function dd(e){if(CM){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}CM=!1}bM=0,iN=SM=xM=X=null,aN=-1,Z=null,wM=!1,eN=EM=0,tN=null}function fd(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return SM===null?X.memoizedState=SM=e:SM=SM.next=e,SM}function pd(){if(xM===null){var e=X.alternate;e=e===null?null:e.memoizedState}else e=xM.next;var t=SM===null?X.memoizedState:SM.next;if(t!==null)SM=t,xM=e;else{if(e===null)throw X.alternate===null?Error(`Update hook called on initial render. This is likely a bug in React. Please file an issue.`):Error(`Rendered more hooks than during the previous render.`);xM=e,e={memoizedState:xM.memoizedState,baseState:xM.baseState,baseQueue:xM.baseQueue,queue:xM.queue,next:null},SM===null?X.memoizedState=SM=e:SM=SM.next=e}return SM}function md(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function hd(e){var t=eN;return eN+=1,tN===null&&(tN=fl()),e=ml(tN,e,t,X),t=X,(SM===null?t.memoizedState:SM.next)===null&&(t=t.alternate,H.H=t!==null&&t.memoizedState!==null?uN:cN),e}function gd(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return hd(e);if(e.$$typeof===r5)return;if(e.$$typeof===bx)return sc(e)}throw Error(`An unsupported type was passed to use(): `+String(e))}function _d(e){var t=null,n=X.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=X.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=md(),X.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0||oN)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=t5;else n.length!==e&&console.error(`Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.`,n.length,e);return t.index++,n}function vd(e,t){return typeof t==`function`?t(e):t}function yd(e,t,n){var r=fd();if(n!==void 0){var i=n(t);if(TM){it(!0);try{n(t)}finally{it(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=tm.bind(null,X,e),[r.memoizedState,e]}function bd(e){return xd(pd(),xM,e)}function xd(e,t,n){var r=e.queue;if(r===null)throw Error(`Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)`);r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue!==i&&console.error(`Internal error: Expected work-in-progress queue to be a clone. This is a bug in React.`),t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var s=o=null,c=null,l=t,u=!1;do{var d=l.lane&-536870913;if(d===l.lane?(bM&d)===d:($&d)===d){var f=l.revertLane;if(f===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),d===Tk&&(u=!0);else if((bM&f)===f){l=l.next,f===Tk&&(u=!0);continue}else d={lane:0,revertLane:l.revertLane,gesture:null,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null},c===null?(s=c=d,o=a):c=c.next=d,X.lanes|=f,bI|=f;d=l.action,TM&&n(a,d),a=l.hasEagerState?l.eagerState:n(a,d)}else f={lane:d,revertLane:l.revertLane,gesture:l.gesture,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null},c===null?(s=c=f,o=a):c=c.next=f,X.lanes|=d,bI|=d;l=l.next}while(l!==null&&l!==t);if(c===null?o=a:c.next=s,!oT(a,e.memoizedState)&&(rP=!0,u&&(n=Ek)!==null))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=c,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Sd(e){var t=pd(),n=t.queue;if(n===null)throw Error(`Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)`);n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);oT(a,t.memoizedState)||(rP=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function Cd(e,t,n){var r=X,i=fd();if(K){if(n===void 0)throw Error(`Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.`);var a=n();hM||a===n()||(console.error(`The result of getServerSnapshot should be cached to avoid an infinite loop`),hM=!0)}else{if(a=t(),hM||(n=t(),oT(a,n)||(console.error(`The result of getSnapshot should be cached to avoid an infinite loop`),hM=!0)),nI===null)throw Error(`Expected a work-in-progress root. This is a bug in React. Please file an issue.`);$&127||Td(r,t,a)}return i.memoizedState=a,n={value:a,getSnapshot:t},i.queue=n,Ef(ef.bind(null,r,n,e),[e]),r.flags|=2048,Sf(dM|mM,{destroy:void 0},Ed.bind(null,r,n,a,t),null),a}function wd(e,t,n){var r=X,i=pd(),a=K;if(a){if(n===void 0)throw Error(`Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.`);n=n()}else if(n=t(),!hM){var o=t();oT(n,o)||(console.error(`The result of getSnapshot should be cached to avoid an infinite loop`),hM=!0)}if((o=!oT((xM||i).memoizedState,n))&&(i.memoizedState=n,rP=!0),i=i.queue,Tf(2048,mM,ef.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||SM!==null&&(SM.memoizedState.tag&dM)!==uM,Sf(e?dM|mM:mM,{destroy:void 0},Ed.bind(null,r,i,n,t),null),e){if(r.flags|=2048,nI===null)throw Error(`Expected a work-in-progress root. This is a bug in React. Please file an issue.`);a||bM&127||Td(r,t,n)}return n}function Td(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=X.updateQueue)===null?(t=md(),X.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function Ed(e,t,n,r){t.value=n,t.getSnapshot=r,tf(t)&&nf(e)}function ef(e,t,n){return n(function(){tf(t)&&(mc(2,`updateSyncExternalStore()`,e),nf(e))})}function tf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!oT(e,n)}catch{return!0}}function nf(e){var t=_o(e,2);t!==null&&y0(t,e,2)}function rf(e){var t=fd();if(typeof e==`function`){var n=e;if(e=n(),TM){it(!0);try{n()}finally{it(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vd,lastRenderedState:e},t}function af(e){e=rf(e);var t=e.queue,n=nm.bind(null,X,t);return t.dispatch=n,[e.memoizedState,n]}function of(e){var t=fd();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=im.bind(null,X,!0,n),n.dispatch=t,[e,t]}function sf(e,t){return cf(pd(),xM,e,t)}function cf(e,t,n,r){return e.baseState=n,xd(e,xM,typeof r==`function`?r:vd)}function lf(e,t){var n=pd();return xM===null?(n.baseState=e,[e,n.queue.dispatch]):cf(n,xM,e,t)}function uf(e,t,n,r,i){if(am(e))throw Error(`Cannot update action state while rendering.`);if((e=t.action)!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};H.T===null?a.isTransition=!1:n(!0),r(a),(n=t.pending)===null?(a.next=t.pending=a,df(t,a)):(a.next=n.next,t.pending=n.next=a)}}function df(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=H.T,o={};o.types=a===null?null:a.types,o._updatedFibers=new Set,H.T=o;try{var s=n(i,r),c=H.S;c!==null&&c(o,s),ff(e,t,s)}catch(n){mf(e,t,n)}finally{a!==null&&o.types!==null&&(a.types!==null&&a.types!==o.types&&console.error(`We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React.`),a.types=o.types),H.T=a,a===null&&o._updatedFibers&&(e=o._updatedFibers.size,o._updatedFibers.clear(),10<e&&console.warn(`Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.`))}}else try{o=n(i,r),ff(e,t,o)}catch(n){mf(e,t,n)}}function ff(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?(H.asyncTransitions++,n.then(gp,gp),n.then(function(n){pf(e,t,n)},function(n){return mf(e,t,n)}),t.isTransition||console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")):pf(e,t,n)}function pf(e,t,n){t.status=`fulfilled`,t.value=n,hf(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,df(e,n)))}function mf(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,hf(t),t=t.next;while(t!==r)}e.action=null}function hf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function gf(e,t){return t}function _f(e,t){if(K){var n=nI.formState;if(n!==null){e:{var r=X;if(K){if(vD){t:{for(var i=vD,a=SD;i.nodeType!==8;)if(!a||(i=y6(i.nextSibling))===null){i=null;break t}a=i.data,i=a===nB||a===rB?i:null}if(i){vD=y6(i.nextSibling),r=i.data===nB;break e}}vs(r)}r=!1}r&&(t=n[0])}}return n=fd(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gf,lastRenderedState:t},n.queue=r,n=nm.bind(null,X,r),r.dispatch=n,r=rf(!1),a=im.bind(null,X,!1,r.queue),r=fd(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=uf.bind(null,X,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function vf(e){return yf(pd(),xM,e)}function yf(e,t,n){if(t=xd(e,t,gf)[0],e=bd(vd)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=hd(t)}catch(e){throw e===ij?oj:e}else r=t;t=pd();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(X.flags|=2048,Sf(dM|mM,{destroy:void 0},bf.bind(null,i,n),null)),[r,a,e]}function bf(e,t){e.action=t}function xf(e){var t=pd(),n=xM;if(n!==null)return yf(t,n,e);pd(),t=t.memoizedState,n=pd();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Sf(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=X.updateQueue)===null&&(t=md(),X.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Cf(e){var t=fd();return e={current:e},t.memoizedState=e}function wf(e,t,n,r){var i=fd();X.flags|=e,i.memoizedState=Sf(dM|t,{destroy:void 0},n,r===void 0?null:r)}function Tf(e,t,n,r){var i=pd();r=r===void 0?null:r;var a=i.memoizedState.inst;xM!==null&&r!==null&&id(r,xM.memoizedState.deps)?i.memoizedState=Sf(t,a,n,r):(X.flags|=e,i.memoizedState=Sf(dM|t,a,n,r))}function Ef(e,t){(X.mode&iD)===W?wf(8390656,mM,e,t):wf(545261568,mM,e,t)}function ep(e){X.flags|=4;var t=X.updateQueue;if(t===null)t=md(),X.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function tp(e){var t=fd(),n={impl:e};return t.memoizedState=n,function(){if((tI&yF)!==vF)throw Error(`A function wrapped in useEffectEvent can't be called during rendering.`);return n.impl.apply(void 0,arguments)}}function np(e){var t=pd().memoizedState;return ep({ref:t,nextImpl:e}),function(){if((tI&yF)!==vF)throw Error(`A function wrapped in useEffectEvent can't be called during rendering.`);return t.impl.apply(void 0,arguments)}}function rp(e,t){var n=4194308;return(X.mode&iD)!==W&&(n|=268435456),wf(n,pM,e,t)}function ip(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return t.hasOwnProperty(`current`)||console.error(`Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.`,`an object with keys {`+Object.keys(t).join(`, `)+`}`),e=e(),t.current=e,function(){t.current=null}}function ap(e,t,n){typeof t!=`function`&&console.error(`Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.`,t===null?`null`:typeof t),n=n==null?null:n.concat([e]);var r=4194308;(X.mode&iD)!==W&&(r|=268435456),wf(r,pM,ip.bind(null,t,e),n)}function op(e,t,n){typeof t!=`function`&&console.error(`Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.`,t===null?`null`:typeof t),n=n==null?null:n.concat([e]),Tf(4,pM,ip.bind(null,t,e),n)}function sp(e,t){return fd().memoizedState=[e,t===void 0?null:t],e}function cp(e,t){var n=pd();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&id(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function lp(e,t){var n=fd();t=t===void 0?null:t;var r=e();if(TM){it(!0);try{e()}finally{it(!1)}}return n.memoizedState=[r,t],r}function up(e,t){var n=pd();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&id(t,r[1]))return r[0];if(r=e(),TM){it(!0);try{e()}finally{it(!1)}}return n.memoizedState=[r,t],r}function dp(e,t){return mp(fd(),e,t)}function fp(e,t){return hp(pd(),xM.memoizedState,e,t)}function pp(e,t){var n=pd();return xM===null?mp(n,e,t):hp(n,xM.memoizedState,e,t)}function mp(e,t,n){return n===void 0||bM&0x40000000&&!($&261930)?e.memoizedState=t:(e.memoizedState=n,e=_0(),X.lanes|=e,bI|=e,n)}function hp(e,t,n,r){return oT(n,t)?n:rM.current===null?!(bM&106)||bM&0x40000000&&!($&261930)?(rP=!0,e.memoizedState=n):(e=_0(),X.lanes|=e,bI|=e,t):(e=mp(e,n,r),oT(e,t)||(rP=!0),e)}function gp(){H.asyncTransitions--}function _p(e,t,n,r,i){var a=s5.p;s5.p=a!==0&&a<t9?a:t9;var o=H.T,s={};s.types=o===null?null:o.types,s._updatedFibers=new Set,H.T=s,im(e,!1,t,n);try{var c=i(),l=H.S;if(l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`){H.asyncTransitions++,c.then(gp,gp);var u=cl(c,r);rm(e,t,u,g0(e))}else rm(e,t,r,g0(e))}catch(n){rm(e,t,{then:function(){},status:`rejected`,reason:n},g0(e))}finally{s5.p=a,o!==null&&s.types!==null&&(o.types!==null&&o.types!==s.types&&console.error(`We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React.`),o.types=s.types),H.T=o,o===null&&s._updatedFibers&&(e=s._updatedFibers.size,s._updatedFibers.clear(),10<e&&console.warn(`Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.`))}}function vp(e,t,n,r){if(e.tag!==5)throw Error(`Expected the form instance to be a HostComponent. This is a bug in React.`);var i=yp(e).queue;hc(e),_p(e,i,t,mV,n===null?u:function(){return bp(e),n(r)})}function yp(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:mV,baseState:mV,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vd,lastRenderedState:mV},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vd,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function bp(e){H.T===null&&console.error(`requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.`);var t=yp(e);t.next===null&&(t=e.alternate.memoizedState),rm(e,t.next.queue,{},g0(e))}function xp(){var e=rf(!1);return e=_p.bind(null,X,e.queue,!0,!1),fd().memoizedState=e,[!1,e]}function Sp(){var e=bd(vd)[0],t=pd().memoizedState;return[typeof e==`boolean`?e:hd(e),t]}function Cp(){var e=Sd(vd)[0],t=pd().memoizedState;return[typeof e==`boolean`?e:hd(e),t]}function wp(){return sc(hV)}function Tp(){var e=fd(),t=nI.identifierPrefix;if(K){var n=gD,r=hD;n=(r&~(1<<32-x7(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=EM++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=nN++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t}function Ep(){return fd().memoizedState=em.bind(null,X)}function em(e,t){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var r=g0(n),i=su(r),a=cu(n,i,r);a!==null&&(mc(r,`refresh()`,e),y0(a,n,r),lu(a,n,r)),e=uc(),t!=null&&a!==null&&console.error(`The seed argument is not enabled outside experimental channels.`),i.payload={cache:e};return}n=n.return}}function tm(e,t,n){var r=arguments;typeof r[3]==`function`&&console.error(`State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().`),r=g0(e);var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};am(e)?om(t,i):(i=go(e,t,i,r))!==null&&(mc(r,`dispatch()`,e),y0(i,e,r),sm(i,t,r))}function nm(e,t,n){var r=arguments;typeof r[3]==`function`&&console.error(`State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect().`),r=g0(e),rm(e,t,n,r)&&mc(r,`setState()`,e)}function rm(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(am(e))om(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null){var o=H.H;H.H=pN;try{var s=t.lastRenderedState,c=a(s,n);if(i.hasEagerState=!0,i.eagerState=c,oT(c,s))return ho(e,t,i,0),nI===null&&mo(),!1}catch{}finally{H.H=o}}if((n=go(e,t,i,r))!==null)return y0(n,e,r),sm(n,t,r),!0}return!1}function im(e,t,n,r){if(H.T===null&&Tk===0&&console.error(`An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition.`),r={lane:2,revertLane:wy(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},am(e)){if(t)throw Error(`Cannot update optimistic state while rendering.`);console.error(`Cannot call startTransition while rendering.`)}else(t=go(e,n,r,2))!==null&&(mc(2,`setOptimistic()`,e),y0(t,e,2))}function am(e){var t=e.alternate;return e===X||t!==null&&t===X}function om(e,t){wM=CM=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function sm(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ht(e,n)}}function cm(e){if(e!==null&&typeof e!=`function`){var t=String(e);TN.has(t)||(TN.add(t),console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.",e))}}function lm(e,t,n,r){var i=e.memoizedState,a=n(r,i);if(e.mode&rD){it(!0);try{a=n(r,i)}finally{it(!1)}}a===void 0&&(t=F(t)||`Component`,xN.has(t)||(xN.add(t),console.error(`%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.`,t))),i=a==null?i:V({},i,a),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}function um(e,t,n,r,i,a,o){var s=e.stateNode;if(typeof s.shouldComponentUpdate==`function`){if(n=s.shouldComponentUpdate(r,a,o),e.mode&rD){it(!0);try{n=s.shouldComponentUpdate(r,a,o)}finally{it(!1)}}return n===void 0&&console.error(`%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.`,F(t)||`Component`),n}return t.prototype&&t.prototype.isPureReactComponent?!la(n,r)||!la(i,a):!0}function dm(e,t,n,r){var i=t.state;typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==i&&(e=I(e)||`Component`,gN.has(e)||(gN.add(e),console.error(`%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.`,e)),EN.enqueueReplaceState(t,t.state,null))}function fm(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=V({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function pm(e){nE(e),console.warn(`%s

%s
`,eP?`An error occurred in the <`+eP+`> component.`:`An error occurred in one of your React components.`,`Consider adding an error boundary to your tree to customize error handling behavior.
Visit https://react.dev/link/error-boundaries to learn more about error boundaries.`)}function mm(e){var t=eP?`The above error occurred in the <`+eP+`> component.`:`The above error occurred in one of your React components.`,n=`React will try to recreate this component tree from scratch using the error boundary you provided, `+((tP||`Anonymous`)+`.`);if(typeof e==`object`&&e&&typeof e.environmentName==`string`){var r=e.environmentName;typeof(e=[`%o

%s

%s
`,e,t,n].slice(0))[0]==`string`?e.splice(0,1,gV+` `+e[0],_V,yV+r+yV,vV):e.splice(0,0,gV,_V,yV+r+yV,vV),e.unshift(console),r=bV.apply(console.error,e),r()}else console.error(`%o

%s

%s
`,e,t,n)}function hm(e){nE(e)}function gm(e,t){try{eP=t.source?I(t.source):null,tP=null;var n=t.value;H.actQueue===null?(0,e.onUncaughtError)(n,{componentStack:t.stack}):H.thrownErrors.push(n)}catch(e){setTimeout(function(){throw e})}}function _m(e,t,n){try{eP=n.source?I(n.source):null,tP=I(t),(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function vm(e,t,n){return n=su(n),n.tag=Tj,n.payload={element:null},n.callback=function(){z(t.source,gm,e,t)},n}function ym(e){return e=su(e),e.tag=Tj,e}function bm(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){So(n),z(r.source,_m,t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){So(n),z(r.source,_m,t,n,r),typeof i!=`function`&&(cL===null?cL=new Set([this]):cL.add(this)),SA(this,r),typeof i==`function`||!(n.lanes&2)&&console.error(`%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.`,I(n)||`Unknown`)})}function xm(e,t,n,r,i){if(n.flags|=32768,b7&&my(e,i),typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&ic(t,n,i,!0),K&&(yD=!0),(n=aM.current)!==null){switch(n.tag){case 31:case 13:case 19:return oM===null?ov():n.alternate===null&&yI===xF&&(yI=wF),n.flags&=-257,n.flags|=65536,n.lanes=i,r===sj?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),ay(e,r,i)),!1;case 22:return n.flags|=65536,r===sj?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),ay(e,r,i)),!1}throw Error(`Unexpected Suspense handler tag (`+n.tag+`). This is a bug in React.`)}return ay(e,r,i),ov(),!1}if(K)return yD=!0,(t=aM.current)===null?(r!==CD&&ws(ss(Error(`There was an error while hydrating but React was able to recover by instead client rendering the entire root.`,{cause:r}),n)),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=ss(r,n),i=vm(e.stateNode,r,i),uu(e,i),yI!==TF&&(yI=CF)):(t.tag===19&&console.error(`SuspenseList should never catch while hydrating. This is a bug in React.`),!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==CD&&ws(ss(Error(`There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.`,{cause:r}),n))),!1;var a=ss(Error(`There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.`,{cause:r}),n);if(TI===null?TI=[a]:TI.push(a),yI!==TF&&(yI=CF),t===null)return!0;r=ss(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=vm(n.stateNode,r,e),uu(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(cL===null||!cL.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=ym(i),bm(i,e,n,r),uu(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}function Sm(e,t,n,r){t.child=e===null?xj(t,null,n,r):bj(t,e.child,n,r)}function Cm(e,t,n,r,i){n=n.render;var a=bo(n);if(a!==n&&(n=a,e!==null&&(rP=!0)),a=t.ref,`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return oc(t),r=ad(e,t,n,o,a,i),s=ld(),e!==null&&!rP?(ud(e,t,i),wh(e,t,i)):(K&&s&&us(t),t.flags|=1,Sm(e,t,r,i),t.child)}function wm(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!To(a)&&a.defaultProps===void 0&&n.compare===null?(n=bo(a),t.tag=15,t.type=n,uh(t,a),Tm(e,t,n,r,i)):(e=ts(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Th(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?la:n,n(o,r)&&e.ref===t.ref)return wh(e,t,i)}return t.flags|=1,e=Eo(a,r),e.ref=t.ref,e.return=t,t.child=e}function Tm(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(la(a,r)&&e.ref===t.ref&&t.type===e.type){if(rP=!1,t.pendingProps=r=a,Th(e,i))e.flags&131072&&(rP=!0);else return t.lanes=e.lanes,wh(e,t,i)}}return oh(e,t,n,r,i)}function Em(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:xE,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return th(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ul(t,a===null?null:a.cachePool),a===null?_u(t):gu(t,a),xu(t);else return r=t.lanes=536870912,th(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&ul(t,null),_u(t),Su(t)):(ul(t,a.cachePool),gu(t,a),Su(t),t.memoizedState=null);return Sm(e,t,i,n),t.child}function eh(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:xE,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function th(e,t,n,r,i){var a=ll();return a=a===null?null:{parent:oO._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&ul(t,null),_u(t),xu(t),e!==null&&ic(e,t,r,!0),t.childLanes=i,null}function nh(e,t){var n=t.hidden;return n!==void 0&&console.error(`<Activity> doesn't accept a hidden prop. Use mode="hidden" instead.
- <Activity %s>
+ <Activity %s>`,!0===n?`hidden`:!1===n?`hidden={false}`:`hidden={...}`,n?`mode="hidden"`:`mode="visible"`),t=hh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function rh(e,t,n){return bj(t,e.child,null,n),e=nh(t,t.pendingProps),e.flags|=2,Cu(t),t.memoizedState=null,e}function ih(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(K){if(r.mode===`hidden`)return e=nh(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},eh(null,e);if(bu(t),(e=vD)?(n=h6(e,SD),(n=n!==null&&n.data===yz?n:null)!==null&&(r={dehydrated:n,treeContext:fs(),retryLane:536870912,hydrationErrors:null},t.memoizedState=r,r=as(n),r.return=t,t.child=r,_D=t,vD=null)):n=null,n===null)throw _s(t,e),vs(t);return t.lanes=536870912,null}return nh(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(bu(t),i){if(t.flags&256)t.flags&=-257,t=rh(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(`Client rendering an Activity suspended it again. This is a bug in React.`)}else if(gs(),n&536870912&&av(t),rP||ic(e,t,n,!1),i=(n&e.childLanes)!==0,rP||i){if(rM.current===null){if((r=nI)!==null&&(o=gt(r,n))!==0&&o!==a.retryLane)throw a.retryLane=o,_o(e,o),y0(r,e,o),nP;ov()}t=rh(e,t,n)}else e=a.treeContext,vD=y6(o.nextSibling),_D=t,K=!0,xD=null,yD=!1,bD=null,SD=!1,e!==null&&ps(t,e),t=nh(t,r),t.flags|=0x8001000;return t}return a=e.child,r={mode:r.mode,children:r.children},n&536870912&&(n&e.lanes)!==0&&av(t),e=Eo(a,r),e.ref=t.ref,t.child=e,e.return=t,e}function ah(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(`Expected ref to be a function, an object returned by React.createRef(), or undefined/null.`);(e===null||e.ref!==n)&&(t.flags|=4194816)}}function oh(e,t,n,r,i){if(n.prototype&&typeof n.prototype.render==`function`){var a=F(n)||`Unknown`;iP[a]||(console.error(`The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.`,a,a),iP[a]=!0)}return t.mode&rD&&nA.recordLegacyContextWarning(t,null),e===null&&(uh(t,t.type),n.contextTypes&&(a=F(n)||`Unknown`,oP[a]||(oP[a]=!0,console.error(`%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)`,a)))),oc(t),n=ad(e,t,n,r,void 0,i),r=ld(),e!==null&&!rP?(ud(e,t,i),wh(e,t,i)):(K&&r&&us(t),t.flags|=1,Sm(e,t,n,i),t.child)}function sh(e,t,n,r,i,a){return oc(t),aN=-1,oN=e!==null&&e.type!==t.type,t.updateQueue=null,n=sd(t,r,n,i),od(e,t),r=ld(),e!==null&&!rP?(ud(e,t,a),wh(e,t,a)):(K&&r&&us(t),t.flags|=1,Sm(e,t,n,a),t.child)}function ch(e,t,n,r,i){switch(s(t)){case!1:var a=t.stateNode,o=new t.type(t.memoizedProps,a.context).state;a.updater.enqueueSetState(a,o,null);break;case!0:t.flags|=128,t.flags|=65536,a=Error(`Simulated error coming from DevTools`);var c=i&-i;if(t.lanes|=c,(o=nI)===null)throw Error(`Expected a work-in-progress root. This is a bug in React. Please file an issue.`);c=ym(c),bm(c,o,t,ss(a,t)),uu(t,c)}if(oc(t),t.stateNode===null){if(o=EE,a=n.contextType,`contextType`in n&&a!==null&&(a===void 0||a.$$typeof!==bx)&&!wN.has(n)&&(wN.add(n),c=a===void 0?` However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file.`:typeof a==`object`?a.$$typeof===yx?` Did you accidentally pass the Context.Consumer instead?`:` However, it is set to an object with keys {`+Object.keys(a).join(`, `)+`}.`:` However, it is set to a `+typeof a+`.`,console.error(`%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s`,F(n)||`Component`,c)),typeof a==`object`&&a&&(o=sc(a)),a=new n(r,o),t.mode&rD){it(!0);try{a=new n(r,o)}finally{it(!1)}}if(o=t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=EN,t.stateNode=a,a._reactInternals=t,a._reactInternalInstance=hN,typeof n.getDerivedStateFromProps==`function`&&o===null&&(o=F(n)||`Component`,_N.has(o)||(_N.add(o),console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.",o,a.state===null?`null`:`undefined`,o))),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`){var l=c=o=null;if(typeof a.componentWillMount==`function`&&!0!==a.componentWillMount.__suppressDeprecationWarning?o=`componentWillMount`:typeof a.UNSAFE_componentWillMount==`function`&&(o=`UNSAFE_componentWillMount`),typeof a.componentWillReceiveProps==`function`&&!0!==a.componentWillReceiveProps.__suppressDeprecationWarning?c=`componentWillReceiveProps`:typeof a.UNSAFE_componentWillReceiveProps==`function`&&(c=`UNSAFE_componentWillReceiveProps`),typeof a.componentWillUpdate==`function`&&!0!==a.componentWillUpdate.__suppressDeprecationWarning?l=`componentWillUpdate`:typeof a.UNSAFE_componentWillUpdate==`function`&&(l=`UNSAFE_componentWillUpdate`),o!==null||c!==null||l!==null){a=F(n)||`Component`;var u=typeof n.getDerivedStateFromProps==`function`?`getDerivedStateFromProps()`:`getSnapshotBeforeUpdate()`;yN.has(a)||(yN.add(a),console.error(`Unsafe legacy lifecycles will not be called for components using new component APIs.

%s uses %s but also contains the following legacy lifecycles:%s%s%s

The above lifecycles should be removed. Learn more about this warning here:
https://react.dev/link/unsafe-component-lifecycles`,a,u,o===null?``:`
  `+o,c===null?``:`
  `+c,l===null?``:`
  `+l))}}a=t.stateNode,o=F(n)||`Component`,a.render||(n.prototype&&typeof n.prototype.render==`function`?console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?",o):console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.",o)),!a.getInitialState||a.getInitialState.isReactClassApproved||a.state||console.error(`getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?`,o),a.getDefaultProps&&!a.getDefaultProps.isReactClassApproved&&console.error(`getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.`,o),a.contextType&&console.error(`contextType was defined as an instance property on %s. Use a static property to define contextType instead.`,o),n.childContextTypes&&!CN.has(n)&&(CN.add(n),console.error(`%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)`,o)),n.contextTypes&&!SN.has(n)&&(SN.add(n),console.error(`%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)`,o)),typeof a.componentShouldUpdate==`function`&&console.error(`%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.`,o),n.prototype&&n.prototype.isPureReactComponent&&a.shouldComponentUpdate!==void 0&&console.error(`%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.`,F(n)||`A pure component`),typeof a.componentDidUnmount==`function`&&console.error(`%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?`,o),typeof a.componentDidReceiveProps==`function`&&console.error(`%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().`,o),typeof a.componentWillRecieveProps==`function`&&console.error(`%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?`,o),typeof a.UNSAFE_componentWillRecieveProps==`function`&&console.error(`%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?`,o),c=a.props!==r,a.props!==void 0&&c&&console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.",o),a.defaultProps&&console.error(`Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.`,o,o),typeof a.getSnapshotBeforeUpdate!=`function`||typeof a.componentDidUpdate==`function`||vN.has(n)||(vN.add(n),console.error(`%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.`,F(n))),typeof a.getDerivedStateFromProps==`function`&&console.error(`%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.`,o),typeof a.getDerivedStateFromError==`function`&&console.error(`%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.`,o),typeof n.getSnapshotBeforeUpdate==`function`&&console.error(`%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.`,o),(c=a.state)&&(typeof c!=`object`||o5(c))&&console.error(`%s.state: must be set to an object or null`,o),typeof a.getChildContext==`function`&&typeof n.childContextTypes!=`object`&&console.error(`%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().`,o),a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},au(t),o=n.contextType,a.context=typeof o==`object`&&o?sc(o):EE,a.state===r&&(o=F(n)||`Component`,bN.has(o)||(bN.add(o),console.error(`%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.`,o))),t.mode&rD&&nA.recordLegacyContextWarning(t,a),nA.recordUnsafeLifecycleWarnings(t,a),a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(lm(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&(console.error(`%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.`,I(t)||`Component`),EN.enqueueReplaceState(a,a.state,null)),fu(t,r,a,i),du(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),(t.mode&iD)!==W&&(t.flags|=268435456),a=!0}else if(e===null){a=t.stateNode;var d=t.memoizedProps;c=fm(n,d),a.props=c;var f=a.context;l=n.contextType,o=EE,typeof l==`object`&&l&&(o=sc(l)),u=n.getDerivedStateFromProps,l=typeof u==`function`||typeof a.getSnapshotBeforeUpdate==`function`,d=t.pendingProps!==d,l||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(d||f!==o)&&dm(t,a,r,o),Ej=!1;var p=t.memoizedState;a.state=p,fu(t,r,a,i),du(),f=t.memoizedState,d||p!==f||Ej?(typeof u==`function`&&(lm(t,n,u,r),f=t.memoizedState),(c=Ej||um(t,n,c,r,p,f,o))?(l||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308),(t.mode&iD)!==W&&(t.flags|=268435456)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),(t.mode&iD)!==W&&(t.flags|=268435456),t.memoizedProps=r,t.memoizedState=f),a.props=r,a.state=f,a.context=o,a=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),(t.mode&iD)!==W&&(t.flags|=268435456),a=!1)}else{a=t.stateNode,ou(e,t),o=t.memoizedProps,l=fm(n,o),a.props=l,u=t.pendingProps,p=a.context,f=n.contextType,c=EE,typeof f==`object`&&f&&(c=sc(f)),d=n.getDerivedStateFromProps,(f=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==u||p!==c)&&dm(t,a,r,c),Ej=!1,p=t.memoizedState,a.state=p,fu(t,r,a,i),du();var m=t.memoizedState;o!==u||p!==m||Ej||e!==null&&e.dependencies!==null&&ac(e.dependencies)?(typeof d==`function`&&(lm(t,n,d,r),m=t.memoizedState),(l=Ej||um(t,n,l,r,p,m,c)||e!==null&&e.dependencies!==null&&ac(e.dependencies))?(f||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,m,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,m,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=m),a.props=r,a.state=m,a.context=c,a=l):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),a=!1)}if(c=a,ah(e,t),o=!!(t.flags&128),c||o){if(c=t.stateNode,Ce(t),o&&typeof n.getDerivedStateFromError!=`function`)n=null,gO=-1;else if(n=gA(c),t.mode&rD){it(!0);try{gA(c)}finally{it(!1)}}t.flags|=1,e!==null&&o?(t.child=bj(t,e.child,null,i),t.child=bj(t,null,n,i)):Sm(e,t,n,i),t.memoizedState=c.state,e=t.child}else e=wh(e,t,i);return i=t.stateNode,a&&i.props!==r&&(cP||console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.",I(t)||`a component`),cP=!0),e}function lh(e,t,n,r){return Ss(),t.flags|=256,Sm(e,t,n,r),t.child}function uh(e,t){t&&t.childContextTypes&&console.error(`childContextTypes cannot be defined on a function component.
  %s.childContextTypes = ...`,t.displayName||t.name||`Component`),typeof t.getDerivedStateFromProps==`function`&&(e=F(t)||`Unknown`,sP[e]||(console.error(`%s: Function components do not support getDerivedStateFromProps.`,e),sP[e]=!0)),typeof t.contextType==`object`&&t.contextType!==null&&(t=F(t)||`Unknown`,aP[t]||(console.error(`%s: Function components do not support contextType.`,t),aP[t]=!0))}function dh(e){return{baseLanes:e,cachePool:dl()}}function fh(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=CI),e}function ph(e,t,n){var r=t.pendingProps;o(t)&&(t.flags|=128);var i=!1,a=!!(t.flags&128),s;if((s=a)||(s=e!==null&&e.memoizedState===null?!1:(lM.current&cM)!==0),s&&(i=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(K){if(i?yu(t):Su(t),(e=vD)?(n=h6(e,SD),(n=n!==null&&n.data!==yz?n:null)!==null&&(s={dehydrated:n,treeContext:fs(),retryLane:536870912,hydrationErrors:null},t.memoizedState=s,s=as(n),s.return=t,t.child=s,_D=t,vD=null)):n=null,n===null)throw _s(t,e),vs(t);return t.lanes=_6(n)?32:536870912,null}return a=r.children,r=r.fallback,i?(Su(t),i=t.mode,a=hh({mode:`hidden`,children:a},i),r=rs(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=dh(n),r.childLanes=fh(e,s,n),t.memoizedState=fP,eh(null,r)):(yu(t),mh(t,a))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return _h(e,t,a,s,r,l,c,n)}return i?(Su(t),i=r.fallback,a=t.mode,c=e.child,l=c.sibling,r=Eo(c,{mode:`hidden`,children:r.children}),r.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(i=rs(i,a,n,null),i.flags|=2):i=Eo(l,i),i.return=t,r.return=t,r.sibling=i,t.child=r,eh(null,r),r=t.child,(i=e.child.memoizedState)===null?i=dh(n):((a=i.cachePool)===null?a=dl():(c=oO._currentValue,a=a.parent===c?a:{parent:c,pool:c}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=fh(e,s,n),t.memoizedState=fP,eh(e.child,r)):(c!==null&&(n&62914560)===n&&(n&e.lanes)!==0&&av(t),yu(t),n=e.child,e=n.sibling,n=Eo(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function mh(e,t){return t=hh({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function hh(e,t){return e=g(22,e,null,t),e.lanes=0,e}function gh(e,t,n){return bj(t,e.child,null,n),e=mh(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function _h(e,t,n,r,i,a,o,s){if(n){if(t.flags&256)return yu(t),t.flags&=-257,gh(e,t,s);if(t.memoizedState!==null)return Su(t),t.child=e.child,t.flags|=128,null;Su(t);var c=i.fallback,l=t.mode,u=hh({mode:`visible`,children:i.children},l);return c=rs(c,l,s,null),c.flags|=2,u.return=t,c.return=t,u.sibling=c,t.child=u,bj(t,e.child,null,s),c=t.child,c.memoizedState=dh(s),c.childLanes=fh(e,r,s),t.memoizedState=fP,eh(null,c)}if(yu(t),gs(),s&536870912&&av(t),_6(a)){if(r=a.nextSibling&&a.nextSibling.dataset){c=r.dgst;var d=r.msg;l=r.stck,u=r.cstck}return a=d,o=c,i=l,r=u,c=o,l=a,u=i,i=r,c!==fA&&(r=Error(l||`The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering.`),r.stack=u||``,r.digest=c,c=i===void 0?null:i,l={value:r,source:null,stack:c},typeof c==`string`&&sD.set(r,l),ws(l)),gh(e,t,s)}if(rP||ic(e,t,s,!1),r=(s&e.childLanes)!==0,rP||r){if(rM.current!==null)return gh(e,t,s);if((r=nI)!==null&&(c=gt(r,s))!==0&&c!==o.retryLane)throw o.retryLane=c,_o(e,c),y0(r,e,c),nP;return g6(a)||ov(),gh(e,t,s)}return g6(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,vD=y6(a.nextSibling),_D=t,K=!0,xD=null,yD=!1,bD=null,SD=!1,e!==null&&ps(t,e),t=mh(t,i.children),t.flags|=0x8001000,t)}function vh(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),nc(e.return,t,n)}function yh(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Eu(n)===null&&(t=e),e=e.sibling}return t}function bh(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function xh(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Sh(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail,o=r.children,s=lM.current;if(t.flags&128)return wu(t,s),null;if((r=(s&cM)!==0)?(s=s&sM|cM,t.flags|=128):s&=sM,wu(t,s),s=i??`null`,i!=null&&i!==`forwards`&&i!==`backwards`&&i!==`unstable_legacy-backwards`&&i!==`together`&&i!==`independent`&&!lP[s]){if(lP[s]=!0,typeof i==`string`)switch(i.toLowerCase()){case`together`:case`forwards`:case`backwards`:case`independent`:console.error(`"%s" is not a valid value for revealOrder on <SuspenseList />. Use lowercase "%s" instead.`,i,i.toLowerCase());break;case`forward`:case`backward`:console.error(`"%s" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use "%ss" instead.`,i,i.toLowerCase());break;default:console.error(`"%s" is not a supported revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?`,i)}else console.error(`%s is not a supported value for revealOrder on <SuspenseList />. Did you mean "independent", "together", "forwards" or "backwards"?`,i)}s=a??`null`,uP[s]||a==null||(a!==`visible`&&a!==`collapsed`&&a!==`hidden`?(uP[s]=!0,console.error(`"%s" is not a supported value for tail on <SuspenseList />. Did you mean "visible", "collapsed" or "hidden"?`,a)):i!=null&&i!==`forwards`&&i!==`backwards`&&i!==`unstable_legacy-backwards`&&(uP[s]=!0,console.error(`<SuspenseList tail="%s" /> is only valid if revealOrder is "forwards" (default) or "backwards". Did you mean to specify revealOrder="forwards"?`,a)));e:if((i==null||i===`forwards`||i===`backwards`||i===`unstable_legacy-backwards`)&&o!=null&&!1!==o){if(o5(o)){for(s=0;s<o.length;s++)if(!iu(o[s],s))break e}else if(typeof(s=P(o))==`function`){if(s=s.call(o))for(var c=s.next(),l=0;!c.done;c=s.next()){if(!iu(c.value,l))break e;l++}}else console.error(`A single row was passed to a <SuspenseList revealOrder="%s" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?`,i)}if(i===`backwards`&&e!==null?(xh(e),Sm(e,t,o,n),xh(e)):Sm(e,t,o,n),K?(ms(),o=dD):o=0,!r&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&vh(e,n,t);else if(e.tag===19)vh(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=yh(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,xh(t)),bh(t,!0,i,null,a,o);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&Eu(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}bh(t,!0,n,null,a,o);break;case`together`:bh(t,!1,null,null,void 0,o);break;case`independent`:t.memoizedState=null;break;default:(n=yh(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),bh(t,!1,i,n,a,o)}return t.child}function Ch(e,t,n){var r=t.type,i=t.pendingProps,a=i.value;return`value`in i||pP||(pP=!0,console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")),ec(t,r,a),Sm(e,t,i.children,n),t.child}function wh(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),gO=-1,bI|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ic(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(`Resuming work not yet implemented.`);if(t.child!==null){for(e=t.child,n=Eo(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Eo(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Th(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&ac(e))}function Eh(e,t,n){switch(t.tag){case 3:ce(t,t.stateNode.containerInfo),ec(t,oO,e.memoizedState.cache),Ss();break;case 27:case 5:de(t);break;case 4:ce(t,t.stateNode.containerInfo);break;case 10:ec(t,t.type,t.memoizedProps.value);break;case 12:(n&t.childLanes)!==0&&(t.flags|=4),t.flags|=2048;var r=t.stateNode;r.effectDuration=-0,r.passiveEffectDuration=-0;break;case 31:if(t.memoizedState!==null)return t.flags|=128,bu(t),null;break;case 13:if((r=t.memoizedState)!==null){if(r.dehydrated!==null)return yu(t),t.flags|=128,null;r=ic(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?ph(e,t,n):(yu(t),(e=wh(e,t,n))===null?null:e.sibling)}yu(t);break;case 19:if(t.flags&128)return Sh(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ic(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Sh(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),wu(t,lM.current),r)break;return null;case 22:return t.lanes=0,Em(e,t,n,t.pendingProps);case 24:ec(t,oO,e.memoizedState.cache)}return wh(e,t,n)}function eg(e,t,n){if(t._debugNeedsRemount&&e!==null){n=ts(bo(t.elementType),t.key,t.pendingProps,t._debugOwner||null,t.mode,t.lanes),n._debugStack=t._debugStack,n._debugTask=t._debugTask;var r=t.return;if(r===null)throw Error(`Cannot swap the root fiber.`);if(e.alternate=null,t.alternate=null,n.index=t.index,n.sibling=t.sibling,n.return=t.return,n.ref=t.ref,n._debugInfo=t._debugInfo,t===r.child)r.child=n;else{var i=r.child;if(i===null)throw Error(`Expected parent to have a child.`);for(;i.sibling!==t;)if((i=i.sibling)===null)throw Error(`Expected to find the previous sibling.`);i.sibling=n}return(t=r.deletions)===null?(r.deletions=[e],r.flags|=16):t.push(e),n.flags|=0x8000002,n}if(e!==null){if(e.memoizedProps!==t.pendingProps||t.type!==e.type)rP=!0;else{if(!Th(e,n)&&!(t.flags&128))return rP=!1,Eh(e,t,n);rP=!!(e.flags&131072)}}else rP=!1,(r=K)&&(ms(),r=!!(t.flags&1048576)),r&&(r=t.index,ms(),ls(t,dD,r));switch(t.lanes=0,t.tag){case 16:e:if(r=t.pendingProps,e=hl(t.elementType),e=bo(e),t.type=e,typeof e==`function`)To(e)?(r=fm(e,r),t.tag=1,t=ch(null,t,e,r,n)):(t.tag=0,uh(t,e),t=oh(null,t,e,r,n));else{if(e!=null){if((i=e.$$typeof)===xx){t.tag=11,t=Cm(null,t,e,r,n);break e}if(i===wx){t.tag=14,t=wm(null,t,e,r,n);break e}if(i===bx){t.tag=10,t.type=e,t=Ch(null,t,n);break e}}throw t=``,typeof e==`object`&&e&&e.$$typeof===Tx&&(t=` Did you wrap a component in React.lazy() more than once?`),n=F(e)||e,Error(`Element type is invalid. Received a promise that resolves to: `+n+`. Lazy element type must resolve to a class or function.`+t)}return t;case 0:return oh(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=fm(r,t.pendingProps),ch(e,t,r,i,n);case 3:e:{if(ce(t,t.stateNode.containerInfo),e===null)throw Error(`Should have a current fiber. This is a bug in React.`);r=t.pendingProps;var a=t.memoizedState;i=a.element,ou(e,t),fu(t,r,null,n);var o=t.memoizedState;if(r=o.cache,ec(t,oO,r),r!==a.cache&&rc(t,[oO],n,!0),du(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=lh(e,t,r,n);break e}if(r!==i){i=ss(Error(`This root received an early update, before anything was able hydrate. Switched the entire root to client rendering.`),t),ws(i),t=lh(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,vD=y6(e.firstChild),_D=t,K=!0,xD=null,yD=!1,bD=null,SD=!0,n=xj(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(Ss(),r===i){t=wh(e,t,n);break e}Sm(e,t,r,n)}t=t.child}return t;case 26:return ah(e,t),e===null?(n=sb(t.type,null,t.pendingProps,null))?t.memoizedState=n:K||(t.stateNode=f4(t.type,t.pendingProps,se(m5.current),t)):t.memoizedState=sb(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return de(t),e===null&&K&&(r=se(m5.current),i=ue(),r=t.stateNode=tb(t.type,t.pendingProps,r,i,!1),yD||(i=a4(r,t.type,t.pendingProps,i))!==null&&(hs(t,0).serverProps=i),_D=t,SD=!0,i=vD,w4(t.type)?(wB=i,vD=y6(r.firstChild)):vD=i),Sm(e,t,t.pendingProps.children,n),ah(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&K&&(a=ue(),r=wr(t.type,a.ancestorInfo),i=vD,(o=!i)||((o=p6(i,t.type,t.pendingProps,SD))===null?a=!1:(t.stateNode=o,yD||(a=a4(o,t.type,t.pendingProps,a))!==null&&(hs(t,0).serverProps=a),_D=t,vD=y6(o.firstChild),SD=!1,a=!0),o=!a),o&&(r&&_s(t,i),vs(t))),de(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,m4(i,a)?r=null:o!==null&&m4(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=ad(e,t,cd,null,null,n),hV._currentValue=i),ah(e,t),Sm(e,t,r,n),t.child;case 6:return e===null&&K&&(n=t.pendingProps,e=ue(),r=e.ancestorInfo.current,n=r==null||Tr(n,r.tag,e.ancestorInfo.implicitRootScope),e=vD,(r=!e)||((r=m6(e,t.pendingProps,SD))===null?r=!1:(t.stateNode=r,_D=t,vD=null,r=!0),r=!r),r&&(n&&_s(t,e),vs(t))),null;case 13:return ph(e,t,n);case 4:return ce(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=bj(t,null,r,n):Sm(e,t,r,n),t.child;case 11:return Cm(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,ah(e,t),Sm(e,t,r,n),t.child;case 8:return Sm(e,t,t.pendingProps.children,n),t.child;case 12:return t.flags|=4,t.flags|=2048,r=t.stateNode,r.effectDuration=-0,r.passiveEffectDuration=-0,Sm(e,t,t.pendingProps.children,n),t.child;case 10:return Ch(e,t,n);case 9:return i=t.type._context,typeof(r=t.pendingProps.children)!=`function`&&console.error(`A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it.`),oc(t),i=sc(i),r=mA(r,i,void 0),t.flags|=1,Sm(e,t,r,n),t.child;case 14:return wm(e,t,t.type,t.pendingProps,n);case 15:return Tm(e,t,t.type,t.pendingProps,n);case 19:return Sh(e,t,n);case 31:return ih(e,t,n);case 22:return Em(e,t,n,t.pendingProps);case 24:return oc(t),r=sc(oO),e===null?((i=ll())===null&&(i=nI,a=uc(),i.pooledCache=a,dc(a),a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},au(t),ec(t,oO,i)):((e.lanes&n)!==0&&(ou(e,t),fu(t,null,null,n),du()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,ec(t,oO,r),r!==i.cache&&rc(t,[oO],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ec(t,oO,r))),Sm(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:K&&us(t),r.className!==void 0&&(i=typeof r.className==`string`?JSON.stringify(r.className):`{...}`,dP[i]||(dP[i]=!0,console.error(`<ViewTransition> doesn't accept a "className" prop. It has been renamed to "default".
-   <ViewTransition className=%s>
+   <ViewTransition default=%s>`,i,i))),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:ah(e,t),Sm(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(`Unknown unit of work tag (`+t.tag+`). This error is likely caused by a bug in React. Please file an issue.`)}function tg(e){e.flags|=4}function ng(e,t,n,r,i){var a;if((a=(e.mode&aD)!==W)&&(a=n===null?Sb(t,r):Sb(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(nv())e.flags|=8192;else throw dj=sj,aj}}else e.flags&=-16777217}function rg(e,t){if(t.type!==`stylesheet`||(t.state.loading&nV)!==TB)e.flags&=-16777217;else if(e.flags|=16777216,!Cb(t)){if(nv())e.flags|=8192;else throw dj=sj,aj}}function ig(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ut(),e.lanes|=t,wI|=t)}function ag(e,t){if(!K)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function og(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t){if((e.mode&G)!==W){for(var i=e.selfBaseDuration,a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&0x47f00000,r|=a.flags&0x47f00000,i+=a.treeBaseDuration,a=a.sibling;e.treeBaseDuration=i}else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling}else if((e.mode&G)!==W){i=e.actualDuration,a=e.selfBaseDuration;for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,i+=o.actualDuration,a+=o.treeBaseDuration,o=o.sibling;e.actualDuration=i,e.treeBaseDuration=a}else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function sg(e,t,n){var r=t.pendingProps;switch(ds(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return og(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),tc(oO,t),le(t),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(xs(t)?(Ts(),tg(t)):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Cs())),og(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(tg(t),a===null?(og(t),ng(t,i,null,r,n)):(og(t),rg(t,a))):a?a===e.memoizedState?(og(t),t.flags&=-16777217):(tg(t),og(t),rg(t,a)):((e=e.memoizedProps)!==r&&tg(t),og(t),ng(t,i,e,r,n)),null;case 27:if(fe(t),n=se(m5.current),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&tg(t);else{if(!r){if(t.stateNode===null)throw Error(`We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.`);return og(t),t.subtreeFlags&=-33554433,null}e=ue(),xs(t)?ys(t,e):(e=tb(i,r,n,e,!0),t.stateNode=e,tg(t))}return og(t),t.subtreeFlags&=-33554433,null;case 5:if(fe(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&tg(t);else{if(!r){if(t.stateNode===null)throw Error(`We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.`);return og(t),t.subtreeFlags&=-33554433,null}var o=ue();if(xs(t))ys(t,o);else{switch(a=se(m5.current),wr(i,o.ancestorInfo),o=o.context,a=l4(a),o){case sB:a=a.createElementNS(wS,i);break;case cB:a=a.createElementNS(CS,i);break;default:switch(i){case`svg`:a=a.createElementNS(wS,i);break;case`math`:a=a.createElementNS(CS,i);break;case`script`:a=a.createElement(`div`),dB||p4(r)||(console.error(`Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template).`),dB=!0),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?a.createElement(`select`,{is:r.is}):a.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?a.createElement(i,{is:r.is}):a.createElement(i),i.indexOf(`-`)===-1&&(i!==i.toLowerCase()&&console.error(`<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.`,i),Object.prototype.toString.call(a)!==`[object HTMLUnknownElement]`||r7.call(fB,i)||(fB[i]=!0,console.error(`The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.`,i)))}}a[a9]=t,a[o9]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,S2(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&tg(t)}}return og(t),t.subtreeFlags&=-33554433,ng(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&tg(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(`We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.`);if(e=se(m5.current),n=ue(),xs(t)){if(e=t.stateNode,n=t.memoizedProps,i=!yD,r=null,(a=_D)!==null)switch(a.tag){case 3:i&&(i=x6(e,n,r))!==null&&(hs(t,0).serverProps=i);break;case 27:case 5:r=a.memoizedProps,i&&(i=x6(e,n,r))!==null&&(hs(t,0).serverProps=i)}e[a9]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||y2(e.nodeValue,n)))||vs(t,!0)}else(i=n.ancestorInfo.current)!=null&&Tr(r,i.tag,n.ancestorInfo.implicitRootScope),e=l4(e).createTextNode(r),e[a9]=t,t.stateNode=e}return og(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=xs(t),n!==null){if(e===null){if(!r)throw Error(`A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.`);if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(`Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.`);e[a9]=t,og(t),(t.mode&G)!==W&&n!==null&&(e=t.child)!==null&&(t.treeBaseDuration-=e.treeBaseDuration)}else Ts(),Ss(),!(t.flags&128)&&(n=t.memoizedState=null),t.flags|=4,og(t),(t.mode&G)!==W&&n!==null&&(e=t.child)!==null&&(t.treeBaseDuration-=e.treeBaseDuration);e=!1}else n=Cs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Cu(t),t):(Cu(t),null);if(t.flags&128)throw Error(`Client rendering an Activity suspended it again. This is a bug in React.`)}return og(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=r,a=xs(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(`A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.`);if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(`Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.`);a[a9]=t,og(t),(t.mode&G)!==W&&i!==null&&(i=t.child)!==null&&(t.treeBaseDuration-=i.treeBaseDuration)}else Ts(),Ss(),!(t.flags&128)&&(i=t.memoizedState=null),t.flags|=4,og(t),(t.mode&G)!==W&&i!==null&&(i=t.child)!==null&&(t.treeBaseDuration-=i.treeBaseDuration);i=!1}else i=Cs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Cu(t),t):(Cu(t),null)}return Cu(t),t.flags&128?(t.lanes=n,(t.mode&G)!==W&&al(t),t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ig(t,t.updateQueue),og(t),(t.mode&G)!==W&&n&&(e=t.child)!==null&&(t.treeBaseDuration-=e.treeBaseDuration),null);case 4:return le(t),e===null&&i2(t.stateNode.containerInfo),t.flags|=67108864,og(t),null;case 10:return tc(t.type,t),og(t),null;case 19:if(Tu(t),(r=t.memoizedState)===null)return og(t),null;if(i=!!(t.flags&128),(a=r.rendering)===null){if(i)ag(r,!1);else{if(yI!==xF||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((a=Eu(e))!==null){for(t.flags|=128,ag(r,!1),e=a.updateQueue,t.updateQueue=e,ig(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)es(n,e),n=n.sibling;return wu(t,lM.current&sM|cM),K&&cs(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&c7()>iL&&(t.flags|=128,i=!0,ag(r,!1),t.lanes=4194304)}}else{if(!i){if((e=Eu(a))!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,ig(t,e),ag(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!K)return og(t),null}else 2*c7()-r.renderingStartTime>iL&&n!==536870912&&(t.flags|=128,i=!0,ag(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):((e=r.last)===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=c7(),e.sibling=null,a=lM.current,a=i?a&sM|cM:a&sM,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||K?wu(t,a):(n=a,L(aM,t,t),L(lM,n,t),oM===null&&(oM=t)),K&&cs(t,r.treeForkCount),e}return og(t),null;case 22:case 23:return Cu(t),vu(t),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(og(t),t.subtreeFlags&6&&(t.flags|=8192)):og(t),(n=t.updateQueue)!==null&&ig(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&oe(tA,t),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),tc(oO,t),og(t),null;case 25:return null;case 30:return t.flags|=33554432,og(t),null}throw Error(`Unknown unit of work tag (`+t.tag+`). This error is likely caused by a bug in React. Please file an issue.`)}function cg(e,t){switch(ds(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,(t.mode&G)!==W&&al(t),t):null;case 3:return tc(oO,t),le(t),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return fe(t),null;case 31:if(t.memoizedState!==null){if(Cu(t),t.alternate===null)throw Error(`Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.`);Ss()}return(e=t.flags)&65536?(t.flags=e&-65537|128,(t.mode&G)!==W&&al(t),t):null;case 13:if(Cu(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(`Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.`);Ss()}return(e=t.flags)&65536?(t.flags=e&-65537|128,(t.mode&G)!==W&&al(t),t):null;case 19:return Tu(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return le(t),null;case 10:return tc(t.type,t),null;case 22:case 23:return Cu(t),vu(t),e!==null&&oe(tA,t),(e=t.flags)&65536?(t.flags=e&-65537|128,(t.mode&G)!==W&&al(t),t):null;case 24:return tc(oO,t),null;default:return null}}function lg(e,t){switch(ds(t),t.tag){case 3:tc(oO,t),le(t);break;case 26:case 27:case 5:fe(t);break;case 4:le(t);break;case 31:t.memoizedState!==null&&Cu(t);break;case 13:Cu(t);break;case 19:Tu(t);break;case 10:tc(t.type,t);break;case 22:case 23:Cu(t),vu(t),e!==null&&oe(tA,t);break;case 24:tc(oO,t)}}function ug(e){return(e.mode&G)!==W}function dg(e,t){ug(e)?(il(),pg(t,e),nl()):pg(t,e)}function fg(e,t,n){ug(e)?(il(),mg(n,e,t),nl()):mg(n,e,t)}function pg(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e&&(r=void 0,(e&fM)!==uM&&(mR=!0),r=z(t,EA,n),(e&fM)!==uM&&(mR=!1),r!==void 0&&typeof r!=`function`)){var a=void 0;a=(n.tag&pM)===0?(n.tag&fM)===0?`useEffect`:`useInsertionEffect`:`useLayoutEffect`;var o=void 0;o=r===null?` You returned null. If your effect does not require clean up, return undefined (or nothing).`:typeof r.then==`function`?`

It looks like you wrote `+a+`(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:

`+a+`(() => {
  async function fetchData() {
    // You can await here
    const response = await MyAPI.getData(someId);
    // ...
  }
  fetchData();
}, [someId]); // Or [] if effect doesn't need props or state

Learn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching`:` You returned: `+r,z(t,function(e,t){console.error(`%s must not return anything besides a function, which is used for clean-up.%s`,e,t)},a,o)}n=n.next}while(n!==i)}}catch(e){iy(t,t.return,e)}}function mg(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;s!==void 0&&(o.destroy=void 0,(e&fM)!==uM&&(mR=!0),i=t,z(i,tj,i,n,s),(e&fM)!==uM&&(mR=!1))}r=r.next}while(r!==a)}}catch(e){iy(t,t.return,e)}}function hg(e,t){ug(e)?(il(),pg(t,e),nl()):pg(t,e)}function gg(e,t,n){ug(e)?(il(),mg(n,e,t),nl()):mg(n,e,t)}function _g(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;e.type.defaultProps||`ref`in e.memoizedProps||cP||(n.props!==e.memoizedProps&&console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",I(e)||`instance`),n.state!==e.memoizedState&&console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",I(e)||`instance`));try{z(e,hu,t,n)}catch(t){iy(e,e.return,t)}}}function vg(e,t,n){return e.getSnapshotBeforeUpdate(t,n)}function yg(e,t){var n=t.memoizedProps,r=t.memoizedState;t=e.stateNode,e.type.defaultProps||`ref`in e.memoizedProps||cP||(t.props!==e.memoizedProps&&console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",I(e)||`instance`),t.state!==e.memoizedState&&console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",I(e)||`instance`));try{var i=fm(e.type,n),a=z(e,vg,t,i,r);n=mP,a!==void 0||n.has(e.type)||(n.add(e.type),z(e,function(){console.error(`%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.`,I(e))})),t.__reactInternalSnapshotBeforeUpdate=a}catch(t){iy(e,e.return,t)}}function bg(e,t,n){n.props=fm(e.type,e.memoizedProps),n.state=e.memoizedState,ug(e)?(il(),z(e,wA,e,t,n),nl()):z(e,wA,e,t,n)}function xg(e){var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;var r=ba(e.memoizedProps,n);(n.ref===null||n.ref.name!==r)&&(n.ref=y3(r)),n=n.ref;break;case 7:e.stateNode===null&&(n=new b3(e),E(e,c6,n),e.stateNode=n),n=e.stateNode;break;default:n=e.stateNode}if(typeof t==`function`){if(ug(e))try{il(),e.refCleanup=t(n)}finally{nl()}else e.refCleanup=t(n)}else typeof t==`string`?console.error(`String refs are no longer supported.`):t.hasOwnProperty(`current`)||console.error(`Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().`,I(e)),t.current=n}}function Sg(e,t){try{z(e,xg,e)}catch(n){iy(e,t,n)}}function Cg(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{if(ug(e))try{il(),z(e,r)}finally{nl(e)}else z(e,r)}catch(n){iy(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{if(ug(e))try{il(),z(e,n,null)}finally{nl(e)}else z(e,n,null)}catch(n){iy(e,t,n)}else n.current=null}}function wg(e,t,n,r){var i=e.memoizedProps,a=i.id,o=i.onCommit;i=i.onRender,t=t===null?`mount`:`update`,xk&&(t=`nested-update`),typeof i==`function`&&i(a,t,e.actualDuration,e.treeBaseDuration,e.actualStartTime,n),typeof o==`function`&&o(a,t,r,n)}function Tg(e,t,n,r){var i=e.memoizedProps;e=i.id,i=i.onPostCommit,t=t===null?`mount`:`update`,xk&&(t=`nested-update`),typeof i==`function`&&i(e,t,r,n)}function Eg(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)u6(e.stateNode,t[n])}function e_(e){for(var t=e.return;t!==null&&(r_(t)&&u6(e.stateNode,t.stateNode),!n_(t));)t=t.return}function t_(e){for(var t=e.return;t!==null&&(r_(t)&&d6(e.stateNode,t.stateNode),!n_(t));)t=t.return}function n_(e){return e.tag===5||e.tag===3||e.tag===27}function r_(e){return e&&e.tag===7&&e.stateNode!==null}function i_(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{z(e,v4,r,t,n,e)}catch(t){iy(e,e.return,t)}}function a_(e,t,n){try{z(e,b4,e.stateNode,e.type,n,t,e)}catch(t){iy(e,e.return,t)}}function o_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&w4(e.type)||e.tag===4}function s_(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||o_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&w4(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function c_(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(C4(n),(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t)):(C4(n),(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(i=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=li)),Eg(e,r),x9=!0;else if(i!==4&&(i===27&&(Eg(e,r),r=null,w4(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(c_(e,t,n,r),e=e.sibling;e!==null;)c_(e,t,n,r),e=e.sibling}function l_(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Eg(e,r),x9=!0;else if(i!==4&&(i===27&&(Eg(e,r),r=null,w4(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(l_(e,t,n,r),e=e.sibling;e!==null;)l_(e,t,n,r),e=e.sibling}function u_(e){for(var t,n=e.return;n!==null;){if(o_(n)){t=n;break}n=n.return}n=null;for(var r=e.return;r!==null;){if(r_(r)){var i=r.stateNode;n===null?n=[i]:n.push(i)}if(n_(r))break;r=r.return}if(t==null)throw Error(`Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.`);switch(t.tag){case 27:t=t.stateNode,r=s_(e),l_(e,r,t,n);break;case 5:r=t.stateNode,t.flags&32&&(x4(r),t.flags&=-33),t=s_(e),l_(e,t,r,n);break;case 3:case 4:t=t.stateNode.containerInfo,r=s_(e),c_(e,r,t,n);break;default:throw Error(`Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.`)}}function d_(e){var t=e.stateNode,n=e.memoizedProps;try{z(e,nb,e.type,n,t,e)}catch(t){iy(e,e.return,t)}}function f_(e){(e.tag===30||e.subtreeFlags&33554432)&&(hP=!0)}function p_(){var e=_P;return _P=null,e}function m_(e,t,n,r,i){return vP=0,(t=h_(e.child,t,n,r,i))&&e._debugTask!=null&&vk===null&&(vk=e._debugTask),t}function h_(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=f3(o);r.push(s),s.view&&(a=!0)}else a||f3(o).view&&(a=!0);hP=!0,l3(o,vP===0?t:t+`_`+vP,n),vP++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||h_(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function g_(e,t){for(;e!==null;)e.tag===5?u3(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||g_(e.child,t),e=e.sibling}function __(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(__(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(`Found a pair with an auto name. This is a bug in React.`);var n=t.name;(t=Sa(t.default,t.share))!==`none`&&(m_(e,n,t,null,!1)||g_(e.child,!1))}e=e.sibling}}function v_(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=ba(r,n),a=Sa(r.default,n.paired?r.share:r.enter);a===`none`?__(e):m_(e,i,a,null,!1)?(__(e),n.paired||t||v0(e,r.onEnter)):g_(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)v_(e,t),e=e.sibling;else __(e)}function y_(e){if(gP!==null&&gP.size!==0){var t=gP;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Sa(n.default,n.share);if(a!==`none`&&(m_(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,v0(e,n.onShare)):g_(e.child,!1)),t.delete(r),t.size===0)break}}}y_(e)}e=e.sibling}}}function b_(e){if(e.tag===30){var t=e.memoizedProps,n=ba(t,e.stateNode),r=gP===null?void 0:gP.get(n),i=Sa(t.default,r===void 0?t.exit:t.share);i!==`none`&&(m_(e,n,i,null,!1)?r===void 0?v0(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,gP.delete(n),v0(e,t.onShare)):g_(e.child,!1)),gP!==null&&y_(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)b_(e),e=e.sibling;else gP!==null&&y_(e)}function x_(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=ba(t,e.stateNode);t=Sa(t.default,t.update),e.flags&=-5,t!==`none`&&m_(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&x_(e);e=e.sibling}}function S_(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,g_(e.child,!1))}S_(e)}e=e.sibling}}function C_(e){if(e.tag===30)e.stateNode.paired=null,g_(e.child,!1),S_(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)C_(e),e=e.sibling;else S_(e)}function w_(e){for(e=e.child;e!==null;)e.tag===30?g_(e.child,!1):e.subtreeFlags&33554432&&w_(e),e=e.sibling}function T_(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&vP<a.length){var l=a[vP],u=f3(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&l3(c,vP===0?n:n+`_`+vP,i),s&&e.flags&4||(_P===null&&(_P=[]),_P.push(c,vP===0?r:r+`_`+vP,t.memoizedProps)),vP++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:T_(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function E_(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=ba(n,r),a=Sa(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(p3)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child,c=i;vP=0,a=T_(r,s,c,i,a,o,!1),e.flags&4&&a&&(t||v0(e,n.onUpdate))}else e.subtreeFlags&33554432&&E_(e,t);e=e.sibling}}function e1(e){var t=e.memoizedProps.name;if(t!=null&&t!==`auto`){var n=yP.get(t);if(n!==void 0){if(n!==e&&n!==e.alternate&&!bP[t]){bP[t]=!0;var r=JSON.stringify(t);z(e,function(){console.error(`There are two <ViewTransition name=%s> components with the same name mounted at the same time. This is not supported and will cause View Transitions to error. Try to use a more unique name e.g. by using a namespace prefix and adding the id of an item to the name.`,r)}),z(n,function(){console.error(`The existing <ViewTransition name=%s> duplicate has this stack trace.`,r)})}}else yP.set(t,e)}}function t1(e){var t=e.memoizedProps.name;if(t!=null&&t!==`auto`){var n=yP.get(t);n===void 0||n!==e&&n!==e.alternate||yP.delete(t)}}function n1(e,t){return t.tag===31?(t=t.memoizedState,e.memoizedState!==null&&t===null):t.tag===13?(e=e.memoizedState,t=t.memoizedState,e!==null&&e.dehydrated!==null&&(t===null||t.dehydrated===null)):t.tag===3&&e.memoizedState.isDehydrated&&!(t.flags&256)}function r1(e,t,n){if(e=e.containerInfo,lB=aH,e=ma(e),ha(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(uB={focusedElem:e,selectionRange:r},aH=!1,n=(n&335544064)===n,nF=t,t=n?9270:1024;nF!==null;){if(e=nF,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&b_(r[a]);if(e.alternate===null&&e.flags&2)n&&f_(e),i1(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&b_(r),i1(n);continue}if(r!==null&&r.memoizedState!==null){n&&f_(e),i1(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,nF=r):(n&&x_(e),i1(n))}}gP=null}function i1(e){for(;nF!==null;){var t=nF,n=t,r=e,i=n.alternate,a=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:a&1024&&i!==null&&yg(n,i);break;case 3:if(a&1024){if(r=n.stateNode.containerInfo,(n=r.nodeType)===9)f6(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:f6(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:r&&i!==null&&(r=i,i=n,n=ba(r.memoizedProps,r.stateNode),i=i.memoizedProps,(i=Sa(i.default,i.update))!==`none`&&m_(r,n,i,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(`This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.`)}if((r=t.sibling)!==null){r.return=t.return,nF=r;break}nF=t.return}}function a1(e,t,n){var r=bc(),i=Sc(),a=wc(),o=Tc(),s=n.flags;switch(n.tag){case 0:case 11:case 15:S1(e,n),s&4&&dg(n,pM|dM);break;case 1:if(S1(e,n),s&4){if(e=n.stateNode,t===null)n.type.defaultProps||`ref`in n.memoizedProps||cP||(e.props!==n.memoizedProps&&console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",I(n)||`instance`),e.state!==n.memoizedState&&console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",I(n)||`instance`)),ug(n)?(il(),z(n,vA,n,e),nl()):z(n,vA,n,e);else{var c=fm(n.type,t.memoizedProps);t=t.memoizedState,n.type.defaultProps||`ref`in n.memoizedProps||cP||(e.props!==n.memoizedProps&&console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.",I(n)||`instance`),e.state!==n.memoizedState&&console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.",I(n)||`instance`)),ug(n)?(il(),z(n,bA,n,e,c,t,e.__reactInternalSnapshotBeforeUpdate),nl()):z(n,bA,n,e,c,t,e.__reactInternalSnapshotBeforeUpdate)}}s&64&&_g(n),s&512&&Sg(n,n.return);break;case 3:if(t=gc(),S1(e,n),s&64&&(s=n.updateQueue)!==null){if(c=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:c=n.child.stateNode}try{z(n,hu,s,c)}catch(e){iy(n,n.return,e)}}e.effectDuration+=_c(t);break;case 27:t===null&&s&4&&d_(n);case 26:case 5:if(S1(e,n),t===null){if(s&4)i_(n);else if(s&64){e=n.type,t=n.memoizedProps,c=n.stateNode;try{z(n,y4,c,e,t,n)}catch(e){iy(n,n.return,e)}}}s&512&&Sg(n,n.return);break;case 12:if(s&4){s=gc(),S1(e,n),e=n.stateNode,e.effectDuration+=vc(s);try{z(n,wg,n,t,pO,e.effectDuration)}catch(e){iy(n,n.return,e)}}else S1(e,n);break;case 31:S1(e,n),s&4&&f1(e,n);break;case 13:S1(e,n),s&4&&p1(e,n),s&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(s=cy.bind(null,n),v6(e,s));break;case 22:if(!(s=n.memoizedState!==null||wP)){var l=t!==null&&t.memoizedState!==null||TP;t=wP,c=TP,wP=s,(TP=l)&&!c?(s=CP,n.subtreeFlags&8772&&(s|=SP),E1(e,n,s),(n.mode&G)!==W&&0<=q&&0<=J&&.05<J-q&&ro(n,q,J)):S1(e,n),wP=t,TP=c}break;case 30:s&18874368&&e1(n),S1(e,n),s&512&&Sg(n,n.return);break;case 7:s&512&&Sg(n,n.return);default:S1(e,n)}(n.mode&G)!==W&&0<=q&&0<=J&&((bO||.05<vO)&&oo(n,q,J,vO,yO),n.alternate===null&&n.return!==null&&n.return.alternate!==null&&.05<J-q&&(n1(n.return.alternate,n.return)||no(n,q,J,`Mount`))),xc(r),Cc(i),yO=a,bO=o}function o1(e,t){for(e=e.child;e!==null;)s1(e,t),e=e.sibling}function s1(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;t?z(e,r3,n):z(e,o3,e.stateNode,e.memoizedProps)}catch(t){iy(e,e.return,t)}c1(e,t);break;case 6:try{var r=e.stateNode;t?z(e,i3,r):z(e,s3,r,e.memoizedProps),x9=!0}catch(t){iy(e,e.return,t)}break;case 18:try{var i=e.stateNode;t?z(e,n3,i):z(e,a3,e.stateNode)}catch(t){iy(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&o1(e,t);break;default:o1(e,t)}}function c1(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:s1(n,r);break e;case 22:n.memoizedState===null&&c1(n,r);break e;default:c1(n,r)}}e=e.sibling}}function l1(e){var t=e.alternate;t!==null&&(e.alternate=null,l1(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&Ct(t),e.stateNode=null,e._debugOwner=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function u1(e,t,n){for(n=n.child;n!==null;)d1(e,t,n),n=n.sibling}function d1(e,t,n){if(v7&&typeof v7.onCommitFiberUnmount==`function`)try{v7.onCommitFiberUnmount(_7,n)}catch(e){y7||(y7=!0,console.error(`React instrumentation encountered an error: %o`,e))}var r=bc(),i=Sc(),a=wc(),o=Tc();switch(n.tag){case 26:TP||Cg(n,t),u1(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!TP&&(e=n.stateNode).parentNode.removeChild(e);break;case 27:TP||Cg(n,t),t_(n);var s=lF,c=uF;w4(n.type)&&(lF=n.stateNode,uF=!1),u1(e,t,n),z(n,rb,n.stateNode,n.type,n.memoizedProps),lF=s,uF=c;break;case 5:TP||Cg(n,t),t_(n);case 6:if(n.tag===6&&t_(n),s=lF,c=uF,lF=null,u1(e,t,n),lF=s,uF=c,lF!==null){if(uF)try{z(n,E4,lF,n.stateNode),x9=!0}catch(e){iy(n,t,e)}else try{z(n,T4,lF,n.stateNode),x9=!0}catch(e){iy(n,t,e)}}break;case 18:lF!==null&&(uF?(e=lF,e3(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),rx(e)):e3(lF,n.stateNode));break;case 4:s=lF,c=uF,lF=n.stateNode.containerInfo,uF=!0,u1(e,t,n),lF=s,uF=c;break;case 0:case 11:case 14:case 15:mg(fM,n,t),TP||fg(n,t,pM),u1(e,t,n);break;case 1:TP||(Cg(n,t),typeof(s=n.stateNode).componentWillUnmount==`function`&&bg(n,t,s)),u1(e,t,n);break;case 21:u1(e,t,n);break;case 22:TP=(s=TP)||n.memoizedState!==null,u1(e,t,n),TP=s;break;case 30:n.flags&18874368&&t1(n),Cg(n,t),u1(e,t,n);break;case 7:TP||Cg(n,t),u1(e,t,n);break;default:u1(e,t,n)}(n.mode&G)!==W&&0<=q&&0<=J&&(bO||.05<vO)&&oo(n,q,J,vO,yO),xc(r),Cc(i),yO=a,bO=o}function f1(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{z(t,T6,e)}catch(e){iy(t,t.return,e)}}}function p1(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{z(t,E6,e)}catch(e){iy(t,t.return,e)}}function m1(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new tF),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new tF),t;default:throw Error(`Unexpected Suspense handler tag (`+e.tag+`). This is a bug in React.`)}}function h1(e,t){var n=m1(e);t.forEach(function(t){if(!n.has(t)){if(n.add(t),b7){if(rF!==null&&iF!==null)my(iF,rF);else throw Error(`Expected finished root and lanes to be set. This is a bug in React.`)}var r=ly.bind(null,e,t);t.then(r,r)}})}function g1(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=e,o=t,s=r[i],c=bc(),l=o;e:for(;l!==null;){switch(l.tag){case 27:if(w4(l.type)){lF=l.stateNode,uF=!1;break e}break;case 5:lF=l.stateNode,uF=!1;break e;case 3:case 4:lF=l.stateNode.containerInfo,uF=!0;break e}l=l.return}if(lF===null)throw Error(`Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.`);d1(a,o,s),lF=null,uF=!1,(s.mode&G)!==W&&0<=q&&0<=J&&.05<J-q&&no(s,q,J,`Unmount`),xc(c),a=s,(o=a.alternate)!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_1(t,e,n),t=t.sibling}function _1(e,t,n){var r=bc(),i=Sc(),a=wc(),o=Tc(),s=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(s=e.updateQueue,(s=s===null?null:s.events)!==null))for(var l=0;l<s.length;l++){var u=s[l];u.ref.impl=u.nextImpl}g1(t,e,n),v1(e),c&4&&(mg(fM|dM,e,e.return),pg(fM|dM,e),fg(e,e.return,pM|dM));break;case 1:g1(t,e,n),v1(e),c&512&&(TP||s===null||Cg(s,s.return)),c&64&&wP&&(t=e.updateQueue)!==null&&(n=t.callbacks)!==null&&(c=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=c===null?n:c.concat(n));break;case 26:if(l=dF,g1(t,e,n),v1(e),c&512&&(TP||s===null||Cg(s,s.return)),c&4){if(c=s===null?null:s.memoizedState,n=e.memoizedState,s===null){if(n===null){if(e.stateNode===null){if(wP)e.stateNode=f4(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,c=l.ownerDocument||l;t:switch(t){case`title`:(!(s=c.getElementsByTagName(`title`)[0])||s[f9]||s[a9]||s.namespaceURI===wS||s.hasAttribute(`itemprop`))&&(s=c.createElement(t),c.head.insertBefore(s,c.querySelector(`head > title`))),S2(s,t,n),s[a9]=e,tn(s),t=s;break e;case`link`:if(l=yb(`link`,`href`,c).get(t+(n.href||``))){for(u=0;u<l.length;u++)if((s=l[u]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&s.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&s.getAttribute(`title`)===(n.title==null?null:n.title)&&s.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){l.splice(u,1);break t}}s=c.createElement(t),S2(s,t,n),c.head.appendChild(s);break;case`meta`:if(l=yb(`meta`,`content`,c).get(t+(n.content||``))){for(u=0;u<l.length;u++)if(s=l[u],et(n.content,`content`),s.getAttribute(`content`)===(n.content==null?null:``+n.content)&&s.getAttribute(`name`)===(n.name==null?null:n.name)&&s.getAttribute(`property`)===(n.property==null?null:n.property)&&s.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&s.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){l.splice(u,1);break t}}s=c.createElement(t),S2(s,t,n),c.head.appendChild(s);break;default:throw Error(`getNodesForType encountered a type it did not expect: "`+t+`". This is a bug in React.`)}s[a9]=e,tn(s),t=s}e.stateNode=t}}else wP||bb(l,e.type,e.stateNode)}else e.stateNode=hb(l,n,e.memoizedProps)}else c===n?n===null&&e.stateNode!==null&&a_(e,e.memoizedProps,s.memoizedProps):(c===null?(t=s.stateNode)===null||TP||t.parentNode.removeChild(t):c.count--,n===null?wP||bb(l,e.type,e.stateNode):hb(l,n,e.memoizedProps))}break;case 27:g1(t,e,n),v1(e),c&512&&(TP||s===null||Cg(s,s.return)),s!==null&&c&4&&a_(e,e.memoizedProps,s.memoizedProps);break;case 5:if(l=EP,EP=!1,g1(t,e,n),EP=l,v1(e),c&512&&(TP||s===null||Cg(s,s.return)),e.flags&32){t=e.stateNode;try{z(e,x4,t),x9=!0}catch(t){iy(e,e.return,t)}}c&4&&e.stateNode!=null&&(t=e.memoizedProps,a_(e,t,s===null?t:s.memoizedProps)),c&1024&&(eF=!0,e.type!==`form`&&console.error(`Unexpected host component type. Expected a form. This is a bug in React.`));break;case 6:if(g1(t,e,n),v1(e),c&4){if(e.stateNode===null)throw Error(`This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.`);t=e.memoizedProps,n=s===null?t:s.memoizedProps,c=e.stateNode;try{z(e,S4,c,n,t),x9=!0}catch(t){iy(e,e.return,t)}}break;case 3:if(l=gc(),x9=!1,sV=null,u=dF,dF=ab(t.containerInfo),g1(t,e,n),dF=u,v1(e),c&4&&s!==null&&s.memoizedState.isDehydrated)try{z(e,w6,t.containerInfo)}catch(t){iy(e,e.return,t)}eF&&(eF=!1,y1(e)),t.effectDuration+=_c(l),x9=!1;break;case 4:c=EP,EP=wP,s=cn(),l=dF,dF=ab(e.stateNode.containerInfo),g1(t,e,n),v1(e),dF=l,x9&&oF&&(sF=!0),x9=s,EP=c;break;case 12:c=gc(),g1(t,e,n),v1(e),e.stateNode.effectDuration+=vc(c);break;case 31:g1(t,e,n),v1(e),c&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,h1(e,t));break;case 13:g1(t,e,n),v1(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(tL=c7()),c&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,h1(e,t));break;case 22:l=e.memoizedState!==null,u=s!==null&&s.memoizedState!==null;var d=wP,f=TP,p=EP;wP=d||l,EP=p||l,TP=f||u,g1(t,e,n),TP=f,EP=p,wP=d,u&&!l&&!d&&!f&&(e.mode&G)!==W&&0<=q&&0<=J&&.05<J-q&&ro(e,q,J),v1(e),c&8192&&(t=e.stateNode,t._visibility=l?t._visibility&~xE:t._visibility|xE,!l||s===null||u||wP||TP||(t=CP,n=u||TP,s=wP,u=TP,wP=l||wP,TP=n,w1(e,t),(e.mode&G)!==W&&0<=q&&0<=J&&.05<J-q&&no(e,q,J,`Disconnect`),wP=s,TP=u),!l&&EP||o1(e,l)),c&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,h1(e,n));break;case 19:g1(t,e,n),v1(e),c&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,h1(e,t));break;case 30:c&512&&(TP||s===null||Cg(s,s.return)),c=cn(),l=oF,u=(n&335544064)===n,d=e.memoizedProps,oF=u&&Sa(d.default,d.update)!==`none`,g1(t,e,n),v1(e),u&&s!==null&&x9&&(e.flags|=4),oF=l,x9=c;break;case 21:break;case 7:c&512&&(TP||s===null||Cg(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=e);default:g1(t,e,n),v1(e)}(e.mode&G)!==W&&0<=q&&0<=J&&((bO||.05<vO)&&oo(e,q,J,vO,yO),e.alternate===null&&e.return!==null&&e.return.alternate!==null&&.05<J-q&&(n1(e.return.alternate,e.return)||no(e,q,J,`Mount`))),xc(r),Cc(i),yO=a,bO=o}function v1(e){var t=e.flags;if(t&2){try{z(e,u_,e)}catch(t){iy(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function y1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;y1(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,aH=!0,t.reset(),aH=!1),e=e.sibling}}function b1(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)x1(t,e),t=t.sibling;else E_(t,!1)}function x1(e,t){var n=e.alternate;if(n===null)v_(e,!1);else switch(e.tag){case 3:if(cF=aF=!1,p_(),b1(t,e),!aF&&!sF){if((e=_P)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];u3(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),cF=!0}_P=null;break;case 5:b1(t,e);break;case 4:r=aF,aF=!1,b1(t,e),aF&&(sF=!0),aF=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?b1(t,e):v_(e,!1));break;case 30:r=aF,i=p_(),aF=!1,b1(t,e),aF&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=ba(a,o),o=ba(n.memoizedProps,o);var s=Sa(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,vP=0,t=T_(e,n,t,o,s,a,!0),vP!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(v0(e,e.memoizedProps.onUpdate),_P=i):i!==null&&(i.push.apply(i,_P),_P=i),aF=e.flags&32?!0:r;break;default:b1(t,e)}}function S1(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)a1(e,t.alternate,t),t=t.sibling}function C1(e,t){var n=bc(),r=Sc(),i=wc(),a=Tc();switch(e.tag){case 0:case 11:case 14:case 15:fg(e,e.return,pM),w1(e,t);break;case 1:Cg(e,e.return);var o=e.stateNode;typeof o.componentWillUnmount==`function`&&bg(e,e.return,o),w1(e,t);break;case 27:(t&CP)!==xP&&z(e,rb,e.stateNode,e.type,e.memoizedProps);case 5:Cg(e,e.return),e.tag!==5&&e.tag!==27||t_(e),w1(e,t);break;case 6:t_(e);break;case 26:Cg(e,e.return),o=e.stateNode,e.memoizedState!==null||o===null||TP||o.parentNode.removeChild(o),w1(e,t);break;case 22:e.memoizedState===null&&w1(e,t);break;case 30:e.flags&18874368&&t1(e),Cg(e,e.return),w1(e,t);break;case 7:Cg(e,e.return);default:w1(e,t)}(e.mode&G)!==W&&0<=q&&0<=J&&(bO||.05<vO)&&oo(e,q,J,vO,yO),xc(n),Cc(r),yO=i,bO=a}function w1(e,t){for(e=e.child;e!==null;)C1(e,t),e=e.sibling}function T1(e,t,n,r){var i=bc(),a=Sc(),o=wc(),s=Tc(),c=n.flags,l=(r&SP)!==xP;switch(n.tag){case 0:case 11:case 15:E1(e,n,r),dg(n,pM);break;case 1:if(E1(e,n,r),typeof(t=n.stateNode).componentDidMount==`function`&&z(n,vA,n,t),(t=n.updateQueue)!==null){e=n.stateNode;try{z(n,mu,t,e)}catch(e){iy(n,n.return,e)}}l&&c&64&&_g(n),Sg(n,n.return);break;case 27:(r&CP)!==xP&&d_(n);case 5:n.tag!==5&&n.tag!==27||e_(n),E1(e,n,r),l&&t===null&&c&4&&i_(n),Sg(n,n.return);break;case 6:e_(n);break;case 26:var u=n.stateNode;n.memoizedState!==null||u===null||wP||bb(ab(u.ownerDocument),n.type,u),E1(e,n,r),l&&t===null&&c&4&&i_(n),Sg(n,n.return);break;case 12:if(l&&c&4){c=gc(),E1(e,n,r),l=n.stateNode,l.effectDuration+=vc(c);try{z(n,wg,n,t,pO,l.effectDuration)}catch(e){iy(n,n.return,e)}}else E1(e,n,r);break;case 31:E1(e,n,r),l&&c&4&&f1(e,n);break;case 13:E1(e,n,r),l&&c&4&&p1(e,n);break;case 22:n.memoizedState===null&&E1(e,n,r),Sg(n,n.return);break;case 30:E1(e,n,r),c&18874368&&e1(n),Sg(n,n.return);break;case 7:Sg(n,n.return);default:E1(e,n,r)}(n.mode&G)!==W&&0<=q&&0<=J&&(bO||.05<vO)&&oo(n,q,J,vO,yO),xc(i),Cc(a),yO=o,bO=s}function E1(e,t,n){for(n=t.subtreeFlags&8772?n:n&~SP,t=t.child;t!==null;)T1(e,t.alternate,t,n),t=t.sibling}function e0(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&dc(e),n!=null&&fc(n))}function t0(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(dc(t),e!=null&&fc(e))}function n0(e,t,n,r,i){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256)||t.actualDuration!==0&&(t.alternate===null||t.alternate.child!==t.child))for(t=t.child;t!==null;)a=t.sibling,r0(e,t,n,r,a===null?i:a.actualStartTime),t=a;else a&&w_(t)}function r0(e,t,n,r,i){var a=bc(),o=Sc(),s=wc(),c=Tc(),l=hE,u=(n&335544064)===n;u&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&C_(t);var d=t.flags;switch(t.tag){case 0:case 11:case 15:(t.mode&G)!==W&&0<t.actualStartTime&&t.flags&1&&io(t,t.actualStartTime,i,fF,n),n0(e,t,n,r,i),d&2048&&hg(t,mM|dM);break;case 1:(t.mode&G)!==W&&0<t.actualStartTime&&(t.flags&128?ao(t,t.actualStartTime,i,[]):t.flags&1&&io(t,t.actualStartTime,i,fF,n)),n0(e,t,n,r,i);break;case 3:var f=gc(),p=fF;fF=t.alternate!==null&&t.alternate.memoizedState.isDehydrated&&!(t.flags&256),n0(e,t,n,r,i),fF=p,u&&cF&&(n=e.containerInfo,(n=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).style.viewTransitionName===`root`&&(n.style.viewTransitionName=``),(n=n.ownerDocument.documentElement)!==null&&n.style.viewTransitionName===`none`&&(n.style.viewTransitionName=``)),d&2048&&(n=null,t.alternate!==null&&(n=t.alternate.memoizedState.cache),(r=t.memoizedState.cache)!==n&&(dc(r),n!=null&&fc(n))),e.passiveEffectDuration+=_c(f);break;case 12:if(d&2048){d=gc(),n0(e,t,n,r,i),e=t.stateNode,e.passiveEffectDuration+=vc(d);try{z(t,Tg,t,t.alternate,pO,e.passiveEffectDuration)}catch(e){iy(t,t.return,e)}}else n0(e,t,n,r,i);break;case 31:d=fF,f=t.alternate===null?null:t.alternate.memoizedState,u=t.memoizedState,f!==null&&u===null?(u=t.deletions)!==null&&0<u.length&&u[0].tag===18?(fF=!1,(f=f.hydrationErrors)!==null&&ao(t,t.actualStartTime,i,f)):fF=!0:fF=!1,n0(e,t,n,r,i),fF=d;break;case 13:d=fF,f=t.alternate===null?null:t.alternate.memoizedState,u=t.memoizedState,f===null||f.dehydrated===null||u!==null&&u.dehydrated!==null?fF=!1:(u=t.deletions)!==null&&0<u.length&&u[0].tag===18?(fF=!1,(f=f.hydrationErrors)!==null&&ao(t,t.actualStartTime,i,f)):fF=!0,n0(e,t,n,r,i),fF=d;break;case 23:break;case 22:p=t.stateNode,f=t.alternate,t.memoizedState===null?(u&&f!==null&&f.memoizedState!==null&&C_(t),p._visibility&SE?n0(e,t,n,r,i):(p._visibility|=SE,i0(e,t,n,r,!!(t.subtreeFlags&10256)||t.actualDuration!==0&&(t.alternate===null||t.alternate.child!==t.child),i),(t.mode&G)===W||fF||(e=t.actualStartTime,0<=e&&.05<i-e&&ro(t,e,i),0<=q&&0<=J&&.05<J-q&&ro(t,q,J)))):(u&&f!==null&&f.memoizedState===null&&C_(f),p._visibility&SE?n0(e,t,n,r,i):o0(e,t,n,r,i)),d&2048&&e0(f,t);break;case 24:n0(e,t,n,r,i),d&2048&&t0(t.alternate,t);break;case 30:u&&(d=t.alternate)!==null&&(g_(d.child,!0),g_(t.child,!0)),n0(e,t,n,r,i);break;default:n0(e,t,n,r,i)}(t.mode&G)!==W&&((e=!fF&&t.alternate===null&&t.return!==null&&t.return.alternate!==null)&&(n=t.actualStartTime,0<=n&&.05<i-n&&no(t,n,i,`Mount`)),0<=q&&0<=J&&((bO||.05<vO)&&oo(t,q,J,vO,yO),e&&.05<J-q&&no(t,q,J,`Mount`))),xc(a),Cc(o),yO=s,bO=c,hE=l}function i0(e,t,n,r,i,a){for(i&&=!!(t.subtreeFlags&10256)||t.actualDuration!==0&&(t.alternate===null||t.alternate.child!==t.child),t=t.child;t!==null;){var o=t.sibling;a0(e,t,n,r,i,o===null?a:o.actualStartTime),t=o}}function a0(e,t,n,r,i,a){var o=bc(),s=Sc(),c=wc(),l=Tc(),u=hE;i&&(t.mode&G)!==W&&0<t.actualStartTime&&t.flags&1&&io(t,t.actualStartTime,a,fF,n);var d=t.flags;switch(t.tag){case 0:case 11:case 15:i0(e,t,n,r,i,a),hg(t,mM);break;case 23:break;case 22:var f=t.stateNode;t.memoizedState===null?(f._visibility|=SE,i0(e,t,n,r,i,a)):f._visibility&SE?i0(e,t,n,r,i,a):o0(e,t,n,r,a),i&&d&2048&&e0(t.alternate,t);break;case 24:i0(e,t,n,r,i,a),i&&d&2048&&t0(t.alternate,t);break;default:i0(e,t,n,r,i,a)}(t.mode&G)!==W&&0<=q&&0<=J&&(bO||.05<vO)&&oo(t,q,J,vO,yO),xc(o),Cc(s),yO=c,bO=l,hE=u}function o0(e,t,n,r,i){if(t.subtreeFlags&10256||t.actualDuration!==0&&(t.alternate===null||t.alternate.child!==t.child))for(var a=t.child;a!==null;){t=a.sibling;var o=e,s=n,c=r,l=t===null?i:t.actualStartTime,u=hE;(a.mode&G)!==W&&0<a.actualStartTime&&a.flags&1&&io(a,a.actualStartTime,l,fF,s);var d=a.flags;switch(a.tag){case 22:o0(o,a,s,c,l),d&2048&&e0(a.alternate,a);break;case 24:o0(o,a,s,c,l),d&2048&&t0(a.alternate,a);break;default:o0(o,a,s,c,l)}hE=u,a=t}}function s0(e,t,n){if(e.subtreeFlags&pF)for(e=e.child;e!==null;)c0(e,t,n),e=e.sibling}function c0(e,t,n){switch(e.tag){case 26:s0(e,t,n),e.flags&pF&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Tb(n,e)):Eb(n,dF,e.memoizedState,e.memoizedProps));break;case 5:s0(e,t,n),e.flags&pF&&(e=e.stateNode,(t&335544128)===t&&Tb(n,e));break;case 3:case 4:var r=dF;dF=ab(e.stateNode.containerInfo),s0(e,t,n),dF=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=pF,pF=16777216,s0(e,t,n),pF=r):s0(e,t,n));break;case 30:if((e.flags&pF)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,gP===null&&(gP=new Map),gP.set(r,i)}s0(e,t,n);break;default:s0(e,t,n)}}function l0(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function u0(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n],i=bc();nF=r,m0(r,e),(r.mode&G)!==W&&0<=q&&0<=J&&.05<J-q&&no(r,q,J,`Unmount`),xc(i)}l0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)d0(e),e=e.sibling}function d0(e){var t=bc(),n=Sc(),r=wc(),i=Tc();switch(e.tag){case 0:case 11:case 15:u0(e),e.flags&2048&&gg(e,e.return,mM|dM);break;case 3:var a=gc();u0(e),e.stateNode.passiveEffectDuration+=_c(a);break;case 12:a=gc(),u0(e),e.stateNode.passiveEffectDuration+=vc(a);break;case 22:a=e.stateNode,e.memoizedState!==null&&a._visibility&SE&&(e.return===null||e.return.tag!==13)?(a._visibility&=~SE,f0(e),(e.mode&G)!==W&&0<=q&&0<=J&&.05<J-q&&no(e,q,J,`Disconnect`)):u0(e);break;default:u0(e)}(e.mode&G)!==W&&0<=q&&0<=J&&(bO||.05<vO)&&oo(e,q,J,vO,yO),xc(t),Cc(n),bO=i,yO=r}function f0(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n],i=bc();nF=r,m0(r,e),(r.mode&G)!==W&&0<=q&&0<=J&&.05<J-q&&no(r,q,J,`Unmount`),xc(i)}l0(e)}for(e=e.child;e!==null;)p0(e),e=e.sibling}function p0(e){var t=bc(),n=Sc(),r=wc(),i=Tc();switch(e.tag){case 0:case 11:case 15:gg(e,e.return,mM),f0(e);break;case 22:var a=e.stateNode;a._visibility&SE&&(a._visibility&=~SE,f0(e));break;default:f0(e)}(e.mode&G)!==W&&0<=q&&0<=J&&(bO||.05<vO)&&oo(e,q,J,vO,yO),xc(t),Cc(n),bO=i,yO=r}function m0(e,t){for(;nF!==null;){var n=nF,r=n,i=t,a=bc(),o=Sc(),s=wc(),c=Tc();switch(r.tag){case 0:case 11:case 15:gg(r,i,mM);break;case 23:case 22:r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(i=r.memoizedState.cachePool.pool)!=null&&dc(i);break;case 24:fc(r.memoizedState.cache)}if((r.mode&G)!==W&&0<=q&&0<=J&&(bO||.05<vO)&&oo(r,q,J,vO,yO),xc(a),Cc(o),bO=c,yO=s,(r=n.child)!==null)r.return=n,nF=r;else for(n=e;nF!==null;){if(r=nF,a=r.sibling,o=r.return,l1(r),r===n){nF=null;break}if(a!==null){a.return=o,nF=a;break}nF=o}}}function h0(){var e=typeof IS_REACT_ACT_ENVIRONMENT<`u`?IS_REACT_ACT_ENVIRONMENT:void 0;return e||H.actQueue===null||console.error(`The current testing environment is not configured to support act(...)`),e}function g0(e){if((tI&yF)!==vF&&$!==0)return $&-$;var t=H.T;return t===null?((e=xt())===e9&&(cj=null),e):(t._updatedFibers||=new Set,t._updatedFibers.add(e),cj!==null&&xt()===e9&&(cj=null),wy())}function _0(){if(CI===0){if(!($&536870912)||K){var e=T7;!((T7<<=1)&3932160)&&(T7=262144),CI=e}else CI=536870912}return(e=aM.current)!==null&&(e.flags|=32),CI}function v0(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=y3(ba(e.memoizedProps,n))),tR===null&&(tR=[]),tR.push(t.bind(null,r))}}function y0(e,t,n){if(mR&&console.error(`useInsertionEffect must not schedule updates.`),lR&&(uR=!0),(e===nI&&(pI===aI||pI===fI)||e.cancelPendingCommit!==null)&&(ev(e,0),C0(e,$,CI,!1)),ft(e,n),(tI&yF)!==vF&&e===nI){if(n7)switch(t.tag){case 0:case 11:case 15:e=Q&&I(Q)||`Unknown`,vR.has(e)||(vR.add(e),t=I(t)||`Unknown`,console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render",t,e,e));break;case 1:_R||=(console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."),!0)}}else b7&&vt(e,t,n),function(e){h0()&&H.actQueue===null&&z(e,function(){console.error(`An update to %s inside a test was not wrapped in act(...).

When testing, code that causes React state updates should be wrapped into act(...):

act(() => {
  /* fire events that update state */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`,I(e))})}(t),e===nI&&((tI&yF)===vF&&(xI|=n),yI===TF&&C0(e,$,CI,!1)),hy(e)}function b0(e,t,n){if((tI&(yF|bF))!==vF)throw Error(`Should not already be working.`);if($!==0&&Q!==null){var r=Q,i=c7();switch(yk){case oI:case aI:var a=bk;fE&&((r=r._debugTask)?r.run(console.timeStamp.bind(console,`Suspended`,a,i,pE,void 0,`primary-light`)):console.timeStamp(`Suspended`,a,i,pE,void 0,`primary-light`));break;case fI:a=bk,fE&&((r=r._debugTask)?r.run(console.timeStamp.bind(console,`Action`,a,i,pE,void 0,`primary-light`)):console.timeStamp(`Action`,a,i,pE,void 0,`primary-light`));break;default:fE&&(r=i-bk,3>r||console.timeStamp(`Blocked`,bk,i,pE,void 0,5>r?`primary-light`:10>r?`primary`:100>r?`primary-dark`:`error`))}}a=(n=!n&&!(t&127)&&(t&e.expiredLanes)===0||st(e,t))?lv(e,t):sv(e,t,!0);var o=n;do{if(a===xF){gI&&!n&&C0(e,t,0,!1),t=pI,bk=cO(),yk=t;break}if(r=c7(),i=e.current.alternate,o&&!S0(i))to(t),i=fO,a=r,!fE||a<=i||(sL?sL.run(console.timeStamp.bind(console,`Teared Render`,i,a,mE,U,`error`)):console.timeStamp(`Teared Render`,i,a,mE,U,`error`)),E0(t,r),a=sv(e,t,!1),o=!1;else{if(a===CF){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){to(t),lo(fO,r,t,sL),E0(t,r),t=s;e:{r=e,a=o,o=TI;var c=r.current.memoizedState.isDehydrated;if(c&&(ev(r,s).flags|=256),(s=sv(r,s,!1))!==CF&&s!==EF){if(_I&&!c){r.errorRecoveryDisabledLanes|=a,xI|=a,a=TF;break e}r=EI,EI=o,r!==null&&(EI===null?EI=r:EI.push.apply(EI,r))}a=s}if(o=!1,a!==CF)continue;r=c7()}}if(a===SF){to(t),lo(fO,r,t,sL),E0(t,r),ev(e,0),C0(e,t,0,!0);break}e:{switch(n=e,a){case xF:case SF:throw Error(`Root did not complete. This is a bug in React.`);case TF:if((t&4194048)!==t&&(t&62914560)!==t)break;case EF:to(t),so(fO,r,t,sL),E0(t,r),(i=t)&127?rk=r:i&4194048&&(mk=r),C0(n,t,CI,!hI);break e;case CF:EI=null;break;case wF:case eI:break;default:throw Error(`Unknown root exit status.`)}if(H.actQueue!==null)_v(n,i,t,EI,oL,eL,CI,xI,wI,hI,a,null,null,fO,r);else{if((t&62914560)===t&&(o=tL+rL-c7(),10<o)){if(C0(n,t,CI,!hI),ot(n,0,!0)!==0)break e;SL=t,n.timeoutHandle=hB(x0.bind(null,n,i,EI,oL,eL,t,CI,xI,wI,hI,a,`Throttled`,fO,r),o);break e}x0(n,i,EI,oL,eL,t,CI,xI,wI,hI,a,null,fO,r)}}break}}while(1);hy(e)}function x0(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=_B;var m=t.subtreeFlags,h=(a&335544064)===a,g=null;(h||m&8192||(m&16785408)==16785408)&&(g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:li},gP=null,c0(t,a,g),h&&(m=g,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=n8.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?tL-c7():(a&4194048)===a?nL-c7():0,(m=e8(g,m))!==null)?(SL=a,e.cancelPendingCommit=m(_v.bind(null,e,t,a,n,r,i,o,s,c,l,u,g,g.waitingForViewTransition?`Waiting for the previous Animation`:0<g.count?0<g.imgCount?`Suspended on CSS and Images`:`Suspended on CSS`:g.imgCount===1?`Suspended on an Image`:0<g.imgCount?`Suspended on Images`:null,f,p)),C0(e,a,o,!l)):_v(e,t,a,n,r,i,o,s,c,l,u,g,d,f,p)}function S0(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!oT(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function C0(e,t,n,r){t=ct(e,t),t&=~SI,t&=~xI,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-x7(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&mt(e,n,t)}function w0(){return(tI&(yF|bF))!==vF||(gy(0,!1),!1)}function T0(){if(Q!==null){if(pI===rI)var e=Q.return;else e=Q,Es(),dd(e),pj=null,mj=0,e=Q;for(;e!==null;)lg(e.alternate,e),e=e.return;Q=null}}function E0(e,t){e&127&&(xO=t),e&4194048&&(ik=t),e&62914560&&(hk=t),e&0x7c000000&&(gk=t)}function ev(e,t){fE&&(console.timeStamp(`Blocking Track`,.003,.003,`Blocking`,U,`primary-light`),console.timeStamp(`Transition Track`,.003,.003,`Transition`,U,`primary-light`),console.timeStamp(`Suspense Track`,.003,.003,`Suspense`,U,`primary-light`),console.timeStamp(`Idle Track`,.003,.003,`Idle`,U,`primary-light`));var n=fO;if(fO=cO(),$!==0&&0<n){if(to($),yI===wF||yI===TF)so(n,fO,t,sL);else{var r=fO,i=sL;if(fE&&!(r<=n)){var a=(t&738197653)===t?`tertiary-dark`:`primary-dark`,o=(t&536870912)===t?`Prewarm`:(t&0xc000095)===t?`Interrupted Hydration`:`Interrupted Render`;i?i.run(console.timeStamp.bind(console,o,n,r,mE,U,a)):console.timeStamp(o,n,r,mE,U,a)}}E0($,fO)}if(n=sL,sL=null,t&127){sL=CO,i=0<=SO&&SO<xO?xO:SO,r=0<=ek&&ek<xO?xO:ek,a=0<=r?r:0<=i?i:fO,0<=rk?(to(2),co(rk,a,t,n)):_k&127&&(to(2),po(xO,a,vk)),n=i;var s=r,c=tk,l=0<nk,u=wO===uO,d=wO===dO;if(i=fO,r=CO,a=TO,o=EO,fE){if(mE=`Blocking`,0<n?n>i&&(n=i):n=i,0<s?s>n&&(s=n):s=n,c!==null&&n>s){var f=l?`secondary-light`:`warning`;r?r.run(console.timeStamp.bind(console,l?`Consecutive`:`Event: `+c,s,n,mE,U,f)):console.timeStamp(l?`Consecutive`:`Event: `+c,s,n,mE,U,f)}i>n&&(s=u?`error`:(t&738197653)===t?`tertiary-light`:`primary-light`,u=d?`Promise Resolved`:u?`Cascading Update`:5<i-n?`Update Blocked`:`Update`,d=[],o!=null&&d.push([`Component name`,o]),a!=null&&d.push([`Method name`,a]),n={start:n,end:i,detail:{devtools:{properties:d,track:mE,trackGroup:U,color:s}}},r?r.run(performance.measure.bind(performance,u,n)):performance.measure(u,n),performance.clearMeasures(u))}SO=-1.1,wO=0,EO=TO=null,rk=-1.1,nk=ek,ek=-1.1,xO=cO()}return t&4194048&&(sL=ck,i=0<=ak&&ak<ik?ik:ak,n=0<=ok&&ok<ik?ik:ok,r=0<=dk&&dk<ik?ik:dk,a=0<=r?r:0<=n?n:fO,0<=mk?(to(256),co(mk,a,t,sL)):_k&4194048&&(to(256),po(ik,a,vk)),d=r,s=fk,c=0<pk,l=sk===dO,a=fO,r=ck,o=lk,u=uk,fE&&(mE=`Transition`,0<n?n>a&&(n=a):n=a,0<i?i>n&&(i=n):i=n,0<d?d>i&&(d=i):d=i,i>d&&s!==null&&(f=c?`secondary-light`:`warning`,r?r.run(console.timeStamp.bind(console,c?`Consecutive`:`Event: `+s,d,i,mE,U,f)):console.timeStamp(c?`Consecutive`:`Event: `+s,d,i,mE,U,f)),n>i&&(r?r.run(console.timeStamp.bind(console,`Action`,i,n,mE,U,`primary-dark`)):console.timeStamp(`Action`,i,n,mE,U,`primary-dark`)),a>n&&(i=l?`Promise Resolved`:5<a-n?`Update Blocked`:`Update`,d=[],u!=null&&d.push([`Component name`,u]),o!=null&&d.push([`Method name`,o]),n={start:n,end:a,detail:{devtools:{properties:d,track:mE,trackGroup:U,color:`primary-light`}}},r?r.run(performance.measure.bind(performance,i,n)):performance.measure(i,n),performance.clearMeasures(i))),ok=ak=-1.1,sk=0,mk=-1.1,pk=dk,dk=-1.1,ik=cO()),t&62914560&&_k&62914560&&(to(4194304),po(hk,fO,vk)),t&0x7c000000&&_k&0x7c000000&&(to(268435456),po(gk,fO,vk)),(n=e.timeoutHandle)!==_B&&(e.timeoutHandle=_B,gB(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),SL=0,T0(),nI=e,Q=n=Eo(e.current,null),$=t,pI=rI,mI=null,hI=!1,gI=st(e,t),_I=!1,yI=xF,wI=CI=SI=xI=bI=0,EI=TI=null,eL=!1,vI=ct(e,t),mo(),e=eE(),1e3<e-TT&&(H.recentlyCreatedOwnerStacks=0,TT=e),nA.discardPendingWarnings(),n}function tv(e,t){X=null,H.H=sN,H.getCurrentStack=null,n7=!1,t7=null,t===ij||t===oj?(t=gl(),pI=oI):t===aj?(t=gl(),pI=sI):pI=t===nP?dI:typeof t==`object`&&t&&typeof t.then==`function`?lI:iI,mI=t;var n=Q;n===null?(yI=SF,gm(e,ss(t,e.current))):n.mode&G&&el(n)}function nv(){var e=aM.current;return e===null?!0:($&4194048)===$?oM===null:($&62914560)===$||$&536870912?e===oM:!1}function rv(){var e=H.H;return H.H=sN,e===null?sN:e}function iv(){var e=H.A;return H.A=mF,e}function av(e){sL===null&&(sL=e._debugTask==null?null:e._debugTask)}function ov(){yI=TF,hI||($&4194048)!==$&&aM.current!==null||(gI=!0),!(bI&0x7ffffff)&&!(xI&0x7ffffff)||nI===null||C0(nI,$,CI,!1)}function sv(e,t,n){var r=tI;tI|=yF;var i=rv(),a=iv();if(nI!==e||$!==t){if(b7){var o=e.memoizedUpdaters;0<o.size&&(my(e,$),o.clear()),yt(e,t)}oL=null,ev(e,t)}t=!1,o=yI;e:do try{if(pI!==rI&&Q!==null){var s=Q,c=mI;switch(pI){case dI:T0(),o=EF;break e;case oI:case aI:case fI:case lI:aM.current===null&&(t=!0);var l=pI;if(pI=rI,mI=null,mv(e,s,c,l),n&&gI){o=xF;break e}break;default:l=pI,pI=rI,mI=null,mv(e,s,c,l)}}cv(),o=yI;break}catch(t){tv(e,t)}while(1);return t&&e.shellSuspendCounter++,Es(),tI=r,H.H=i,H.A=a,Q===null&&(nI=null,$=0,mo()),o}function cv(){for(;Q!==null;)dv(Q)}function lv(e,t){var n=tI;tI|=yF;var r=rv(),i=iv();if(nI!==e||$!==t){if(b7){var a=e.memoizedUpdaters;0<a.size&&(my(e,$),a.clear()),yt(e,t)}oL=null,iL=c7()+aL,ev(e,t)}else gI=st(e,t);e:do try{if(pI!==rI&&Q!==null)t:switch(t=Q,a=mI,pI){case iI:pI=rI,mI=null,mv(e,t,a,iI);break;case aI:case fI:if(pl(a)){pI=rI,mI=null,fv(t);break}t=function(){pI!==aI&&pI!==fI||nI!==e||(pI=uI),hy(e)},a.then(t,t);break e;case oI:pI=uI;break e;case sI:pI=cI;break e;case uI:pl(a)?(pI=rI,mI=null,fv(t)):(pI=rI,mI=null,mv(e,t,a,uI));break;case cI:var o=null;switch(Q.tag){case 26:o=Q.memoizedState;case 5:case 27:var s=Q;if(o?Cb(o):s.stateNode.complete){pI=rI,mI=null;var c=s.sibling;if(c!==null)Q=c;else{var l=s.return;l===null?Q=null:(Q=l,hv(l))}break t}break;default:console.error(`Unexpected type of fiber triggered a suspensey commit. This is a bug in React.`)}pI=rI,mI=null,mv(e,t,a,cI);break;case lI:pI=rI,mI=null,mv(e,t,a,lI);break;case dI:T0(),yI=EF;break e;default:throw Error(`Unexpected SuspendedReason. This is a bug in React.`)}H.actQueue===null?uv():cv();break}catch(t){tv(e,t)}while(1);return Es(),H.H=r,H.A=i,tI=n,Q===null?(nI=null,$=0,mo(),yI):xF}function uv(){for(;Q!==null&&!o7();)dv(Q)}function dv(e){var t=e.alternate;(e.mode&G)===W?t=z(e,eg,t,e,vI):(Ec(e),t=z(e,eg,t,e,vI),el(e)),e.memoizedProps=e.pendingProps,t===null?hv(e):Q=t}function fv(e){var t=z(e,pv,e);e.memoizedProps=e.pendingProps,t===null?hv(e):Q=t}function pv(e){var t=e.alternate,n=(e.mode&G)!==W;switch(n&&Ec(e),e.tag){case 15:case 0:t=sh(t,e,e.pendingProps,e.type,void 0,$);break;case 11:t=sh(t,e,e.pendingProps,e.type.render,e.ref,$);break;case 5:dd(e);var r=e;r===_D&&(K?(bs(r),r.tag===5&&r.stateNode!=null&&(vD=r.stateNode)):(bs(r),K=!0));default:lg(t,e),e=Q=es(e,vI),t=eg(t,e,vI)}return n&&el(e),t}function mv(e,t,n,r){Es(),dd(t),pj=null,mj=0;var i=t.return;try{if(xm(e,i,t,n,$)){yI=SF,gm(e,ss(n,e.current)),Q=null;return}}catch(t){if(i!==null)throw Q=i,t;yI=SF,gm(e,ss(n,e.current)),Q=null;return}t.flags&32768?(K||r===iI?e=!0:gI||$&536870912?e=!1:(hI=e=!0,(r===aI||r===fI||r===oI||r===lI)&&(r=aM.current)!==null&&r.tag===13&&(r.flags|=16384)),gv(t,e)):hv(t)}function hv(e){var t=e;do{if(t.flags&32768){gv(t,hI);return}var n=t.alternate;if(e=t.return,Ec(t),n=z(t,sg,n,t,vI),(t.mode&G)!==W&&tl(t),n!==null){Q=n;return}if((t=t.sibling)!==null){Q=t;return}Q=t=e}while(t!==null);yI===xF&&(yI=eI)}function gv(e,t){do{var n=cg(e.alternate,e);if(n!==null){n.flags&=32767,Q=n;return}if((e.mode&G)!==W){tl(e),n=e.actualDuration;for(var r=e.child;r!==null;)n+=r.actualDuration,r=r.sibling;e.actualDuration=n}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){Q=e;return}Q=e=n}while(e!==null);yI=EF,Q=null}function _v(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){e.cancelPendingCommit=null;do ty();while(yL!==pL);if(nA.flushLegacyContextWarning(),nA.flushPendingUnsafeLifecycleWarnings(),(tI&(yF|bF))!==vF)throw Error(`Should not already be working.`);if(to(n),u===CF)lo(p,m,n,sL);else if(r!==null){if(l=t!==null&&t.alternate!==null&&t.alternate.memoizedState.isDehydrated&&!!(t.flags&256),a=sL,fE&&!(m<=p)){u=[];for(var h=0;h<r.length;h++){var g=r[h].value;u.push([`Recoverable Error`,typeof g==`object`&&g&&typeof g.message==`string`?String(g.message):String(g)])}p={start:p,end:m,detail:{devtools:{color:`primary-dark`,track:mE,trackGroup:U,tooltipText:l?`Hydration Failed`:`Recovered after Error`,properties:u}}},a?a.run(performance.measure.bind(performance,`Recovered`,p)):performance.measure(`Recovered`,p),performance.clearMeasures(`Recovered`)}}else a=sL,!fE||m<=p||(l=(n&738197653)===n?`tertiary-dark`:`primary-dark`,u=(n&536870912)===n?`Prepared`:(n&0xc000095)===n?`Hydrated`:`Render`,a?a.run(console.timeStamp.bind(console,u,p,m,mE,U,l)):console.timeStamp(u,p,m,mE,U,l));if(t!==null){if(n===0&&console.error(`finishedLanes should not be empty during a commit. This is a bug in React.`),t===e.current)throw Error(`Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.`);e===nI&&(Q=nI=null,$=0),xL=t,bL=e,SL=n,TL=i,EL=r,wL=m,rR=f,iR=lL,aR=null,vv(e,t,n,o,s,c,d,f,m)}}function vv(e,t,n,r,i,a,o,s,c){var l=t.lanes|t.childLanes;if(CL=l,l|=TE,pt(e,n,l,r,i,a),tR=null,(n&335544064)===n?(nR=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(nR=null,r=10256),t.actualDuration!==0||(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){var n=H.actQueue;return n===null?i7(e,t):(n.push(t),yR)}(f7,function(){return mB=window.event,iR===lL&&(iR=dL),ny(),null})):(e.callbackNode=null,e.callbackPriority=0),hO=null,pO=cO(),s!==null&&function(e,t,n,r){!fE||t<=e||(r?r.run(console.timeStamp.bind(console,n,e,t,mE,U,`secondary-light`)):console.timeStamp(n,e,t,mE,U,`secondary-light`))}(c,pO,s,sL),hP=!1,s=!!(t.flags&13878),t.subtreeFlags&13878||s){s=H.T,H.T=null,c=s5.p,s5.p=e9,r=tI,tI|=bF;try{r1(e,t,n)}finally{tI=r,s5.p=c,H.T=s}}yL=mL,hP?(_k|=n,vk=null,eR=_3(o,e.containerInfo,nR,Cv,wv,Sv,Tv,ny,yv,bv,xv.bind(null,n))):(Cv(),wv(),Tv())}function yv(e){yL!==pL&&(0,bL.onRecoverableError)(e,Ev(null))}function bv(e){mO=cO(),fo(rR===null?wL:pO,mO,hO,iR===uL,sL),rR=aR=e}function xv(e){if((_k&e)!==0){var t=vk;_k&=~e,vk=null,e&4194048&&!($&4194048)&&!(SL&4194048)&&(to(256),po(ik,c7(),t)),e&62914560&&!($&62914560)&&!(SL&62914560)&&(to(4194304),po(hk,c7(),t)),e&0x7c000000&&!($&0x7c000000)&&!(SL&0x7c000000)&&(to(268435456),po(gk,c7(),t))}}function Sv(){yL===gL&&(yL=pL,x1(xL,bL),yL=_L)}function Cv(){if(yL===mL){yL=pL;var e=bL,t=xL,n=SL,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=H.T,H.T=null;var i=s5.p;s5.p=e9;var a=tI;tI|=bF;try{rF=n,iF=e,oF=sF=!1,yc(),_1(t,e,n),iF=rF=null,n=uB;var o=ma(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&pa(s.ownerDocument.documentElement,s)){if(c!==null&&ha(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=fa(s,h),v=fa(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}aH=!!lB,uB=lB=null}finally{tI=a,s5.p=i,H.T=r}}e.current=t,yL=hL}}function wv(){if(yL===hL){yL=pL;var e=aR;if(e!==null){pO=cO();var t=mO,n=pO;!fE||n<=t||(vk?vk.run(console.timeStamp.bind(console,e,t,n,mE,U,`secondary-light`)):console.timeStamp(e,t,n,mE,U,`secondary-light`))}e=bL,t=xL,n=SL;var r=!!(t.flags&8772);if(t.subtreeFlags&8772||r){r=H.T,H.T=null;var i=s5.p;s5.p=e9;var a=tI;tI|=bF;try{rF=n,iF=e,yc(),a1(e,t.alternate,t),iF=rF=null}finally{tI=a,s5.p=i,H.T=r}}e=wL,t=rR,mO=cO(),fo(t===null?e:pO,mO,hO,iR===uL,sL),yL=gL}}function Tv(){if(yL===_L||yL===gL){if(yL===_L){var e=mO;mO=cO();var t=mO,n=iR===uL;!fE||t<=e||(vk?vk.run(console.timeStamp.bind(console,n?`Interrupted View Transition`:`Starting Animation`,e,t,mE,U,n?`error`:`secondary-light`)):console.timeStamp(n?`Interrupted View Transition`:`Starting Animation`,e,t,mE,U,n?` error`:`secondary-light`)),iR!==uL&&(iR=fL)}yL=pL,e=eR,eR=null,s7(),t=bL;var r=xL;n=SL;var i=EL,a=(n&335544064)===n?10262:10256;(a=r.actualDuration!==0||(r.subtreeFlags&a)!==0||(r.flags&a)!==0)?yL=vL:(yL=pL,xL=bL=null,ey(t,t.pendingLanes),fR=0,pR=null);var o=t.pendingLanes;if(o===0&&(cL=null),a||fy(t),o=bt(n),r=r.stateNode,v7&&typeof v7.onCommitFiberRoot==`function`)try{var s=(r.current.flags&128)==128;switch(o){case e9:var c=u7;break;case t9:c=d7;break;case n9:c=f7;break;case r9:c=m7;break;default:c=f7}v7.onCommitFiberRoot(_7,r,c,s)}catch(e){y7||(y7=!0,console.error(`React instrumentation encountered an error: %o`,e))}if(b7&&t.memoizedUpdaters.clear(),gF.forEach(function(e){return e()}),i!==null){s=H.T,c=s5.p,s5.p=e9,H.T=null;try{var l=t.onRecoverableError;for(r=0;r<i.length;r++){var u=i[r],d=Ev(u.stack);z(u.source,l,u.value,d)}}finally{H.T=s,s5.p=c}}if(l=tR,u=nR,nR=null,l!==null&&(tR=null,u===null&&(u=[]),e!==null))for(d=0;d<l.length;d++)(i=(0,l[d])(u))!==void 0&&e.finished.finally(i);SL&3&&ty(),hy(t),o=t.pendingLanes,n&261930&&o&42?(Sk=!0,t===cR?sR++:(sR=0,cR=t)):(sR=0,cR=null),a||E0(n,mO),gy(0,!1)}}function Ev(e){return e={componentStack:e},Object.defineProperty(e,"digest",{get:function(){console.error(`You are accessing "digest" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.`)}}),e}function ey(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,fc(t))}function ty(){return eR!==null&&(eR.skipTransition(),hR||(hR=!0,console.warn(`A flushSync update cancelled a View Transition because it was called while the View Transition was still preparing. To preserve the synchronous semantics, React had to skip the View Transition. If you can, try to avoid flushSync() in a scenario that's likely to interfere.`)),eR=null,iR=uL),Cv(),wv(),Tv(),ny()}function ny(){if(yL!==vL)return!1;var e=bL,t=CL;CL=0;var n=bt(SL),r=n9===0||n9>n?n9:n;n=H.T;var i=s5.p;try{s5.p=r,H.T=null;var a=TL;TL=null,r=bL;var o=SL;if(yL=pL,xL=bL=null,SL=0,(tI&(yF|bF))!==vF)throw Error(`Cannot flush passive effects while already rendering.`);to(o),lR=!0,uR=!1;var s=0;if(hO=null,s=c7(),iR===fL)po(mO,s,vk);else{var c=mO,l=s,u=iR===dL;!fE||l<=c||(sL?sL.run(console.timeStamp.bind(console,u?`Waiting for Paint`:`Waiting`,c,l,mE,U,`secondary-light`)):console.timeStamp(u?`Waiting for Paint`:`Waiting`,c,l,mE,U,`secondary-light`))}c=tI,tI|=bF;var d=r.current;yc(),d0(d);var f=r.current;d=wL,yc(),r0(r,f,o,a,d),fy(r),tI=c;var p=c7();if(f=s,d=sL,hO===null?!fE||p<=f||(d?d.run(console.timeStamp.bind(console,`Remaining Effects`,f,p,mE,U,`secondary-dark`)):console.timeStamp(`Remaining Effects`,f,p,mE,U,`secondary-dark`)):uo(f,p,hO,!0,d),E0(o,p),gy(0,!1),uR?r===pR?fR++:(fR=0,pR=r):fR=0,uR=lR=!1,v7&&typeof v7.onPostCommitFiberRoot==`function`)try{v7.onPostCommitFiberRoot(_7,r)}catch(e){y7||(y7=!0,console.error(`React instrumentation encountered an error: %o`,e))}var m=r.current.stateNode;return m.effectDuration=0,m.passiveEffectDuration=0,!0}finally{s5.p=i,H.T=n,ey(e,t)}}function ry(e,t,n){t=ss(n,t),rl(t),t=vm(e.stateNode,t,2),(e=cu(e,t,2))!==null&&(ft(e,2),hy(e))}function iy(e,t,n){if(mR=!1,e.tag===3)ry(e,e,n);else{for(;t!==null;){if(t.tag===3){ry(t,e,n);return}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(cL===null||!cL.has(r))){e=ss(n,e),rl(e),n=ym(2),(r=cu(t,n,2))!==null&&(bm(n,r,t,e),ft(r,2),hy(r));return}}t=t.return}console.error(`Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.

Error message:

%s`,n)}}function ay(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new _F;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(_I=!0,i.add(n),r=oy.bind(null,e,t,n),b7&&my(e,n),t.then(r,r))}function oy(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,n&127?0>SO&&(xO=SO=cO(),CO=lO(`Promise Resolved`),wO=dO):n&4194048&&0>ok&&(ik=ok=cO(),ck=lO(`Promise Resolved`),sk=dO),h0()&&H.actQueue===null&&console.error(`A suspended resource finished loading inside a test, but the event was not wrapped in act(...).

When testing, code that resolves suspended data should be wrapped into act(...):

act(() => {
  /* finish loading suspended data */
});
/* assert on the output */

This ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act`),nI===e&&($&n)===n&&((yI===TF||yI===wF&&($&62914560)===$&&c7()-tL<rL)&&(tI&yF)===vF?ev(e,0):SI|=n,wI===$&&(wI=0)),hy(e)}function sy(e,t){t===0&&(t=ut()),(e=_o(e,t))!==null&&(ft(e,t),hy(e))}function cy(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),sy(e,n)}function ly(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(`Pinged unknown suspense boundary type. This is probably a bug in React.`)}r!==null&&r.delete(t),sy(e,n)}function uy(e,t,n){if(t.subtreeFlags&0x8002000)for(t=t.child;t!==null;){var r=e,i=t,a=i.type===_x;a=n||a,i.tag===22?i.memoizedState===null&&(a&&i.flags&0x8002000?z(i,dy,r,i):i.subtreeFlags&0x8000000&&z(i,uy,r,i,a)):i.flags&0x8000000?a&&z(i,dy,r,i):uy(r,i,a),t=t.sibling}}function dy(e,t){it(!0);try{C1(t,xP),p0(t),T1(e,t.alternate,t,xP),a0(e,t,0,null,!1,0)}finally{it(!1)}}function fy(e){var t=!0;e.current.mode&(rD|iD)||(t=!1),uy(e,e.current,t)}function py(e){if((tI&yF)===vF){var t=e.tag;if(t===3||t===1||t===0||t===11||t===14||t===15){if(t=I(e)||`ReactComponent`,gR!==null){if(gR.has(t))return;gR.add(t)}else gR=new Set([t]);z(e,function(){console.error(`Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.`)})}}}function my(e,t){b7&&e.memoizedUpdaters.forEach(function(n){vt(e,n,t)})}function hy(e){e!==xR&&e.next===null&&(xR===null?bR=xR=e:xR=xR.next=e),wR=!0,H.actQueue===null?SR||(SR=!0,Cy()):CR||(CR=!0,Cy())}function gy(e,t){if(!TR&&wR){TR=!0;do for(var n=!1,r=bR;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-x7(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,xy(r,a))}else a=$,!((a=ot(r,r===nI?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==_B))&3)||st(r,a)||(n=!0,xy(r,a))}r=r.next}while(n);TR=!1}}function _y(){mB=window.event,vy()}function vy(){wR=CR=SR=!1;var e=0;ER!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==pB&&(pB=e,!0):(pB=null,!1)}()&&(e=ER);for(var t=c7(),n=null,r=bR;r!==null;){var i=r.next,a=yy(r,t);a===0?(r.next=null,n===null?bR=i:n.next=i,i===null&&(xR=n)):(n=r,(e!==0||a&3)&&(wR=!0)),r=i}yL!==pL&&yL!==vL||gy(e,!1),ER!==0&&(ER=0)}function yy(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-x7(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=lt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=nI,n=$,n=ot(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==_B),r=e.callbackNode,n===0||e===t&&(pI===aI||pI===fI)||e.cancelPendingCommit!==null)return r!==null&&Sy(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||st(e,n)){if((t=n&-n)!==e.callbackPriority||H.actQueue!==null&&r!==ez)Sy(r);else return t;switch(bt(n)){case e9:case t9:n=d7;break;case n9:n=f7;break;case r9:n=m7;break;default:n=f7}return r=by.bind(null,e),H.actQueue===null?n=i7(n,r):(H.actQueue.push(r),n=ez),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&Sy(r),e.callbackPriority=2,e.callbackNode=null,2}function by(e,t){if(Sk=xk=!1,mB=window.event,yL!==pL&&yL!==vL)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(iR===lL&&(iR=dL),ty()&&e.callbackNode!==n)return null;var r=$;return(r=ot(e,e===nI?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==_B))===0?null:(b0(e,r,t),yy(e,c7()),e.callbackNode!=null&&e.callbackNode===n?by.bind(null,e):null)}function xy(e,t){if(ty())return null;xk=Sk,Sk=!1,b0(e,t,!0)}function Sy(e){e!==ez&&e!==null&&a7(e)}function Cy(){H.actQueue!==null&&H.actQueue.push(function(){return vy(),null}),bB(function(){(tI&(yF|bF))===vF?vy():i7(u7,_y)})}function wy(){if(ER===0){var e=Tk;e===0&&(e=w7,!((w7<<=1)&261888)&&(w7=256)),ER=e}return ER}function Ty(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:(et(e,`action`),ci(e))}function Ey(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ty((i[o9]||null).action),o=r.submitter;o&&(t=(t=o[o9]||null)?Ty(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new SC(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ER!==0){var e=new FormData(i,o),t={pending:!0,data:e,method:i.method,action:a};Object.freeze(t),vp(n,t,null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),t={pending:!0,data:e,method:i.method,action:a},Object.freeze(t),vp(n,t,a,e))},currentTarget:i}]})}}function e2(e,t,n){e.currentTarget=n;try{t(e)}catch(e){nE(e)}e.currentTarget=null}function t2(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n];e:{var i=void 0,a=r.event;if(r=r.listeners,t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==i&&a.isPropagationStopped())break e;c===null?e2(a,s,l):z(c,e2,a,s,l),i=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==i&&a.isPropagationStopped())break e;c===null?e2(a,s,l):z(c,e2,a,s,l),i=c}}}}function n2(e,t){nz.has(e)||console.error(`Did not expect a listenToNonDelegatedEvent() call for "%s". This is a bug in React. Please file an issue.`,e);var n=t[c9];n===void 0&&(n=t[c9]=new Set);var r=e+`__bubble`;n.has(r)||(a2(t,e,2,!1),n.add(r))}function r2(e,t,n){nz.has(e)&&!t&&console.error(`Did not expect a listenToNativeEvent() call for "%s" in the bubble phase. This is a bug in React. Please file an issue.`,e);var r=0;t&&(r|=4),a2(n,e,r,t)}function i2(e){if(!e[rz]){e[rz]=!0,m9.forEach(function(t){t!==`selectionchange`&&(nz.has(t)||r2(t,!1,e),r2(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[rz]||(t[rz]=!0,r2(`selectionchange`,!1,t))}}function a2(e,t,n,r){switch(b8(t)){case e9:var i=h8;break;case t9:i=g8;break;default:i=_8}n=i.bind(null,t,n,e),i=void 0,!gC||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function o2(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if((o=wt(s))===null)return;if((c=o.tag)===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}fi(function(){var r=a,i=ui(n),o=[];e:{var s=ST.get(e);if(s!==void 0){var c=SC,l=e;switch(e){case`keypress`:if(hi(n)===0)break e;case`keydown`:case`keyup`:c=fw;break;case`focusin`:l=`focus`,c=iw;break;case`focusout`:l=`blur`,c=iw;break;case`beforeblur`:case`afterblur`:c=iw;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=nw;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=rw;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=hw;break;case hT:case gT:case _T:c=aw;break;case xT:c=gw;break;case`scroll`:case`scrollend`:c=wC;break;case`wheel`:c=_w;break;case`copy`:case`cut`:case`paste`:c=ow;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=pw;break;case`submit`:c=mw;break;case`toggle`:case`beforetoggle`:c=vw}var u=!!(t&4),d=!u&&(e===`scroll`||e===`scrollend`),f=u?s===null?null:s+`Capture`:s;u=[];for(var p=r,m;p!==null;){var h=p;if(m=h.stateNode,(h=h.tag)!==5&&h!==26&&h!==27||m===null||f===null||(h=pi(p,f))!=null&&u.push(s2(p,h,m)),d)break;p=p.return}0<u.length&&(s=new c(s,l,null,n,i),o.push({event:s,listeners:u}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==dC&&(l=n.relatedTarget||n.fromElement)&&(wt(l)||l[s9]))break e;(s||c)&&(l=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,(c=c?wt(c):null)!==null&&(d=x(c),u=c.tag,c!==d||u!==5&&u!==27&&u!==6)&&(c=null)):(s=null,c=r),s!==c&&(u=nw,h=`onMouseLeave`,f=`onMouseEnter`,p=`mouse`,(e===`pointerout`||e===`pointerover`)&&(u=pw,h=`onPointerLeave`,f=`onPointerEnter`,p=`pointer`),d=s==null?l:Et(s),m=c==null?l:Et(c),l=new u(h,p+`leave`,s,n,i),l.target=d,l.relatedTarget=m,h=null,wt(i)===r&&(u=new u(f,p+`enter`,c,n,i),u.target=m,u.relatedTarget=d,h=u),d=h,u=s&&c?N(s,c,l2):null,s!==null&&u2(o,l,s,u,!1),c!==null&&d!==null&&u2(o,d,c,u,!0)))}e:{if(s=r?Et(r):window,(c=s.nodeName&&s.nodeName.toLowerCase())===`select`||c===`input`&&s.type===`file`)var g=na;else if(Ti(s)){if(aT)g=ca;else{g=oa;var _=aa}}else!(c=s.nodeName)||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&ni(r.elementType)&&(g=na):g=sa;if(g&&=g(e,r)){Ei(o,g,n,i);break e}_&&_(e,s,r)}switch(_=r?Et(r):window,e){case`focusin`:(Ti(_)||_.contentEditable===`true`)&&(cT=_,lT=r,uT=null);break;case`focusout`:uT=lT=cT=null;break;case`mousedown`:dT=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:dT=!1,ga(o,n,i);break;case`selectionchange`:if(sT)break;case`keydown`:case`keyup`:ga(o,n,i)}var v;if(xw)e:{switch(e){case`compositionstart`:var y=`onCompositionStart`;break e;case`compositionend`:y=`onCompositionEnd`;break e;case`compositionupdate`:y=`onCompositionUpdate`;break e}y=void 0}else tT?xi(e,n)&&(y=`onCompositionEnd`):e===`keydown`&&n.keyCode===bw&&(y=`onCompositionStart`);y&&(ww&&n.locale!==`ko`&&(tT||y!==`onCompositionStart`?y===`onCompositionEnd`&&tT&&(v=mi()):(vC=i,yC=`value`in vC?vC.value:vC.textContent,tT=!0)),_=c2(r,y),0<_.length&&(y=new sw(y,e,null,n,i),o.push({event:y,listeners:_}),(v||(v=Si(n))!==null)&&(y.data=v))),(v=Cw?Ci(e,n):wi(e,n))&&(y=c2(r,`onBeforeInput`),0<y.length&&(_=new cw(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:_,listeners:y}),_.data=v)),Ey(o,e,r,n,i)}t2(o,t)})}function s2(e,t,n){return{instance:e,listener:t,currentTarget:n}}function c2(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=pi(e,n))!=null&&r.unshift(s2(e,i,a)),(i=pi(e,t))!=null&&r.push(s2(e,i,a))),e.tag===3)return r;e=e.return}return[]}function l2(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function u2(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=pi(n,a))!=null&&o.unshift(s2(n,l,c)):i||(l=pi(n,a))!=null&&o.push(s2(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}function d2(e,t){ai(e,t),e!==`input`&&e!==`textarea`&&e!==`select`||t==null||t.value!==null||iC||(iC=!0,e===`select`&&t.multiple?console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.",e):console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.",e));var n={registrationNameDependencies:h9,possibleRegistrationNames:g9};ni(e)||typeof t.is==`string`||si(e,t,n),t.contentEditable&&!t.suppressContentEditableWarning&&t.children!=null&&console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.")}function f2(e,t,n,r){t!==n&&(n=v2(n),v2(t)!==n&&(r[e]=t))}function p2(e){return!!(e.getAttribute(`vt-share`)||e.getAttribute(`vt-exit`)||e.getAttribute(`vt-enter`)||e.getAttribute(`vt-update`))}function m2(e){if(!p2(e))return!1;var t=e.getAttribute(`vt-name`);return e=e.style[`view-transition-name`],t?t===e:e.startsWith(`_T_`)}function h2(e,t,n){t.forEach(function(t){t===`style`?e.getAttribute(t)!==``&&(((t=e.style).length===1&&t[0]===`view-transition-name`||t.length===2&&t[0]===`view-transition-class`&&t[1]===`view-transition-name`)&&m2(e)||(n.style=T2(e))):n[w2(t)]=e.getAttribute(t)})}function g2(e,t){!1===t?console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.",e,e,e):console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.",e,typeof t)}function _2(e,t){return e=e.namespaceURI===CS||e.namespaceURI===wS?e.ownerDocument.createElementNS(e.namespaceURI,e.tagName):e.ownerDocument.createElement(e.tagName),e.innerHTML=t,e.innerHTML}function v2(e){return Te(e)&&(console.error(`The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.`,we(e)),Ee(e)),(typeof e==`string`?e:``+e).replace(fz,`
`).replace(pz,``)}function y2(e,t){return t=v2(t),v2(e)===t}function b2(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)Tr(r,t,!1),t===`body`||t===`textarea`&&r===``||Er(e,r);else if(typeof r==`number`||typeof r==`bigint`)Tr(``+r,t,!1),t!==`body`&&Er(e,``+r);else return;break;case`className`:dn(e,`class`,r);break;case`tabIndex`:dn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:dn(e,n,r);break;case`style`:ti(e,r,a);return;case`data`:if(t!==`object`){dn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){console.error(n===`src`?`An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.`:`An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.`,n,n),e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}et(r,n),r=ci(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(r!=null&&(t===`form`?n===`formAction`?console.error(`You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.`):typeof r==`function`&&(i.encType==null&&i.method==null||lz||(lz=!0,console.error(`Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.`)),i.target==null||cz||(cz=!0,console.error(`Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window.`))):t===`input`||t===`button`?n===`action`?console.error(`You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.`):t!==`input`||i.type===`submit`||i.type===`image`||oz?t!==`button`||i.type==null||i.type===`submit`||oz?typeof r==`function`&&(i.name==null||sz||(sz=!0,console.error(`Cannot specify a "name" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.`)),i.formEncType==null&&i.formMethod==null||lz||(lz=!0,console.error(`Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.`)),i.formTarget==null||cz||(cz=!0,console.error(`Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window.`))):(oz=!0,console.error(`A button can only specify a formAction along with type="submit" or no type.`)):(oz=!0,console.error(`An input can only specify a formAction along with type="submit" or type="image".`)):console.error(n===`action`?`You can only pass the action prop to <form>.`:`You can only pass the formAction prop to <input> or <button>.`)),typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&b2(e,t,`name`,i.name,i,null),b2(e,t,`formEncType`,i.formEncType,i,null),b2(e,t,`formMethod`,i.formMethod,i,null),b2(e,t,`formTarget`,i.formTarget,i,null)):(b2(e,t,`encType`,i.encType,i,null),b2(e,t,`method`,i.method,i,null),b2(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}et(r,n),r=ci(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(typeof r!=`function`&&g2(n,r),e.onclick=li);return;case`onScroll`:r!=null&&(typeof r!=`function`&&g2(n,r),n2(`scroll`,e));return;case`onScrollEnd`:r!=null&&(typeof r!=`function`&&g2(n,r),n2(`scrollend`,e));return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");if((n=r.__html)!=null){if(i.children!=null)throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}et(r,n),n=ci(r),e.setAttributeNS(mz,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?(et(r,n),e.setAttribute(n,r)):e.removeAttribute(n);break;case`inert`:r!==``||dz[n]||(dz[n]=!0,console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.",n));case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?(et(r,n),e.setAttribute(n,r)):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?(et(r,n),e.setAttribute(n,r)):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):(et(r,n),e.setAttribute(n,r));break;case`popover`:n2(`beforetoggle`,e),n2(`toggle`,e),un(e,`popover`,r);break;case`xlinkActuate`:fn(e,mz,`xlink:actuate`,r);break;case`xlinkArcrole`:fn(e,mz,`xlink:arcrole`,r);break;case`xlinkRole`:fn(e,mz,`xlink:role`,r);break;case`xlinkShow`:fn(e,mz,`xlink:show`,r);break;case`xlinkTitle`:fn(e,mz,`xlink:title`,r);break;case`xlinkType`:fn(e,mz,`xlink:type`,r);break;case`xmlBase`:fn(e,hz,`xml:base`,r);break;case`xmlLang`:fn(e,hz,`xml:lang`,r);break;case`xmlSpace`:fn(e,hz,`xml:space`,r);break;case`is`:a!=null&&console.error(`Cannot update the "is" prop after it has been initialized.`),un(e,`is`,r);break;case`innerText`:case`textContent`:return;case`popoverTarget`:uz||typeof r!=`object`||!r||(uz=!0,console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.",r));default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=ri(n),un(e,n,r);else{h9.hasOwnProperty(n)&&r!=null&&typeof r!=`function`&&g2(n,r);return}}x9=!0}function x2(e,t,n,r,i,a){switch(n){case`style`:ti(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");if((n=r.__html)!=null){if(i.children!=null)throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)Er(e,r);else if(typeof r==`number`||typeof r==`bigint`)Er(e,``+r);else return;break;case`onScroll`:r!=null&&(typeof r!=`function`&&g2(n,r),n2(`scroll`,e));return;case`onScrollEnd`:r!=null&&(typeof r!=`function`&&g2(n,r),n2(`scrollend`,e));return;case`onClick`:r!=null&&(typeof r!=`function`&&g2(n,r),e.onclick=li);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(h9.hasOwnProperty(n))r!=null&&typeof r!=`function`&&g2(n,r);else e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[o9]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}x9=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):un(e,n,r)}return}x9=!0}function S2(e,t,n){switch(d2(t,n),t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:n2(`error`,e),n2(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(t+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");default:b2(e,t,a,o,n,null)}}i&&b2(e,t,`srcSet`,n.srcSet,n,null),r&&b2(e,t,`src`,n.src,n,null);return;case`input`:on(`input`,n),n2(`invalid`,e);var s=a=o=i=null,c=null,l=null;for(r in n)if(n.hasOwnProperty(r)){var u=n[r];if(u!=null)switch(r){case`name`:i=u;break;case`type`:o=u;break;case`checked`:c=u;break;case`defaultChecked`:l=u;break;case`value`:a=u;break;case`defaultValue`:s=u;break;case`children`:case`dangerouslySetInnerHTML`:if(u!=null)throw Error(t+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");break;default:b2(e,t,r,u,n,null)}}yn(e,n),xn(e,a,s,c,l,o,i,!1);return;case`select`:for(i in on(`select`,n),n2(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(s=n[i])!=null)switch(i){case`value`:a=s;break;case`defaultValue`:o=s;break;case`multiple`:r=s;default:b2(e,t,i,s,n,null)}En(e,n),t=a,n=o,e.multiple=!!r,t==null?n!=null&&Tn(e,!!r,n,!0):Tn(e,!!r,t,!1);return;case`textarea`:for(o in on(`textarea`,n),n2(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(s=n[o])!=null)switch(o){case`value`:r=s;break;case`defaultValue`:i=s;break;case`children`:a=s;break;case`dangerouslySetInnerHTML`:if(s!=null)throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");break;default:b2(e,t,o,s,n,null)}er(e,n),nr(e,r,i,a);return;case`option`:for(c in Cn(e,n),n)n.hasOwnProperty(c)&&(r=n[c])!=null&&(c===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:b2(e,t,c,r,n,null));return;case`dialog`:n2(`beforetoggle`,e),n2(`toggle`,e),n2(`cancel`,e),n2(`close`,e);break;case`iframe`:case`object`:n2(`load`,e);break;case`video`:case`audio`:for(r=0;r<tz.length;r++)n2(tz[r],e);break;case`image`:n2(`error`,e),n2(`load`,e);break;case`details`:n2(`toggle`,e);break;case`embed`:case`source`:case`link`:n2(`error`,e),n2(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l])!=null)switch(l){case`children`:case`dangerouslySetInnerHTML`:throw Error(t+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");default:b2(e,t,l,r,n,null)}return;default:if(ni(t)){for(u in n)n.hasOwnProperty(u)&&(r=n[u])!==void 0&&x2(e,t,u,r,n,void 0);return}}for(s in n)n.hasOwnProperty(s)&&(r=n[s])!=null&&b2(e,t,s,r,n,null)}function C2(e,t,n,r){switch(d2(t,r),t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,s=null,c=null,l=null,u=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case`checked`:case`value`:break;case`defaultValue`:c=d;default:r.hasOwnProperty(p)||b2(e,t,p,null,r,d)}}for(var f in r){var p=r[f];if(d=n[f],r.hasOwnProperty(f)&&(p!=null||d!=null))switch(f){case`type`:p!==d&&(x9=!0),a=p;break;case`name`:p!==d&&(x9=!0),i=p;break;case`checked`:p!==d&&(x9=!0),l=p;break;case`defaultChecked`:p!==d&&(x9=!0),u=p;break;case`value`:p!==d&&(x9=!0),o=p;break;case`defaultValue`:p!==d&&(x9=!0),s=p;break;case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(t+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");break;default:p!==d&&b2(e,t,f,p,r,d)}}t=n.type===`checkbox`||n.type===`radio`?n.checked!=null:n.value!=null,r=r.type===`checkbox`||r.type===`radio`?r.checked!=null:r.value!=null,t||!r||az||(console.error(`A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components`),az=!0),!t||r||iz||(console.error(`A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components`),iz=!0),bn(e,o,s,c,l,u,a,i);return;case`select`:for(a in p=o=s=f=null,n)if(c=n[a],n.hasOwnProperty(a)&&c!=null)switch(a){case`value`:break;case`multiple`:p=c;default:r.hasOwnProperty(a)||b2(e,t,a,null,r,c)}for(i in r)if(a=r[i],c=n[i],r.hasOwnProperty(i)&&(a!=null||c!=null))switch(i){case`value`:a!==c&&(x9=!0),f=a;break;case`defaultValue`:a!==c&&(x9=!0),s=a;break;case`multiple`:a!==c&&(x9=!0),o=a;default:a!==c&&b2(e,t,i,a,r,c)}r=s,t=o,n=p,f==null?!!n!=!!t&&(r==null?Tn(e,!!t,t?[]:``,!1):Tn(e,!!t,r,!0)):Tn(e,!!t,f,!1);return;case`textarea`:for(s in p=f=null,n)if(i=n[s],n.hasOwnProperty(s)&&i!=null&&!r.hasOwnProperty(s))switch(s){case`value`:case`children`:break;default:b2(e,t,s,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(x9=!0),f=i;break;case`defaultValue`:i!==a&&(x9=!0),p=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");break;default:i!==a&&b2(e,t,o,i,r,a)}tr(e,f,p);return;case`option`:for(var m in n)f=n[m],n.hasOwnProperty(m)&&f!=null&&!r.hasOwnProperty(m)&&(m===`selected`?e.selected=!1:b2(e,t,m,null,r,f));for(c in r)f=r[c],p=n[c],r.hasOwnProperty(c)&&f!==p&&(f!=null||p!=null)&&(c===`selected`?(f!==p&&(x9=!0),e.selected=f&&typeof f!=`function`&&typeof f!=`symbol`):b2(e,t,c,f,r,p));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!r.hasOwnProperty(h)&&b2(e,t,h,null,r,f);for(l in r)if(f=r[l],p=n[l],r.hasOwnProperty(l)&&f!==p&&(f!=null||p!=null))switch(l){case`children`:case`dangerouslySetInnerHTML`:if(f!=null)throw Error(t+" is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");break;default:b2(e,t,l,f,r,p)}return;default:if(ni(t)){for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!==void 0&&!r.hasOwnProperty(g)&&x2(e,t,g,void 0,r,f);for(u in r)f=r[u],p=n[u],!r.hasOwnProperty(u)||f===p||f===void 0&&p===void 0||x2(e,t,u,f,r,p);return}}for(var _ in n)f=n[_],n.hasOwnProperty(_)&&f!=null&&!r.hasOwnProperty(_)&&b2(e,t,_,null,r,f);for(d in r)f=r[d],p=n[d],!r.hasOwnProperty(d)||f===p||f==null&&p==null||b2(e,t,d,f,r,p)}function w2(e){switch(e){case`class`:return`className`;case`for`:return`htmlFor`;default:return e}}function T2(e){for(var t={},n=e.style,r=0;r<n.length;r++){var i=n[r];i===`view-transition-name`&&m2(e)||(t[i]=n.getPropertyValue(i))}return t}function E2(e,t,n){if(t!=null&&typeof t!=`object`)console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");else{var r,i=r=``,a;for(a in t)if(t.hasOwnProperty(a)){var o=t[a];o!=null&&typeof o!=`boolean`&&o!==``&&(a.indexOf(`--`)===0?(tt(o,a),r+=i+a+`:`+(``+o).trim()):typeof o!=`number`||o===0||SS.has(a)?(tt(o,a),r+=i+a.replace(fS,`-$1`).toLowerCase().replace(pS,`-ms-`)+`:`+(``+o).trim()):r+=i+a.replace(fS,`-$1`).toLowerCase().replace(pS,`-ms-`)+`:`+o+`px`,i=`;`)}r||=null,(t=e.getAttribute(`style`))!==r&&(r=v2(r),(t=v2(t))===r||t[t.length-1]===`;`&&p2(e)||(n.style=T2(e)))}}function e4(e,t,n,r,i,a){if(i.delete(n),(e=e.getAttribute(n))===null)switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:return}else if(r!=null)switch(typeof r){case`function`:case`symbol`:case`boolean`:break;default:if(et(r,t),e===``+r)return}f2(t,e,r,a)}function t4(e,t,n,r,i,a){if(i.delete(n),(e=e.getAttribute(n))===null){switch(typeof r){case`function`:case`symbol`:return}if(!r)return}else switch(typeof r){case`function`:case`symbol`:break;default:if(r)return}f2(t,e,r,a)}function n4(e,t,n,r,i,a){if(i.delete(n),(e=e.getAttribute(n))===null)switch(typeof r){case`undefined`:case`function`:case`symbol`:return}else if(r!=null)switch(typeof r){case`function`:case`symbol`:break;default:if(et(r,n),e===``+r)return}f2(t,e,r,a)}function r4(e,t,n,r,i,a){if(i.delete(n),(e=e.getAttribute(n))===null)switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:return;default:if(isNaN(r))return}else if(r!=null)switch(typeof r){case`function`:case`symbol`:case`boolean`:break;default:if(!isNaN(r)&&(et(r,t),e===``+r))return}f2(t,e,r,a)}function i4(e,t,n,r,i,a){if(i.delete(n),(e=e.getAttribute(n))===null)switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:return}else if(r!=null)switch(typeof r){case`function`:case`symbol`:case`boolean`:break;default:if(et(r,t),n=ci(``+r),e===n)return}f2(t,e,r,a)}function a4(e,t,n,r){for(var i={},a=new Set,o=e.attributes,s=0;s<o.length;s++)switch(o[s].name.toLowerCase()){case`value`:case`checked`:case`selected`:case`vt-name`:case`vt-update`:case`vt-enter`:case`vt-exit`:case`vt-share`:case`vt-parent-enter`:case`vt-parent-exit`:break;default:a.add(o[s].name)}if(ni(t)){for(var c in n)if(n.hasOwnProperty(c)){var l=n[c];if(l!=null){if(h9.hasOwnProperty(c))typeof l!=`function`&&g2(c,l);else if(!0!==n.suppressHydrationWarning)switch(c){case`children`:typeof l!=`string`&&typeof l!=`number`||f2(`children`,e.textContent,l,i);continue;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:continue;case`dangerouslySetInnerHTML`:o=e.innerHTML,(l=l?l.__html:void 0)!=null&&(l=_2(e,l),f2(c,o,l,i));continue;case`style`:a.delete(c),E2(e,l,i);continue;case`offsetParent`:case`offsetTop`:case`offsetLeft`:case`offsetWidth`:case`offsetHeight`:case`isContentEditable`:case`outerText`:case`outerHTML`:a.delete(c.toLowerCase()),console.error("Assignment to read-only property will result in a no-op: `%s`",c);continue;case`className`:a.delete(`class`),o=ln(e,`class`,l),f2(`className`,o,l,i);continue;default:r.context===oB&&t!==`svg`&&t!==`math`?a.delete(c.toLowerCase()):a.delete(c),o=ln(e,c,l),f2(c,o,l,i)}}}}else for(l in n)if(n.hasOwnProperty(l)&&(c=n[l])!=null){if(h9.hasOwnProperty(l))typeof c!=`function`&&g2(l,c);else if(!0!==n.suppressHydrationWarning)switch(l){case`children`:typeof c!=`string`&&typeof c!=`number`||f2(`children`,e.textContent,c,i);continue;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`value`:case`checked`:case`selected`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:continue;case`dangerouslySetInnerHTML`:o=e.innerHTML,(c=c?c.__html:void 0)!=null&&(c=_2(e,c),o!==c&&(i[l]={__html:o}));continue;case`className`:e4(e,l,`class`,c,a,i);continue;case`tabIndex`:e4(e,l,`tabindex`,c,a,i);continue;case`style`:a.delete(l),E2(e,c,i);continue;case`multiple`:a.delete(l),f2(l,e.multiple,c,i);continue;case`muted`:a.delete(l),f2(l,e.muted,c,i);continue;case`autoFocus`:a.delete(`autofocus`),f2(l,e.autofocus,c,i);continue;case`data`:if(t!==`object`){a.delete(l),o=e.getAttribute(`data`),f2(l,o,c,i);continue}case`src`:case`href`:if(!(c!==``||t===`a`&&l===`href`||t===`object`&&l===`data`)){console.error(l===`src`?`An empty string ("") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string.`:`An empty string ("") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.`,l,l);continue}i4(e,l,l,c,a,i);continue;case`action`:case`formAction`:if(o=e.getAttribute(l),typeof c==`function`){a.delete(l.toLowerCase()),l===`formAction`?(a.delete(`name`),a.delete(`formenctype`),a.delete(`formmethod`),a.delete(`formtarget`)):(a.delete(`enctype`),a.delete(`method`),a.delete(`target`));continue}if(o===_z){a.delete(l.toLowerCase()),f2(l,`function`,c,i);continue}i4(e,l,l.toLowerCase(),c,a,i);continue;case`xlinkHref`:i4(e,l,`xlink:href`,c,a,i);continue;case`contentEditable`:n4(e,l,`contenteditable`,c,a,i);continue;case`spellCheck`:n4(e,l,`spellcheck`,c,a,i);continue;case`draggable`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:n4(e,l,l,c,a,i);continue;case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:t4(e,l,l.toLowerCase(),c,a,i);continue;case`capture`:case`download`:e:{s=e;var u=o=l,d=i;if(a.delete(u),(s=s.getAttribute(u))===null)switch(typeof c){case`undefined`:case`function`:case`symbol`:break e;default:if(!1===c)break e}else if(c!=null)switch(typeof c){case`function`:case`symbol`:break;case`boolean`:if(!0===c&&s===``)break e;break;default:if(et(c,o),s===``+c)break e}f2(o,s,c,d)}continue;case`cols`:case`rows`:case`size`:case`span`:e:{if(s=e,u=o=l,d=i,a.delete(u),(s=s.getAttribute(u))===null)switch(typeof c){case`undefined`:case`function`:case`symbol`:case`boolean`:break e;default:if(isNaN(c)||1>c)break e}else if(c!=null)switch(typeof c){case`function`:case`symbol`:case`boolean`:break;default:if(!(isNaN(c)||1>c)&&(et(c,o),s===``+c))break e}f2(o,s,c,d)}continue;case`rowSpan`:r4(e,l,`rowspan`,c,a,i);continue;case`start`:r4(e,l,l,c,a,i);continue;case`xHeight`:e4(e,l,`x-height`,c,a,i);continue;case`xlinkActuate`:e4(e,l,`xlink:actuate`,c,a,i);continue;case`xlinkArcrole`:e4(e,l,`xlink:arcrole`,c,a,i);continue;case`xlinkRole`:e4(e,l,`xlink:role`,c,a,i);continue;case`xlinkShow`:e4(e,l,`xlink:show`,c,a,i);continue;case`xlinkTitle`:e4(e,l,`xlink:title`,c,a,i);continue;case`xlinkType`:e4(e,l,`xlink:type`,c,a,i);continue;case`xmlBase`:e4(e,l,`xml:base`,c,a,i);continue;case`xmlLang`:e4(e,l,`xml:lang`,c,a,i);continue;case`xmlSpace`:e4(e,l,`xml:space`,c,a,i);continue;case`inert`:c!==``||dz[l]||(dz[l]=!0,console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.",l)),t4(e,l,l,c,a,i);continue;default:if(!(2<l.length)||l[0]!==`o`&&l[0]!==`O`||l[1]!==`n`&&l[1]!==`N`){s=ri(l),o=!1,r.context===oB&&t!==`svg`&&t!==`math`?a.delete(s.toLowerCase()):(u=l.toLowerCase(),(u=ES.hasOwnProperty(u)&&ES[u]||null)!==null&&u!==l&&(o=!0,a.delete(u)),a.delete(s));e:if(u=e,d=s,s=c,sn(d)){if(u.hasAttribute(d))u=d.toLowerCase()===`nonce`?u.nonce:u.getAttribute(d),et(s,d),s=u===``+s?s:u;else{switch(typeof s){case`function`:case`symbol`:break e;case`boolean`:if((u=d.toLowerCase().slice(0,5))!==`data-`&&u!==`aria-`)break e}s=s===void 0?void 0:null}}else s=void 0;o||f2(l,s,c,i)}}}return 0<a.size&&!0!==n.suppressHydrationWarning&&h2(e,a,i),Object.keys(i).length===0?null:i}function o4(e,t){switch(e.length){case 0:return``;case 1:return e[0];case 2:return e[0]+` `+t+` `+e[1];default:return e.slice(0,-1).join(`, `)+`, `+t+` `+e[e.length-1]}}function s4(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function c4(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&s4(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&s4(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}function l4(e){return e.nodeType===9?e:e.ownerDocument}function u4(e){switch(e){case wS:return sB;case CS:return cB;default:return oB}}function d4(e,t){if(e===oB)switch(t){case`svg`:return sB;case`math`:return cB;default:return oB}return e===sB&&t===`foreignObject`?oB:e}function f4(e,t,n,r){return n=l4(n).createElement(e),n[a9]=r,n[o9]=t,S2(n,e,t),tn(n),n}function p4(e){if(typeof(e=e.type)!=`string`||e===``||(e=e.toLowerCase())===`module`||e===`importmap`||e===`speculationrules`)return!1;switch(e){case`application/ecmascript`:case`application/javascript`:case`application/x-ecmascript`:case`application/x-javascript`:case`text/ecmascript`:case`text/javascript`:case`text/javascript1.0`:case`text/javascript1.1`:case`text/javascript1.2`:case`text/javascript1.3`:case`text/javascript1.4`:case`text/javascript1.5`:case`text/jscript`:case`text/livescript`:case`text/x-ecmascript`:case`text/x-javascript`:return!1}return!0}function m4(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}function h4(){var e=window.event;return e&&e!==mB?e.type:null}function g4(){var e=window.event;return e&&e!==mB?e.timeStamp:-1.1}function _4(e){setTimeout(function(){throw e})}function v4(e,t,n){switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&e.focus();break;case`img`:n.src?e.src=n.src:n.srcSet&&(e.srcset=n.srcSet)}}function y4(){}function b4(e,t,n,r){C2(e,t,n,r),e[o9]=r}function x4(e){Er(e,``)}function S4(e,t,n){e.nodeValue=n}function C4(e){if(!e.__reactWarnedAboutChildrenConflict){var t=e[o9]||null;if(t!==null){var n=Tt(e);n!==null&&(typeof t.children==`string`||typeof t.children==`number`?(e.__reactWarnedAboutChildrenConflict=!0,z(n,function(){console.error('Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "children" text content using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.')})):t.dangerouslySetInnerHTML!=null&&(e.__reactWarnedAboutChildrenConflict=!0,z(n,function(){console.error('Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets "dangerouslySetInnerHTML" using React. It should be a leaf with no children. Otherwise it\'s ambiguous which children should be used.')})))}}}function w4(e){return e===`head`}function T4(e,t){e.removeChild(t)}function E4(e,t){(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).removeChild(t)}function e3(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===Sz||n===bz){if(r===0){e.removeChild(i),rx(t);return}r--}else if(n===xz||n===Cz||n===wz||n===Tz||n===yz)r++;else if(n===Ez)ib(e.ownerDocument.documentElement);else if(n===tB){n=e.ownerDocument.head,ib(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[f9]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===eB&&ib(e.ownerDocument.body)}n=i}while(n);rx(t)}function t3(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===Sz){if(e===0)break;e--}else n!==xz&&n!==Cz&&n!==wz&&n!==Tz||e++}n=r}while(n)}function n3(e){t3(e,!0)}function r3(e){typeof(e=e.style).setProperty==`function`?e.setProperty(`display`,`none`,`important`):e.display=`none`}function i3(e){e.nodeValue=``}function a3(e){t3(e,!1)}function o3(e,t){t=t[aB],t=t!=null&&t.hasOwnProperty(`display`)?t.display:null,e.style.display=t==null||typeof t==`boolean`?``:(``+t).trim()}function s3(e,t){e.nodeValue=t}function c3(e){for(var t=e.firstChild;t!=null;){if(t.nodeType===1&&getComputedStyle(t).display===`block`){z(Tt(t)||Tt(e),function(e,t){console.error(`You're about to start a <ViewTransition> around a display: inline element <%s>, which itself has a display: block element <%s> inside it. This might trigger a bug in Safari which causes the View Transition to be skipped with a duplicate name error.
https://bugs.webkit.org/show_bug.cgi?id=290923`,e.toLocaleLowerCase(),t.toLocaleLowerCase())},e.tagName,t.tagName);break}if(t.firstChild!=null)t=t.firstChild;else{if(t===e)break;for(;t.nextSibling==null&&t.parentNode!=null&&t.parentNode!==e;)t=t.parentNode;t=t.nextSibling}}}function l3(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1?(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom):c3(e)}}function u3(e,t){e=e.style,t=t[aB];var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function d3(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function f3(e){return d3(e.getBoundingClientRect(),getComputedStyle(e),e)}function p3(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return d3(t,n,e)}function m3(e,t){if(typeof e==`object`&&e)switch(e.name){case`TimeoutError`:return Error(`A ViewTransition timed out because a Navigation stalled. This can happen if a Navigation is blocked on React itself. Such as if it's resolved inside useEffect. This can be solved by moving the resolution to useLayoutEffect.`,{cause:e});case`AbortError`:return t?null:Error(`A ViewTransition was aborted early. This might be because you have other View Transition libraries on the page and only one can run at a time. To avoid this, use only React's built-in <ViewTransition> to coordinate.`,{cause:e});case`InvalidStateError`:if(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)return null}return e}function h3(e){return e.documentElement.clientHeight}function g3(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function _3(e,t,n,r,i,a,o,s,c,l,u){var d=t.nodeType===9?t:t.ownerDocument;try{var f=d.startViewTransition({update:function(){var t=d.defaultView,n=t.navigation&&t.navigation.transition,o=d.fonts.status;r();var s=[];if(o===`loaded`&&(h3(d),d.fonts.status===`loading`&&s.push(d.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,f=0;f<c.length;f++){var p=c[f];if(!p.complete){var m=p.getBoundingClientRect();if(0<m.bottom&&0<m.right&&m.top<t.innerHeight&&m.left<t.innerWidth){if((u+=wb(p))>dV){s.length=o;break}p=new Promise(g3.bind(p)),s.push(p)}}}if(0<s.length)return l(0<o?s.length>o?`Waiting on Fonts and Images`:`Waiting on Fonts`:`Waiting on Images`),t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,xB)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});d.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var e=d.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){p.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var l=n[c],u=l.width;if(i===void 0)i=u;else if(i!==u){s=!1;break}if(u=l.height,a===void 0)a=u;else if(a!==u){s=!1;break}delete l.width,delete l.height,l.transform===`none`&&delete l.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){d.__reactViewTransition===f&&(d.__reactViewTransition=null);try{(e=m3(e,!1))!==null&&c(e)}finally{r(),i(),o(),u()}}),f.finished.finally(function(){for(var e=0;e<p.length;e++)p[e].cancel();d.__reactViewTransition===f&&(d.__reactViewTransition=null),u(),s()}),f}catch{return r(),i(),u(),o(),null}}function v3(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}function y3(e){return{name:e,group:new v3(`group`,e),imagePair:new v3(`image-pair`,e),old:new v3(`old`,e),new:new v3(`new`,e)}}function b3(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function x3(e,t,n,r){return ne(e).addEventListener(t,n,r),!1}function S3(e,t,n,r){return ne(e).removeEventListener(t,n,r),!1}function C3(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function w3(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function T3(e,t,n,r){if(e.length===0)return-1;r=w3(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&w3(a.optionsOrUseCapture)===r)return i}return-1}function E3(e,t){return e.tag!==6&&(e=ne(e),eb(e,t))}function e6(e,t){return t.push(e),!1}function t6(e,t){return e.tag===6?!1:(e=ne(e))===t||e.contains(t)?(t.blur(),!0):!1}function n6(e,t){return e.tag===6||(e=ne(e),t.observe(e)),!1}function r6(e,t){return e.tag===6||(e=ne(e),t.unobserve(e)),!1}function i6(e,t,n){SB.push({fragmentInstance:e,observer:t,instance:n}),CB||(CB=!0,function(e){yB(function(){yB(function(t){return e(t)})})}(function(){CB=!1;var e=SB;SB=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}function a6(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=ne(e),t.push.apply(t,e.getClientRects());return!1}function o6(e,t,n,r,i){var a=wt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=O(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=N(n,a,M))===null?t=!1:(D(t,!0,re,a,n),a=dx,dx=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=N(r,a,M))===null?t=!1:(D(t,!0,j,a,r),a=dx,fx=dx=null,t=a!==null)),t):!1}function s6(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}function c6(e,t){return e=ne(e),l6(e,t),!1}function l6(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function u6(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,C3(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<SB.length;i++){var a=SB[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(SB[r++]=a)}SB.length=r,n.observe(e)}),l6(e,t))}function d6(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,C3(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?i6(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function f6(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:f6(n),Ct(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function p6(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){et(i.name,`name`);var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[f9])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=y6(e.nextSibling))===null)break}return null}function m6(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=y6(e.nextSibling))===null)return null;return e}function h6(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=y6(e.nextSibling))===null)return null;return e}function g6(e){return e.data===Cz||e.data===wz}function _6(e){return e.data===Tz||e.data===Cz&&e.ownerDocument.readyState!==iB}function v6(e,t){var n=e.ownerDocument;if(e.data===wz)e._reactRetry=t;else if(e.data!==Cz||n.readyState!==iB)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function y6(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===xz||t===Tz||t===Cz||t===wz||t===yz||t===nB||t===rB)break;if(t===Sz||t===bz)return null}}return e}function b6(e){if(e.nodeType===1){for(var t=e.nodeName.toLowerCase(),n={},r=e.attributes,i=0;i<r.length;i++){var a=r[i];n[w2(a.name)]=a.name.toLowerCase()===`style`?T2(e):a.value}return{type:t,props:n}}return e.nodeType===8?e.data===yz?{type:`Activity`,props:{}}:{type:`Suspense`,props:{}}:e.nodeValue}function x6(e,t,n){return n===null||!0!==n[vz]?(e.nodeValue===t?e=null:(t=v2(t),e=v2(e.nodeValue)===t?null:e.nodeValue),e):null}function S6(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===Sz||n===bz){if(t===0)return y6(e.nextSibling);t--}else n!==xz&&n!==Tz&&n!==Cz&&n!==wz&&n!==yz||t++}e=e.nextSibling}return null}function C6(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===xz||n===Tz||n===Cz||n===wz||n===yz){if(t===0)return e;t--}else n!==Sz&&n!==bz||t++}e=e.previousSibling}return null}function w6(e){rx(e)}function T6(e){rx(e)}function E6(e){rx(e)}function eb(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function tb(e,t,n,r,i){switch(i&&wr(e,r.ancestorInfo),t=l4(n),e){case`html`:if(!(e=t.documentElement))throw Error(`React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.`);return e;case`head`:if(!(e=t.head))throw Error(`React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.`);return e;case`body`:if(!(e=t.body))throw Error(`React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.`);return e;default:throw Error(`resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.`)}}function nb(e,t,n,r){if(!n[s9]&&Tt(n)){var i=n.tagName.toLowerCase();console.error(`You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.`,i,i,i)}switch(e){case`html`:case`head`:case`body`:break;default:console.error(`acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.`)}for(i=n.attributes;i.length;)n.removeAttributeNode(i[0]);S2(n,e,t),n[a9]=r,n[o9]=t}function rb(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&b2(e,t,r,null,gz,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===li&&(e.onclick=null),Ct(e)}function ib(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ct(e)}function ab(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}function ob(e,t,n){var r=oV;if(r&&typeof t==`string`&&t){var i=vn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),iV.has(i)||(iV.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),S2(t,`link`,e),tn(t),r.head.appendChild(t)))}}function sb(e,t,n,r){var i=(i=m5.current)?ab(i):null;if(!i)throw Error(`"resourceRoot" was expected to exist. This is a bug in React.`);switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=lb(n.href),t=en(i).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=lb(n.href);var a=en(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:TB,preload:null}},a.set(e,o),(a=i.querySelector(ub(e)))?a._p||(o.instance=a,o.state.loading=EB|nV):((a=rV.get(e))||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},rV.set(e,a)),fb(i,e,a,o.state))),t&&r===null)throw n=`

  - `+cb(t)+`
  + `+cb(n),Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key."+n);return o}if(t&&r!==null)throw n=`

  - `+cb(t)+`
  + `+cb(n),Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key."+n);return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=pb(n),t=en(i).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(`getResource encountered a type it did not expect: "`+e+`". this is a bug in React.`)}}function cb(e){var t=0,n=`<link`;return typeof e.rel==`string`?(t++,n+=` rel="`+e.rel+`"`):r7.call(e,`rel`)&&(t++,n+=` rel="`+(e.rel===null?`null`:`invalid type `+typeof e.rel)+`"`),typeof e.href==`string`?(t++,n+=` href="`+e.href+`"`):r7.call(e,`href`)&&(t++,n+=` href="`+(e.href===null?`null`:`invalid type `+typeof e.href)+`"`),typeof e.precedence==`string`?(t++,n+=` precedence="`+e.precedence+`"`):r7.call(e,`precedence`)&&(t++,n+=` precedence={`+(e.precedence===null?`null`:`invalid type `+typeof e.precedence)+`}`),Object.getOwnPropertyNames(e).length>t&&(n+=` ...`),n+` />`}function lb(e){return`href="`+vn(e)+`"`}function ub(e){return`link[rel="stylesheet"][`+e+`]`}function db(e){return V({},e,{"data-precedence":e.precedence,precedence:null})}function fb(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[p9]){r.loading=EB;return}}else t=e.createElement(`link`),t[p9]=!0,t.onload=t.onerror=nn.bind(null,t),S2(t,`link`,n),tn(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=EB}),t.addEventListener(`error`,function(){return r.loading|=eV})}function pb(e){return`[src="`+vn(e)+`"]`}function mb(e){return`script[async]`+e}function hb(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+vn(n.href)+`"]`);if(r)return t.instance=r,tn(r),r;var i=V({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),tn(r),S2(r,`style`,i),gb(r,n.precedence,e),t.instance=r;case`stylesheet`:i=lb(n.href);var a=e.querySelector(ub(i));if(a)return t.state.loading|=nV,t.instance=a,tn(a),a;r=db(n),(i=rV.get(i))&&_b(r,i),a=(e.ownerDocument||e).createElement(`link`),tn(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),S2(a,`link`,r),t.state.loading|=nV,gb(a,n.precedence,e),t.instance=a;case`script`:return a=pb(n.src),(i=e.querySelector(mb(a)))?(t.instance=i,tn(i),i):(r=n,(i=rV.get(a))&&(r=V({},n),vb(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),tn(i),S2(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(`acquireResource encountered a resource type it did not expect: "`+t.type+`". this is a bug in React.`)}else t.type===`stylesheet`&&(t.state.loading&nV)===TB&&(r=t.instance,t.state.loading|=nV,gb(r,n.precedence,e));return t.instance}function gb(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function _b(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function vb(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}function yb(e,t,n){if(sV===null){var r=new Map,i=sV=new Map;i.set(n,r)}else i=sV,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[f9]||a[a9]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==wS){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function bb(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function xb(e,t,n){var r=!n.ancestorInfo.containerTagInScope;if(n.context===sB||t.itemProp!=null)return!r||t.itemProp==null||e!==`meta`&&e!==`title`&&e!==`style`&&e!==`link`&&e!==`script`||console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.",e,e),!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``){r&&console.error('Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel="stylesheet" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence="default"` and `href="some unique resource identifier"`.');break}return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError){if(t.rel===`stylesheet`&&typeof t.precedence==`string`){e=t.href;var i=t.onError,a=t.disabled;n=[],t.onLoad&&n.push("`onLoad`"),i&&n.push("`onError`"),a!=null&&n.push("`disabled`"),i=o4(n,`and`),i+=n.length===1?` prop`:` props`,a=n.length===1?`an `+i:`the `+i,n.length&&console.error('React encountered a <link rel="stylesheet" href="%s" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.',e,a,i)}r&&(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``?console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag"):(t.onError||t.onLoad)&&console.error(`Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.`));break}return t.rel!==`stylesheet`||(e=t.precedence,t=t.disabled,typeof e!=`string`&&r&&console.error(`Cannot render a <link rel="stylesheet" /> outside the main document without knowing its precedence. Consider adding precedence="default" or moving it into the root <head> tag.`),typeof e==`string`&&t==null);case`script`:if(!(e=t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`)||t.onLoad||t.onError||!t.src||typeof t.src!=`string`){r&&(e?t.onLoad||t.onError?console.error(`Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.`):console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>."):console.error(`Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async="" or moving it into the root <head> tag.`));break}return!0;case`noscript`:case`template`:r&&console.error(`Cannot render <%s> outside the main document. Try moving it into the root <head> tag.`,e)}return!1}function Sb(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Cb(e){return e.type!==`stylesheet`||(e.state.loading&tV)!==TB}function wb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Tb(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=wb(t),e.suspenseyImages.push(t)),e=r8.bind(e),t.decode().then(e,e))}function Eb(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&(n.state.loading&nV)===TB){if(n.instance===null){var i=lb(r.href),a=t.querySelector(ub(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=n8.bind(e),t.then(e,e)),n.state.loading|=nV,n.instance=a,tn(a);return}a=t.ownerDocument||t,r=db(r),(i=rV.get(i))&&_b(r,i),a=a.createElement(`link`),tn(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),S2(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&tV)===TB&&(e.count++,n=n8.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}function e8(e,t){return e.stylesheets&&e.count===0&&i8(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&i8(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},cV+t);0<e.imgBytes&&dV===0&&(dV=125*c4()*uV);var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&i8(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>dV?50:lV)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function t8(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)i8(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function n8(){this.count--,t8(this)}function r8(){this.imgCount--,t8(this)}function i8(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,pV=new Map,t.forEach(a8,e),pV=null,n8.call(e))}function a8(e,t){if(!(t.state.loading&nV)){var n=pV.get(e);if(n)var r=n.get(fV);else{n=new Map,pV.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(fV,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(fV,i),n.set(o,i),this.count++,r=n8.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=nV}}function o8(e,t,n,r,i,a,o,s,c){for(this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=_B,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=dt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=dt(0),this.hiddenUpdates=dt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map,this.passiveEffectDuration=this.effectDuration=-0,this.memoizedUpdaters=new Set,e=this.pendingUpdatersLaneMap=[],t=0;31>t;t++)e.push(new Set);this._debugRootType=n?`hydrateRoot()`:`createRoot()`}function s8(e,t,n,r,i,a,o,s,c,l,u,d){return e=new o8(e,t,n,o,c,l,u,d,s),t=nD,!0===a&&(t|=rD|iD),t|=G,a=g(3,null,null,t),e.current=a,a.stateNode=e,t=uc(),dc(t),e.pooledCache=t,dc(t),a.memoizedState={element:r,isDehydrated:n,cache:t},au(a),e}function c8(e){return e?e=EE:EE}function l8(e,t,n,r,i,a){if(v7&&typeof v7.onScheduleFiberRoot==`function`)try{v7.onScheduleFiberRoot(_7,r,n)}catch(e){y7||(y7=!0,console.error(`React instrumentation encountered an error: %o`,e))}i=c8(i),r.context===null?r.context=i:r.pendingContext=i,n7&&t7!==null&&!xV&&(xV=!0,console.error(`Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.

Check the render method of %s.`,I(t7)||`Unknown`)),r=su(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(typeof a!=`function`&&console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.",a),r.callback=a),(n=cu(e,r,t))!==null&&(mc(t,`root.render()`,null),y0(n,e,t),lu(n,e,t))}function u8(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function d8(e,t){u8(e,t),(e=e.alternate)&&u8(e,t)}function f8(e){if(e.tag===13||e.tag===31){var t=_o(e,67108864);t!==null&&y0(t,e,67108864),d8(e,67108864)}}function p8(e){if(e.tag===13||e.tag===31){var t=g0(e);t=_t(t);var n=_o(e,t);n!==null&&y0(n,e,t),d8(e,t)}}function m8(){return t7}function h8(e,t,n,r){var i=H.T;H.T=null;var a=s5.p;try{s5.p=e9,_8(e,t,n,r)}finally{s5.p=a,H.T=i}}function g8(e,t,n,r){var i=H.T;H.T=null;var a=s5.p;try{s5.p=t9,_8(e,t,n,r)}finally{s5.p=a,H.T=i}}function _8(e,t,n,r){if(aH){var i=v8(r);if(i===null)o2(e,t,r,oH,n),x8(e,r);else if(C8(i,e,t,n,r))r.stopPropagation();else if(x8(e,r),t&4&&-1<mH.indexOf(e)){for(;i!==null;){var a=Tt(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=at(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-x7(o);s.entanglements[1]|=c,o&=~c}hy(a),(tI&(yF|bF))===vF&&(iL=c7()+aL,gy(0,!1))}}break;case 31:case 13:(s=_o(a,2))!==null&&y0(s,a,2),w0(),d8(a,2)}if((a=v8(r))===null&&o2(e,t,r,oH,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else o2(e,t,r,null,n)}}function v8(e){return e=ui(e),y8(e)}function y8(e){if(oH=null,(e=wt(e))!==null){var t=x(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=ee(t))!==null)return e;e=null}else if(n===31){if((e=S(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return oH=e,null}function b8(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return e9;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return t9;case`message`:switch(l7()){case u7:return e9;case d7:return t9;case f7:case p7:return n9;case m7:return r9;default:return n9}default:return n9}}function x8(e,t){switch(e){case`focusin`:case`focusout`:cH=null;break;case`dragenter`:case`dragleave`:lH=null;break;case`mouseover`:case`mouseout`:uH=null;break;case`pointerover`:case`pointerout`:dH.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:fH.delete(t.pointerId)}}function S8(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Tt(t))!==null&&f8(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function C8(e,t,n,r,i){switch(t){case`focusin`:return cH=S8(cH,e,t,n,r,i),!0;case`dragenter`:return lH=S8(lH,e,t,n,r,i),!0;case`mouseover`:return uH=S8(uH,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return dH.set(a,S8(dH.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,fH.set(a,S8(fH.get(a)||null,e,t,n,r,i)),!0}return!1}function w8(e){var t=wt(e.target);if(t!==null){var n=x(t);if(n!==null){if((t=n.tag)===13){if((t=ee(n))!==null){e.blockedOn=t,St(e.priority,function(){p8(n)});return}}else if(t===31){if((t=S(n))!==null){e.blockedOn=t,St(e.priority,function(){p8(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function T8(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=v8(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n),i=r;dC!==null&&console.error(`Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue.`),dC=i,n.target.dispatchEvent(r),dC===null&&console.error(`Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue.`),dC=null}else return(t=Tt(n))!==null&&f8(t),e.blockedOn=n,!1;t.shift()}return!0}function E8(e,t,n){T8(e)&&n.delete(t)}function ex(){sH=!1,cH!==null&&T8(cH)&&(cH=null),lH!==null&&T8(lH)&&(lH=null),uH!==null&&T8(uH)&&(uH=null),dH.forEach(E8),fH.forEach(E8)}function tx(e,t){e.blockedOn===t&&(e.blockedOn=null,sH||(sH=!0,cx.unstable_scheduleCallback(cx.unstable_NormalPriority,ex)))}function nx(e){hH!==e&&(hH=e,cx.unstable_scheduleCallback(cx.unstable_NormalPriority,function(){hH===e&&(hH=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(y8(r||n)===null)continue;break}var a=Tt(n);a!==null&&(e.splice(t,3),t-=3,n={pending:!0,data:i,method:n.method,action:r},Object.freeze(n),vp(a,n,r,i))}}))}function rx(e){function t(t){return tx(t,e)}cH!==null&&tx(cH,e),lH!==null&&tx(lH,e),uH!==null&&tx(uH,e),dH.forEach(t),fH.forEach(t);for(var n=0;n<pH.length;n++){var r=pH[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<pH.length&&(n=pH[0]).blockedOn===null;)w8(n),n.blockedOn===null&&pH.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[o9]||null;if(typeof a==`function`)o||nx(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[o9]||null)s=o.formAction;else if(y8(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),nx(n)}}}function ix(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function ax(e){this._internalRoot=e}function ox(e){this._internalRoot=e}function sx(e){e[s9]&&(e._reactRootContainer?console.error(`You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.`):console.error(`You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it.`))}typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart==`function`&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());var cx=d(),lx=p(),ux=h(),dx=null,fx=null,V=Object.assign,px=Symbol.for(`react.element`),mx=Symbol.for(`react.transitional.element`),hx=Symbol.for(`react.portal`),gx=Symbol.for(`react.fragment`),_x=Symbol.for(`react.strict_mode`),vx=Symbol.for(`react.profiler`),yx=Symbol.for(`react.consumer`),bx=Symbol.for(`react.context`),xx=Symbol.for(`react.forward_ref`),Sx=Symbol.for(`react.suspense`),Cx=Symbol.for(`react.suspense_list`),wx=Symbol.for(`react.memo`),Tx=Symbol.for(`react.lazy`),Ex=Symbol.for(`react.activity`),e5=Symbol.for(`react.legacy_hidden`),t5=Symbol.for(`react.memo_cache_sentinel`),n5=Symbol.for(`react.view_transition`),r5=Symbol.for(`react.recoverable`),i5=Symbol.iterator,a5=Symbol.for(`react.client.reference`),o5=Array.isArray,H=lx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,s5=ux.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,c5=Object.freeze({pending:!1,data:null,method:null,action:null}),l5=[],u5=[],d5=-1,f5=ae(null),p5=ae(null),m5=ae(null),h5=ae(null),g5=0,_5,v5,y5,b5,x5,S5,C5;pe.__reactDisabledLog=!0;var w5,T5,E5=!1,e7=new(typeof WeakMap==`function`?WeakMap:Map),t7=null,n7=!1,r7=Object.prototype.hasOwnProperty,i7=cx.unstable_scheduleCallback,a7=cx.unstable_cancelCallback,o7=cx.unstable_shouldYield,s7=cx.unstable_requestPaint,c7=cx.unstable_now,l7=cx.unstable_getCurrentPriorityLevel,u7=cx.unstable_ImmediatePriority,d7=cx.unstable_UserBlockingPriority,f7=cx.unstable_NormalPriority,p7=cx.unstable_LowPriority,m7=cx.unstable_IdlePriority,h7=cx.log,g7=cx.unstable_setDisableYieldValue,_7=null,v7=null,y7=!1,b7=typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`,x7=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(S7(e)/C7|0)|0},S7=Math.log,C7=Math.LN2,w7=256,T7=262144,E7=4194304,e9=2,t9=8,n9=32,r9=268435456,i9=Math.random().toString(36).slice(2),a9=`__reactFiber$`+i9,o9=`__reactProps$`+i9,s9=`__reactContainer$`+i9,c9=`__reactEvents$`+i9,l9=`__reactListeners$`+i9,u9=`__reactHandles$`+i9,d9=`__reactResources$`+i9,f9=`__reactMarker$`+i9,p9=`__reactLoad$`+i9,m9=new Set,h9={},g9={},_9={button:!0,checkbox:!0,image:!0,hidden:!0,radio:!0,reset:!0,submit:!0},v9=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),y9={},b9={},x9=!1,S9=/[\n"\\]/g,C9=!1,w9=!1,T9=!1,E9=!1,eS=!1,tS=!1,nS=[`value`,`defaultValue`],rS=!1,iS=/["'&<>\n\t]|^\s|\s$/,aS=`address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp`.split(` `),oS=`applet caption html table td th marquee object select template foreignObject desc title`.split(` `),sS=oS.concat([`button`]),cS=`dd dt li option optgroup p rp rt`.split(` `),lS={current:null,formTag:null,aTagInScope:null,buttonTagInScope:null,nobrTagInScope:null,pTagInButtonScope:null,listItemTagAutoclosing:null,dlItemTagAutoclosing:null,containerTagInScope:null,implicitRootScope:!1},uS={},dS={animation:`animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction`.split(` `),background:`backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize`.split(` `),backgroundPosition:[`backgroundPositionX`,`backgroundPositionY`],border:`borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth`.split(` `),borderBlock:`borderBlockEndColor borderBlockEndStyle borderBlockEndWidth borderBlockStartColor borderBlockStartStyle borderBlockStartWidth`.split(` `),borderBlockColor:[`borderBlockEndColor`,`borderBlockStartColor`],borderBlockEnd:[`borderBlockEndColor`,`borderBlockEndStyle`,`borderBlockEndWidth`],borderBlockStart:[`borderBlockStartColor`,`borderBlockStartStyle`,`borderBlockStartWidth`],borderBlockStyle:[`borderBlockEndStyle`,`borderBlockStartStyle`],borderBlockWidth:[`borderBlockEndWidth`,`borderBlockStartWidth`],borderBottom:[`borderBottomColor`,`borderBottomStyle`,`borderBottomWidth`],borderColor:[`borderBottomColor`,`borderLeftColor`,`borderRightColor`,`borderTopColor`],borderImage:[`borderImageOutset`,`borderImageRepeat`,`borderImageSlice`,`borderImageSource`,`borderImageWidth`],borderInline:`borderInlineEndColor borderInlineEndStyle borderInlineEndWidth borderInlineStartColor borderInlineStartStyle borderInlineStartWidth`.split(` `),borderInlineColor:[`borderInlineEndColor`,`borderInlineStartColor`],borderInlineEnd:[`borderInlineEndColor`,`borderInlineEndStyle`,`borderInlineEndWidth`],borderInlineStart:[`borderInlineStartColor`,`borderInlineStartStyle`,`borderInlineStartWidth`],borderInlineStyle:[`borderInlineEndStyle`,`borderInlineStartStyle`],borderInlineWidth:[`borderInlineEndWidth`,`borderInlineStartWidth`],borderLeft:[`borderLeftColor`,`borderLeftStyle`,`borderLeftWidth`],borderRadius:[`borderBottomLeftRadius`,`borderBottomRightRadius`,`borderTopLeftRadius`,`borderTopRightRadius`],borderRight:[`borderRightColor`,`borderRightStyle`,`borderRightWidth`],borderStyle:[`borderBottomStyle`,`borderLeftStyle`,`borderRightStyle`,`borderTopStyle`],borderTop:[`borderTopColor`,`borderTopStyle`,`borderTopWidth`],borderWidth:[`borderBottomWidth`,`borderLeftWidth`,`borderRightWidth`,`borderTopWidth`],colorAdjust:[`printColorAdjust`],columnRule:[`columnRuleColor`,`columnRuleStyle`,`columnRuleWidth`],columns:[`columnCount`,`columnWidth`],containIntrinsicSize:[`containIntrinsicHeight`,`containIntrinsicWidth`],container:[`containerName`,`containerType`],flex:[`flexBasis`,`flexGrow`,`flexShrink`],flexFlow:[`flexDirection`,`flexWrap`],font:`fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight`.split(` `),fontSynthesis:[`fontSynthesisPosition`,`fontSynthesisSmallCaps`,`fontSynthesisStyle`,`fontSynthesisWeight`],fontVariant:`fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition`.split(` `),gap:[`columnGap`,`rowGap`],grid:`gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows`.split(` `),gridArea:[`gridColumnEnd`,`gridColumnStart`,`gridRowEnd`,`gridRowStart`],gridColumn:[`gridColumnEnd`,`gridColumnStart`],gridColumnGap:[`columnGap`],gridGap:[`columnGap`,`rowGap`],gridRow:[`gridRowEnd`,`gridRowStart`],gridRowGap:[`rowGap`],gridTemplate:[`gridTemplateAreas`,`gridTemplateColumns`,`gridTemplateRows`],inset:[`bottom`,`left`,`right`,`top`],insetBlock:[`insetBlockEnd`,`insetBlockStart`],insetInline:[`insetInlineEnd`,`insetInlineStart`],listStyle:[`listStyleImage`,`listStylePosition`,`listStyleType`],margin:[`marginBottom`,`marginLeft`,`marginRight`,`marginTop`],marginBlock:[`marginBlockEnd`,`marginBlockStart`],marginInline:[`marginInlineEnd`,`marginInlineStart`],marker:[`markerEnd`,`markerMid`,`markerStart`],mask:`maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize`.split(` `),maskPosition:[`maskPositionX`,`maskPositionY`],offset:[`offsetAnchor`,`offsetDistance`,`offsetPath`,`offsetPosition`,`offsetRotate`],outline:[`outlineColor`,`outlineStyle`,`outlineWidth`],overflow:[`overflowX`,`overflowY`],overscrollBehavior:[`overscrollBehaviorX`,`overscrollBehaviorY`],padding:[`paddingBottom`,`paddingLeft`,`paddingRight`,`paddingTop`],paddingBlock:[`paddingBlockEnd`,`paddingBlockStart`],paddingInline:[`paddingInlineEnd`,`paddingInlineStart`],pageBreakAfter:[`breakAfter`],pageBreakBefore:[`breakBefore`],pageBreakInside:[`breakInside`],placeContent:[`alignContent`,`justifyContent`],placeItems:[`alignItems`,`justifyItems`],placeSelf:[`alignSelf`,`justifySelf`],scrollMargin:[`scrollMarginBottom`,`scrollMarginLeft`,`scrollMarginRight`,`scrollMarginTop`],scrollMarginBlock:[`scrollMarginBlockEnd`,`scrollMarginBlockStart`],scrollMarginInline:[`scrollMarginInlineEnd`,`scrollMarginInlineStart`],scrollPadding:[`scrollPaddingBottom`,`scrollPaddingLeft`,`scrollPaddingRight`,`scrollPaddingTop`],scrollPaddingBlock:[`scrollPaddingBlockEnd`,`scrollPaddingBlockStart`],scrollPaddingInline:[`scrollPaddingInlineEnd`,`scrollPaddingInlineStart`],textDecoration:[`textDecorationColor`,`textDecorationLine`,`textDecorationStyle`,`textDecorationThickness`],textEmphasis:[`textEmphasisColor`,`textEmphasisStyle`],textWrap:[`textWrapMode`,`textWrapStyle`],transition:[`transitionBehavior`,`transitionDelay`,`transitionDuration`,`transitionProperty`,`transitionTimingFunction`],verticalAlign:[`alignmentBaseline`,`baselineShift`,`baselineSource`],whiteSpace:[`textWrapMode`,`whiteSpaceCollapse`],wordWrap:[`overflowWrap`]},fS=/([A-Z])/g,pS=/^ms-/,mS=/^(?:webkit|moz|o)[A-Z]/,hS=/^-ms-/,gS=/-(.)/g,_S=/;\s*$/,vS={},yS={},bS=!1,xS=!1,SS=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `)),CS=`http://www.w3.org/1998/Math/MathML`,wS=`http://www.w3.org/2000/svg`,TS=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),ES={accept:`accept`,acceptcharset:`acceptCharset`,"accept-charset":`acceptCharset`,accesskey:`accessKey`,action:`action`,allowfullscreen:`allowFullScreen`,alt:`alt`,as:`as`,async:`async`,autocapitalize:`autoCapitalize`,autocomplete:`autoComplete`,autocorrect:`autoCorrect`,autofocus:`autoFocus`,autoplay:`autoPlay`,autosave:`autoSave`,capture:`capture`,cellpadding:`cellPadding`,cellspacing:`cellSpacing`,challenge:`challenge`,charset:`charSet`,checked:`checked`,children:`children`,cite:`cite`,class:`className`,classid:`classID`,classname:`className`,cols:`cols`,colspan:`colSpan`,content:`content`,contenteditable:`contentEditable`,contextmenu:`contextMenu`,controls:`controls`,controlslist:`controlsList`,coords:`coords`,credentialless:`credentialless`,crossorigin:`crossOrigin`,dangerouslysetinnerhtml:`dangerouslySetInnerHTML`,data:`data`,datetime:`dateTime`,default:`default`,defaultchecked:`defaultChecked`,defaultvalue:`defaultValue`,defer:`defer`,dir:`dir`,disabled:`disabled`,disablepictureinpicture:`disablePictureInPicture`,disableremoteplayback:`disableRemotePlayback`,download:`download`,draggable:`draggable`,enctype:`encType`,enterkeyhint:`enterKeyHint`,fetchpriority:`fetchPriority`,for:`htmlFor`,form:`form`,formmethod:`formMethod`,formaction:`formAction`,formenctype:`formEncType`,formnovalidate:`formNoValidate`,formtarget:`formTarget`,frameborder:`frameBorder`,headers:`headers`,height:`height`,hidden:`hidden`,high:`high`,href:`href`,hreflang:`hrefLang`,htmlfor:`htmlFor`,httpequiv:`httpEquiv`,"http-equiv":`httpEquiv`,icon:`icon`,id:`id`,imagesizes:`imageSizes`,imagesrcset:`imageSrcSet`,inert:`inert`,innerhtml:`innerHTML`,inputmode:`inputMode`,integrity:`integrity`,is:`is`,itemid:`itemID`,itemprop:`itemProp`,itemref:`itemRef`,itemscope:`itemScope`,itemtype:`itemType`,keyparams:`keyParams`,keytype:`keyType`,kind:`kind`,label:`label`,lang:`lang`,list:`list`,loop:`loop`,low:`low`,manifest:`manifest`,marginwidth:`marginWidth`,marginheight:`marginHeight`,max:`max`,maxlength:`maxLength`,media:`media`,mediagroup:`mediaGroup`,method:`method`,min:`min`,minlength:`minLength`,multiple:`multiple`,muted:`muted`,name:`name`,nomodule:`noModule`,nonce:`nonce`,novalidate:`noValidate`,open:`open`,optimum:`optimum`,pattern:`pattern`,placeholder:`placeholder`,playsinline:`playsInline`,poster:`poster`,preload:`preload`,profile:`profile`,radiogroup:`radioGroup`,readonly:`readOnly`,referrerpolicy:`referrerPolicy`,rel:`rel`,required:`required`,reversed:`reversed`,role:`role`,rows:`rows`,rowspan:`rowSpan`,sandbox:`sandbox`,scope:`scope`,scoped:`scoped`,scrolling:`scrolling`,seamless:`seamless`,selected:`selected`,shape:`shape`,size:`size`,sizes:`sizes`,span:`span`,spellcheck:`spellCheck`,src:`src`,srcdoc:`srcDoc`,srclang:`srcLang`,srcset:`srcSet`,start:`start`,step:`step`,style:`style`,summary:`summary`,tabindex:`tabIndex`,target:`target`,title:`title`,type:`type`,usemap:`useMap`,value:`value`,width:`width`,wmode:`wmode`,wrap:`wrap`,about:`about`,accentheight:`accentHeight`,"accent-height":`accentHeight`,accumulate:`accumulate`,additive:`additive`,alignmentbaseline:`alignmentBaseline`,"alignment-baseline":`alignmentBaseline`,allowreorder:`allowReorder`,alphabetic:`alphabetic`,amplitude:`amplitude`,arabicform:`arabicForm`,"arabic-form":`arabicForm`,ascent:`ascent`,attributename:`attributeName`,attributetype:`attributeType`,autoreverse:`autoReverse`,azimuth:`azimuth`,basefrequency:`baseFrequency`,baselineshift:`baselineShift`,"baseline-shift":`baselineShift`,baseprofile:`baseProfile`,bbox:`bbox`,begin:`begin`,bias:`bias`,by:`by`,calcmode:`calcMode`,capheight:`capHeight`,"cap-height":`capHeight`,clip:`clip`,clippath:`clipPath`,"clip-path":`clipPath`,clippathunits:`clipPathUnits`,cliprule:`clipRule`,"clip-rule":`clipRule`,color:`color`,colorinterpolation:`colorInterpolation`,"color-interpolation":`colorInterpolation`,colorinterpolationfilters:`colorInterpolationFilters`,"color-interpolation-filters":`colorInterpolationFilters`,colorprofile:`colorProfile`,"color-profile":`colorProfile`,colorrendering:`colorRendering`,"color-rendering":`colorRendering`,contentscripttype:`contentScriptType`,contentstyletype:`contentStyleType`,cursor:`cursor`,cx:`cx`,cy:`cy`,d:`d`,datatype:`datatype`,decelerate:`decelerate`,descent:`descent`,diffuseconstant:`diffuseConstant`,direction:`direction`,display:`display`,divisor:`divisor`,dominantbaseline:`dominantBaseline`,"dominant-baseline":`dominantBaseline`,dur:`dur`,dx:`dx`,dy:`dy`,edgemode:`edgeMode`,elevation:`elevation`,enablebackground:`enableBackground`,"enable-background":`enableBackground`,end:`end`,exponent:`exponent`,externalresourcesrequired:`externalResourcesRequired`,fill:`fill`,fillopacity:`fillOpacity`,"fill-opacity":`fillOpacity`,fillrule:`fillRule`,"fill-rule":`fillRule`,filter:`filter`,filterres:`filterRes`,filterunits:`filterUnits`,floodopacity:`floodOpacity`,"flood-opacity":`floodOpacity`,floodcolor:`floodColor`,"flood-color":`floodColor`,focusable:`focusable`,fontfamily:`fontFamily`,"font-family":`fontFamily`,fontsize:`fontSize`,"font-size":`fontSize`,fontsizeadjust:`fontSizeAdjust`,"font-size-adjust":`fontSizeAdjust`,fontstretch:`fontStretch`,"font-stretch":`fontStretch`,fontstyle:`fontStyle`,"font-style":`fontStyle`,fontvariant:`fontVariant`,"font-variant":`fontVariant`,fontweight:`fontWeight`,"font-weight":`fontWeight`,format:`format`,from:`from`,fx:`fx`,fy:`fy`,g1:`g1`,g2:`g2`,glyphname:`glyphName`,"glyph-name":`glyphName`,glyphorientationhorizontal:`glyphOrientationHorizontal`,"glyph-orientation-horizontal":`glyphOrientationHorizontal`,glyphorientationvertical:`glyphOrientationVertical`,"glyph-orientation-vertical":`glyphOrientationVertical`,glyphref:`glyphRef`,gradienttransform:`gradientTransform`,gradientunits:`gradientUnits`,hanging:`hanging`,horizadvx:`horizAdvX`,"horiz-adv-x":`horizAdvX`,horizoriginx:`horizOriginX`,"horiz-origin-x":`horizOriginX`,ideographic:`ideographic`,imagerendering:`imageRendering`,"image-rendering":`imageRendering`,in2:`in2`,in:`in`,inlist:`inlist`,intercept:`intercept`,k1:`k1`,k2:`k2`,k3:`k3`,k4:`k4`,k:`k`,kernelmatrix:`kernelMatrix`,kernelunitlength:`kernelUnitLength`,kerning:`kerning`,keypoints:`keyPoints`,keysplines:`keySplines`,keytimes:`keyTimes`,lengthadjust:`lengthAdjust`,letterspacing:`letterSpacing`,"letter-spacing":`letterSpacing`,lightingcolor:`lightingColor`,"lighting-color":`lightingColor`,limitingconeangle:`limitingConeAngle`,local:`local`,markerend:`markerEnd`,"marker-end":`markerEnd`,markerheight:`markerHeight`,markermid:`markerMid`,"marker-mid":`markerMid`,markerstart:`markerStart`,"marker-start":`markerStart`,markerunits:`markerUnits`,markerwidth:`markerWidth`,mask:`mask`,maskcontentunits:`maskContentUnits`,masktype:`maskType`,maskunits:`maskUnits`,mathematical:`mathematical`,mode:`mode`,numoctaves:`numOctaves`,offset:`offset`,opacity:`opacity`,operator:`operator`,order:`order`,orient:`orient`,orientation:`orientation`,origin:`origin`,overflow:`overflow`,overlineposition:`overlinePosition`,"overline-position":`overlinePosition`,overlinethickness:`overlineThickness`,"overline-thickness":`overlineThickness`,paintorder:`paintOrder`,"paint-order":`paintOrder`,panose1:`panose1`,"panose-1":`panose1`,pathlength:`pathLength`,patterncontentunits:`patternContentUnits`,patterntransform:`patternTransform`,patternunits:`patternUnits`,pointerevents:`pointerEvents`,"pointer-events":`pointerEvents`,points:`points`,pointsatx:`pointsAtX`,pointsaty:`pointsAtY`,pointsatz:`pointsAtZ`,popover:`popover`,popovertarget:`popoverTarget`,popovertargetaction:`popoverTargetAction`,prefix:`prefix`,preservealpha:`preserveAlpha`,preserveaspectratio:`preserveAspectRatio`,primitiveunits:`primitiveUnits`,property:`property`,r:`r`,radius:`radius`,refx:`refX`,refy:`refY`,renderingintent:`renderingIntent`,"rendering-intent":`renderingIntent`,repeatcount:`repeatCount`,repeatdur:`repeatDur`,requiredextensions:`requiredExtensions`,requiredfeatures:`requiredFeatures`,resource:`resource`,restart:`restart`,result:`result`,results:`results`,rotate:`rotate`,rx:`rx`,ry:`ry`,scale:`scale`,security:`security`,seed:`seed`,shaperendering:`shapeRendering`,"shape-rendering":`shapeRendering`,slope:`slope`,spacing:`spacing`,specularconstant:`specularConstant`,specularexponent:`specularExponent`,speed:`speed`,spreadmethod:`spreadMethod`,startoffset:`startOffset`,stddeviation:`stdDeviation`,stemh:`stemh`,stemv:`stemv`,stitchtiles:`stitchTiles`,stopcolor:`stopColor`,"stop-color":`stopColor`,stopopacity:`stopOpacity`,"stop-opacity":`stopOpacity`,strikethroughposition:`strikethroughPosition`,"strikethrough-position":`strikethroughPosition`,strikethroughthickness:`strikethroughThickness`,"strikethrough-thickness":`strikethroughThickness`,string:`string`,stroke:`stroke`,strokedasharray:`strokeDasharray`,"stroke-dasharray":`strokeDasharray`,strokedashoffset:`strokeDashoffset`,"stroke-dashoffset":`strokeDashoffset`,strokelinecap:`strokeLinecap`,"stroke-linecap":`strokeLinecap`,strokelinejoin:`strokeLinejoin`,"stroke-linejoin":`strokeLinejoin`,strokemiterlimit:`strokeMiterlimit`,"stroke-miterlimit":`strokeMiterlimit`,strokewidth:`strokeWidth`,"stroke-width":`strokeWidth`,strokeopacity:`strokeOpacity`,"stroke-opacity":`strokeOpacity`,suppresscontenteditablewarning:`suppressContentEditableWarning`,suppresshydrationwarning:`suppressHydrationWarning`,surfacescale:`surfaceScale`,systemlanguage:`systemLanguage`,tablevalues:`tableValues`,targetx:`targetX`,targety:`targetY`,textanchor:`textAnchor`,"text-anchor":`textAnchor`,textdecoration:`textDecoration`,"text-decoration":`textDecoration`,textlength:`textLength`,textrendering:`textRendering`,"text-rendering":`textRendering`,to:`to`,transform:`transform`,transformorigin:`transformOrigin`,"transform-origin":`transformOrigin`,typeof:`typeof`,u1:`u1`,u2:`u2`,underlineposition:`underlinePosition`,"underline-position":`underlinePosition`,underlinethickness:`underlineThickness`,"underline-thickness":`underlineThickness`,unicode:`unicode`,unicodebidi:`unicodeBidi`,"unicode-bidi":`unicodeBidi`,unicoderange:`unicodeRange`,"unicode-range":`unicodeRange`,unitsperem:`unitsPerEm`,"units-per-em":`unitsPerEm`,unselectable:`unselectable`,valphabetic:`vAlphabetic`,"v-alphabetic":`vAlphabetic`,values:`values`,vectoreffect:`vectorEffect`,"vector-effect":`vectorEffect`,version:`version`,vertadvy:`vertAdvY`,"vert-adv-y":`vertAdvY`,vertoriginx:`vertOriginX`,"vert-origin-x":`vertOriginX`,vertoriginy:`vertOriginY`,"vert-origin-y":`vertOriginY`,vhanging:`vHanging`,"v-hanging":`vHanging`,videographic:`vIdeographic`,"v-ideographic":`vIdeographic`,viewbox:`viewBox`,viewtarget:`viewTarget`,visibility:`visibility`,vmathematical:`vMathematical`,"v-mathematical":`vMathematical`,vocab:`vocab`,widths:`widths`,wordspacing:`wordSpacing`,"word-spacing":`wordSpacing`,writingmode:`writingMode`,"writing-mode":`writingMode`,x1:`x1`,x2:`x2`,x:`x`,xchannelselector:`xChannelSelector`,xheight:`xHeight`,"x-height":`xHeight`,xlinkactuate:`xlinkActuate`,"xlink:actuate":`xlinkActuate`,xlinkarcrole:`xlinkArcrole`,"xlink:arcrole":`xlinkArcrole`,xlinkhref:`xlinkHref`,"xlink:href":`xlinkHref`,xlinkrole:`xlinkRole`,"xlink:role":`xlinkRole`,xlinkshow:`xlinkShow`,"xlink:show":`xlinkShow`,xlinktitle:`xlinkTitle`,"xlink:title":`xlinkTitle`,xlinktype:`xlinkType`,"xlink:type":`xlinkType`,xmlbase:`xmlBase`,"xml:base":`xmlBase`,xmllang:`xmlLang`,"xml:lang":`xmlLang`,xmlns:`xmlns`,"xml:space":`xmlSpace`,xmlnsxlink:`xmlnsXlink`,"xmlns:xlink":`xmlnsXlink`,xmlspace:`xmlSpace`,y1:`y1`,y2:`y2`,y:`y`,ychannelselector:`yChannelSelector`,z:`z`,zoomandpan:`zoomAndPan`},eC={"aria-current":0,"aria-description":0,"aria-details":0,"aria-disabled":0,"aria-hidden":0,"aria-invalid":0,"aria-keyshortcuts":0,"aria-label":0,"aria-roledescription":0,"aria-autocomplete":0,"aria-checked":0,"aria-expanded":0,"aria-haspopup":0,"aria-level":0,"aria-modal":0,"aria-multiline":0,"aria-multiselectable":0,"aria-orientation":0,"aria-placeholder":0,"aria-pressed":0,"aria-readonly":0,"aria-required":0,"aria-selected":0,"aria-sort":0,"aria-valuemax":0,"aria-valuemin":0,"aria-valuenow":0,"aria-valuetext":0,"aria-atomic":0,"aria-busy":0,"aria-live":0,"aria-relevant":0,"aria-dropeffect":0,"aria-grabbed":0,"aria-activedescendant":0,"aria-colcount":0,"aria-colindex":0,"aria-colspan":0,"aria-controls":0,"aria-describedby":0,"aria-errormessage":0,"aria-flowto":0,"aria-labelledby":0,"aria-owns":0,"aria-posinset":0,"aria-rowcount":0,"aria-rowindex":0,"aria-rowspan":0,"aria-setsize":0,"aria-braillelabel":0,"aria-brailleroledescription":0,"aria-colindextext":0,"aria-rowindextext":0},tC={},nC=RegExp(`^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),rC=RegExp(`^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),iC=!1,aC={},oC=/^on./,sC=/^on[^A-Z]/,cC=RegExp(`^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),lC=RegExp(`^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),uC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i,dC=null,fC=null,pC=null,mC=!1,hC=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,gC=!1;if(hC)try{var _C={};Object.defineProperty(_C,"passive",{get:function(){gC=!0}}),window.addEventListener(`test`,_C,_C),window.removeEventListener(`test`,_C,_C)}catch{gC=!1}var vC=null,yC=null,bC=null,xC={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},SC=vi(xC),CC=V({},xC,{view:0,detail:0}),wC=vi(CC),TC,EC,ew,tw=V({},CC,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==ew&&(ew&&e.type===`mousemove`?(TC=e.screenX-ew.screenX,EC=e.screenY-ew.screenY):EC=TC=0,ew=e),TC)},movementY:function(e){return`movementY`in e?e.movementY:EC}}),nw=vi(tw),rw=vi(V({},tw,{dataTransfer:0})),iw=vi(V({},CC,{relatedTarget:0})),aw=vi(V({},xC,{animationName:0,elapsedTime:0,pseudoElement:0})),ow=vi(V({},xC,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),sw=vi(V({},xC,{data:0})),cw=sw,lw={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},uw={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},dw={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`},fw=vi(V({},CC,{key:function(e){if(e.key){var t=lw[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=hi(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?uw[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bi,charCode:function(e){return e.type===`keypress`?hi(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?hi(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),pw=vi(V({},tw,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),mw=vi(V({},xC,{submitter:0})),hw=vi(V({},CC,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bi})),gw=vi(V({},xC,{propertyName:0,elapsedTime:0,pseudoElement:0})),_w=vi(V({},tw,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),vw=vi(V({},xC,{newState:0,oldState:0,source:0})),yw=[9,13,27,32],bw=229,xw=hC&&`CompositionEvent`in window,Sw=null;hC&&`documentMode`in document&&(Sw=document.documentMode);var Cw=hC&&`TextEvent`in window&&!Sw,ww=hC&&(!xw||Sw&&8<Sw&&11>=Sw),Tw=32,Ew=String.fromCharCode(Tw),eT=!1,tT=!1,nT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0},rT=null,iT=null,aT=!1;hC&&(aT=function(e){if(!hC)return!1;e=`on`+e;var t=e in document;return t||=((t=document.createElement(`div`)).setAttribute(e,`return;`),typeof t[e]==`function`)}(`input`)&&(!document.documentMode||9<document.documentMode));var oT=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t},sT=hC&&`documentMode`in document&&11>=document.documentMode,cT=null,lT=null,uT=null,dT=!1,fT={animationend:_a(`Animation`,`AnimationEnd`),animationiteration:_a(`Animation`,`AnimationIteration`),animationstart:_a(`Animation`,`AnimationStart`),transitionrun:_a(`Transition`,`TransitionRun`),transitionstart:_a(`Transition`,`TransitionStart`),transitioncancel:_a(`Transition`,`TransitionCancel`),transitionend:_a(`Transition`,`TransitionEnd`)},pT={},mT={};hC&&(mT=document.createElement(`div`).style,`AnimationEvent`in window||(delete fT.animationend.animation,delete fT.animationiteration.animation,delete fT.animationstart.animation),`TransitionEvent`in window||delete fT.transitionend.transition);var hT=va(`animationend`),gT=va(`animationiteration`),_T=va(`animationstart`),vT=va(`transitionrun`),yT=va(`transitionstart`),bT=va(`transitioncancel`),xT=va(`transitionend`),ST=new Map,CT=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);CT.push(`scrollEnd`);var wT=0,TT=0;if(typeof performance==`object`&&typeof performance.now==`function`)var ET=performance,eE=function(){return ET.now()};else{var tE=Date;eE=function(){return tE.now()}}var nE=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},rE=`This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.`,iE=0,aE=1,oE=2,sE=3,cE=100,lE=`-\xA0`,uE=`+\xA0`,dE=` \xA0`,fE=typeof console<`u`&&typeof console.timeStamp==`function`&&typeof performance<`u`&&typeof performance.measure==`function`,pE=`Components ⚛`,U=`Scheduler ⚛`,mE=`Blocking`,hE=!1,gE={color:`primary`,properties:null,tooltipText:``,track:pE},_E={start:-0,end:-0,detail:{devtools:gE}},vE=[`Changed Props`,``],yE=`This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.`,bE=[`Changed Props`,yE],xE=1,SE=2,CE=[],wE=0,TE=0,EE={};Object.freeze(EE);var eD=null,tD=null,W=0,nD=1,G=2,rD=8,iD=16,aD=32,oD=!1;try{Object.preventExtensions({})}catch{oD=!0}var sD=new WeakMap,cD=[],lD=0,uD=null,dD=0,fD=[],pD=0,mD=null,hD=1,gD=``,_D=null,vD=null,K=!1,yD=!1,bD=null,xD=null,SD=!1,CD=Error(`Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React.`),wD=ae(null),TD=ae(null),ED={},eO=null,tO=null,nO=!1,rO=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},iO=cx.unstable_scheduleCallback,aO=cx.unstable_NormalPriority,oO={$$typeof:bx,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0,_currentRenderer:null,_currentRenderer2:null},sO=null,cO=cx.unstable_now,lO=console.createTask?console.createTask:function(){return null},uO=1,dO=2,fO=-0,pO=-0,mO=-0,hO=null,gO=-1.1,_O=-0,vO=-0,q=-1.1,J=-1.1,yO=null,bO=!1,xO=-0,SO=-1.1,CO=null,wO=0,TO=null,EO=null,ek=-1.1,tk=null,nk=-1.1,rk=-1.1,ik=-0,ak=-1.1,ok=-1.1,sk=0,ck=null,lk=null,uk=null,dk=-1.1,fk=null,pk=-1.1,mk=-1.1,hk=-0,gk=-0,_k=0,vk=null,yk=0,bk=-1.1,xk=!1,Sk=!1,Ck=null,wk=0,Tk=0,Ek=null,eA=H.S;H.S=function(e,t){if(nL=c7(),typeof t==`object`&&t&&typeof t.then==`function`){if(0>ak&&0>ok){ak=cO();var n=g4(),r=h4();(n!==pk||r!==fk)&&(pk=-1.1),dk=n,fk=r}ol(e,t)}if(sO!==null)for(n=bR;n!==null;)pc(n,sO),n=n.next;if((n=e.types)!==null){for(r=bR;r!==null;)pc(r,n),r=r.next;if(Tk!==0){(r=sO)===null&&(r=sO=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}eA!==null&&eA(e,t)};var tA=ae(null),nA={recordUnsafeLifecycleWarnings:function(){},flushPendingUnsafeLifecycleWarnings:function(){},recordLegacyContextWarning:function(){},flushLegacyContextWarning:function(){},discardPendingWarnings:function(){}},rA=[],iA=[],aA=[],oA=[],sA=[],cA=[],lA=new Set;nA.recordUnsafeLifecycleWarnings=function(e,t){lA.has(e.type)||(typeof t.componentWillMount==`function`&&!0!==t.componentWillMount.__suppressDeprecationWarning&&rA.push(e),e.mode&rD&&typeof t.UNSAFE_componentWillMount==`function`&&iA.push(e),typeof t.componentWillReceiveProps==`function`&&!0!==t.componentWillReceiveProps.__suppressDeprecationWarning&&aA.push(e),e.mode&rD&&typeof t.UNSAFE_componentWillReceiveProps==`function`&&oA.push(e),typeof t.componentWillUpdate==`function`&&!0!==t.componentWillUpdate.__suppressDeprecationWarning&&sA.push(e),e.mode&rD&&typeof t.UNSAFE_componentWillUpdate==`function`&&cA.push(e))},nA.flushPendingUnsafeLifecycleWarnings=function(){var e=new Set;0<rA.length&&(rA.forEach(function(t){e.add(I(t)||`Component`),lA.add(t.type)}),rA=[]);var t=new Set;0<iA.length&&(iA.forEach(function(e){t.add(I(e)||`Component`),lA.add(e.type)}),iA=[]);var n=new Set;0<aA.length&&(aA.forEach(function(e){n.add(I(e)||`Component`),lA.add(e.type)}),aA=[]);var r=new Set;0<oA.length&&(oA.forEach(function(e){r.add(I(e)||`Component`),lA.add(e.type)}),oA=[]);var i=new Set;0<sA.length&&(sA.forEach(function(e){i.add(I(e)||`Component`),lA.add(e.type)}),sA=[]);var a=new Set;if(0<cA.length&&(cA.forEach(function(e){a.add(I(e)||`Component`),lA.add(e.type)}),cA=[]),0<t.size){var o=m(t);console.error(`Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.

Please update the following components: %s`,o)}0<r.size&&(o=m(r),console.error(`Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state

Please update the following components: %s`,o)),0<a.size&&(o=m(a),console.error(`Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.

Please update the following components: %s`,o)),0<e.size&&(o=m(e),console.warn(`componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move code with side effects to componentDidMount, and set initial state in the constructor.
* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,o)),0<n.size&&(o=m(n),console.warn(`componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state
* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,o)),0<i.size&&(o=m(i),console.warn(`componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.

* Move data fetching code or side effects to componentDidUpdate.
* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run \`npx react-codemod rename-unsafe-lifecycles\` in your project source folder.

Please update the following components: %s`,o))};var uA=new Map,dA=new Set;nA.recordLegacyContextWarning=function(e,t){for(var n=null,r=e;r!==null;)r.mode&rD&&(n=r),r=r.return;n===null?console.error(`Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.`):!dA.has(e.type)&&(r=uA.get(n),e.type.contextTypes!=null||e.type.childContextTypes!=null||t!==null&&typeof t.getChildContext==`function`)&&(r===void 0&&(r=[],uA.set(n,r)),r.push(e))},nA.flushLegacyContextWarning=function(){uA.forEach(function(e){if(e.length!==0){var t=e[0],n=new Set;e.forEach(function(e){n.add(I(e)||`Component`),dA.add(e.type)});var r=m(n);z(t,function(){console.error(`Legacy context API has been detected within a strict-mode tree.

The old API will be supported in all 16.x releases, but applications using it should migrate to the new version.

Please update the following components: %s

Learn more about this warning here: https://react.dev/link/legacy-context`,r)})}})},nA.discardPendingWarnings=function(){rA=[],iA=[],aA=[],oA=[],sA=[],cA=[],uA=new Map};var fA=``,pA={react_stack_bottom_frame:function(e,t,n){var r=n7;n7=!0;try{return e(t,n)}finally{n7=r}}},mA=pA.react_stack_bottom_frame.bind(pA),hA={react_stack_bottom_frame:function(e){var t=n7;n7=!0;try{return e.render()}finally{n7=t}}},gA=hA.react_stack_bottom_frame.bind(hA),_A={react_stack_bottom_frame:function(e,t){try{t.componentDidMount()}catch(t){iy(e,e.return,t)}}},vA=_A.react_stack_bottom_frame.bind(_A),yA={react_stack_bottom_frame:function(e,t,n,r,i){try{t.componentDidUpdate(n,r,i)}catch(t){iy(e,e.return,t)}}},bA=yA.react_stack_bottom_frame.bind(yA),xA={react_stack_bottom_frame:function(e,t){var n=t.stack;e.componentDidCatch(t.value,{componentStack:n===null?``:n})}},SA=xA.react_stack_bottom_frame.bind(xA),CA={react_stack_bottom_frame:function(e,t,n){try{n.componentWillUnmount()}catch(n){iy(e,t,n)}}},wA=CA.react_stack_bottom_frame.bind(CA),TA={react_stack_bottom_frame:function(e){var t=e.create;return e=e.inst,t=t(),e.destroy=t}},EA=TA.react_stack_bottom_frame.bind(TA),ej={react_stack_bottom_frame:function(e,t,n){try{n()}catch(n){iy(e,t,n)}}},tj=ej.react_stack_bottom_frame.bind(ej),nj={react_stack_bottom_frame:function(e){return(0,e._init)(e._payload)}},rj=nj.react_stack_bottom_frame.bind(nj),ij=Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."),aj=Error(`Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React.`),oj=Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."),sj={then:function(){console.error(`Internal React error: A listener was unexpectedly attached to a "noop" thenable. This is a bug in React. Please file an issue.`)}},cj=null,lj=null,uj=!1,dj=null,fj=!1,pj=null,mj=0,Y=null,hj,gj=hj=!1,_j={},vj={},yj={};f=function(e,t,n){if(typeof n==`object`&&n&&n._store&&(!n._store.validated&&n.key==null||n._store.validated===2)){if(typeof n._store!=`object`)throw Error(`React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.`);n._store.validated=1;var r=I(e),i=r||`null`;if(!_j[i]){_j[i]=!0,n=n._owner,e=e._debugOwner;var a=``;e&&typeof e.tag==`number`&&(i=I(e))&&(a=`

Check the render method of \``+i+"`."),a||r&&(a=`

Check the top-level render call using <`+r+`>.`);var o=``;n!=null&&e!==n&&(r=null,typeof n.tag==`number`?r=I(n):typeof n.name==`string`&&(r=n.name),r&&(o=` It was passed a child from `+r+`.`)),z(t,function(){console.error(`Each child in a list should have a unique "key" prop.%s%s See https://react.dev/link/warning-keys for more information.`,a,o)})}}};var bj=ru(!0),xj=ru(!1),Sj=0,Cj=1,wj=2,Tj=3,Ej=!1,eM=!1,tM=null,nM=!1,rM=ae(null),iM=ae(0),aM=ae(null),oM=null,sM=1,cM=2,lM=ae(0),uM=0,dM=1,fM=2,pM=4,mM=8,hM,gM=new Set,_M=new Set,vM=new Set,yM=new Set,bM=0,X=null,xM=null,SM=null,CM=!1,wM=!1,TM=!1,EM=0,eN=0,tN=null,nN=0,rN=25,Z=null,iN=null,aN=-1,oN=!1,sN={readContext:sc,use:gd,useCallback:rd,useContext:rd,useEffect:rd,useImperativeHandle:rd,useLayoutEffect:rd,useInsertionEffect:rd,useMemo:rd,useReducer:rd,useRef:rd,useState:rd,useDebugValue:rd,useDeferredValue:rd,useTransition:rd,useSyncExternalStore:rd,useId:rd,useHostTransitionStatus:rd,useFormState:rd,useActionState:rd,useOptimistic:rd,useMemoCache:rd,useCacheRefresh:rd,useEffectEvent:rd},cN=null,lN=null,uN=null,dN=null,fN=null,pN=null,mN=null;cN={readContext:function(e){return sc(e)},use:gd,useCallback:function(e,t){return Z=`useCallback`,ed(),td(t),sp(e,t)},useContext:function(e){return Z=`useContext`,ed(),sc(e)},useEffect:function(e,t){return Z=`useEffect`,ed(),td(t),Ef(e,t)},useImperativeHandle:function(e,t,n){return Z=`useImperativeHandle`,ed(),td(n),ap(e,t,n)},useInsertionEffect:function(e,t){Z=`useInsertionEffect`,ed(),td(t),wf(4,fM,e,t)},useLayoutEffect:function(e,t){return Z=`useLayoutEffect`,ed(),td(t),rp(e,t)},useMemo:function(e,t){Z=`useMemo`,ed(),td(t);var n=H.H;H.H=fN;try{return lp(e,t)}finally{H.H=n}},useReducer:function(e,t,n){Z=`useReducer`,ed();var r=H.H;H.H=fN;try{return yd(e,t,n)}finally{H.H=r}},useRef:function(e){return Z=`useRef`,ed(),Cf(e)},useState:function(e){Z=`useState`,ed();var t=H.H;H.H=fN;try{return af(e)}finally{H.H=t}},useDebugValue:function(){Z=`useDebugValue`,ed()},useDeferredValue:function(e,t){return Z=`useDeferredValue`,ed(),dp(e,t)},useTransition:function(){return Z=`useTransition`,ed(),xp()},useSyncExternalStore:function(e,t,n){return Z=`useSyncExternalStore`,ed(),Cd(e,t,n)},useId:function(){return Z=`useId`,ed(),Tp()},useFormState:function(e,t){return Z=`useFormState`,ed(),nd(),_f(e,t)},useActionState:function(e,t){return Z=`useActionState`,ed(),_f(e,t)},useOptimistic:function(e){return Z=`useOptimistic`,ed(),of(e)},useHostTransitionStatus:wp,useMemoCache:_d,useCacheRefresh:function(){return Z=`useCacheRefresh`,ed(),Ep()},useEffectEvent:function(e){return Z=`useEffectEvent`,ed(),tp(e)}},lN={readContext:function(e){return sc(e)},use:gd,useCallback:function(e,t){return Z=`useCallback`,B(),sp(e,t)},useContext:function(e){return Z=`useContext`,B(),sc(e)},useEffect:function(e,t){return Z=`useEffect`,B(),Ef(e,t)},useImperativeHandle:function(e,t,n){return Z=`useImperativeHandle`,B(),ap(e,t,n)},useInsertionEffect:function(e,t){Z=`useInsertionEffect`,B(),wf(4,fM,e,t)},useLayoutEffect:function(e,t){return Z=`useLayoutEffect`,B(),rp(e,t)},useMemo:function(e,t){Z=`useMemo`,B();var n=H.H;H.H=fN;try{return lp(e,t)}finally{H.H=n}},useReducer:function(e,t,n){Z=`useReducer`,B();var r=H.H;H.H=fN;try{return yd(e,t,n)}finally{H.H=r}},useRef:function(e){return Z=`useRef`,B(),Cf(e)},useState:function(e){Z=`useState`,B();var t=H.H;H.H=fN;try{return af(e)}finally{H.H=t}},useDebugValue:function(){Z=`useDebugValue`,B()},useDeferredValue:function(e,t){return Z=`useDeferredValue`,B(),dp(e,t)},useTransition:function(){return Z=`useTransition`,B(),xp()},useSyncExternalStore:function(e,t,n){return Z=`useSyncExternalStore`,B(),Cd(e,t,n)},useId:function(){return Z=`useId`,B(),Tp()},useActionState:function(e,t){return Z=`useActionState`,B(),_f(e,t)},useFormState:function(e,t){return Z=`useFormState`,B(),nd(),_f(e,t)},useOptimistic:function(e){return Z=`useOptimistic`,B(),of(e)},useHostTransitionStatus:wp,useMemoCache:_d,useCacheRefresh:function(){return Z=`useCacheRefresh`,B(),Ep()},useEffectEvent:function(e){return Z=`useEffectEvent`,B(),tp(e)}},uN={readContext:function(e){return sc(e)},use:gd,useCallback:function(e,t){return Z=`useCallback`,B(),cp(e,t)},useContext:function(e){return Z=`useContext`,B(),sc(e)},useEffect:function(e,t){Z=`useEffect`,B(),Tf(2048,mM,e,t)},useImperativeHandle:function(e,t,n){return Z=`useImperativeHandle`,B(),op(e,t,n)},useInsertionEffect:function(e,t){return Z=`useInsertionEffect`,B(),Tf(4,fM,e,t)},useLayoutEffect:function(e,t){return Z=`useLayoutEffect`,B(),Tf(4,pM,e,t)},useMemo:function(e,t){Z=`useMemo`,B();var n=H.H;H.H=pN;try{return up(e,t)}finally{H.H=n}},useReducer:function(e,t,n){Z=`useReducer`,B();var r=H.H;H.H=pN;try{return bd(e,t,n)}finally{H.H=r}},useRef:function(){return Z=`useRef`,B(),pd().memoizedState},useState:function(){Z=`useState`,B();var e=H.H;H.H=pN;try{return bd(vd)}finally{H.H=e}},useDebugValue:function(){Z=`useDebugValue`,B()},useDeferredValue:function(e,t){return Z=`useDeferredValue`,B(),fp(e,t)},useTransition:function(){return Z=`useTransition`,B(),Sp()},useSyncExternalStore:function(e,t,n){return Z=`useSyncExternalStore`,B(),wd(e,t,n)},useId:function(){return Z=`useId`,B(),pd().memoizedState},useFormState:function(e){return Z=`useFormState`,B(),nd(),vf(e)},useActionState:function(e){return Z=`useActionState`,B(),vf(e)},useOptimistic:function(e,t){return Z=`useOptimistic`,B(),sf(e,t)},useHostTransitionStatus:wp,useMemoCache:_d,useCacheRefresh:function(){return Z=`useCacheRefresh`,B(),pd().memoizedState},useEffectEvent:function(e){return Z=`useEffectEvent`,B(),np(e)}},dN={readContext:function(e){return sc(e)},use:gd,useCallback:function(e,t){return Z=`useCallback`,B(),cp(e,t)},useContext:function(e){return Z=`useContext`,B(),sc(e)},useEffect:function(e,t){Z=`useEffect`,B(),Tf(2048,mM,e,t)},useImperativeHandle:function(e,t,n){return Z=`useImperativeHandle`,B(),op(e,t,n)},useInsertionEffect:function(e,t){return Z=`useInsertionEffect`,B(),Tf(4,fM,e,t)},useLayoutEffect:function(e,t){return Z=`useLayoutEffect`,B(),Tf(4,pM,e,t)},useMemo:function(e,t){Z=`useMemo`,B();var n=H.H;H.H=mN;try{return up(e,t)}finally{H.H=n}},useReducer:function(e,t,n){Z=`useReducer`,B();var r=H.H;H.H=mN;try{return Sd(e,t,n)}finally{H.H=r}},useRef:function(){return Z=`useRef`,B(),pd().memoizedState},useState:function(){Z=`useState`,B();var e=H.H;H.H=mN;try{return Sd(vd)}finally{H.H=e}},useDebugValue:function(){Z=`useDebugValue`,B()},useDeferredValue:function(e,t){return Z=`useDeferredValue`,B(),pp(e,t)},useTransition:function(){return Z=`useTransition`,B(),Cp()},useSyncExternalStore:function(e,t,n){return Z=`useSyncExternalStore`,B(),wd(e,t,n)},useId:function(){return Z=`useId`,B(),pd().memoizedState},useFormState:function(e){return Z=`useFormState`,B(),nd(),xf(e)},useActionState:function(e){return Z=`useActionState`,B(),xf(e)},useOptimistic:function(e,t){return Z=`useOptimistic`,B(),lf(e,t)},useHostTransitionStatus:wp,useMemoCache:_d,useCacheRefresh:function(){return Z=`useCacheRefresh`,B(),pd().memoizedState},useEffectEvent:function(e){return Z=`useEffectEvent`,B(),np(e)}},fN={readContext:function(e){return l(),sc(e)},use:function(e){return c(),gd(e)},useCallback:function(e,t){return Z=`useCallback`,c(),ed(),sp(e,t)},useContext:function(e){return Z=`useContext`,c(),ed(),sc(e)},useEffect:function(e,t){return Z=`useEffect`,c(),ed(),Ef(e,t)},useImperativeHandle:function(e,t,n){return Z=`useImperativeHandle`,c(),ed(),ap(e,t,n)},useInsertionEffect:function(e,t){Z=`useInsertionEffect`,c(),ed(),wf(4,fM,e,t)},useLayoutEffect:function(e,t){return Z=`useLayoutEffect`,c(),ed(),rp(e,t)},useMemo:function(e,t){Z=`useMemo`,c(),ed();var n=H.H;H.H=fN;try{return lp(e,t)}finally{H.H=n}},useReducer:function(e,t,n){Z=`useReducer`,c(),ed();var r=H.H;H.H=fN;try{return yd(e,t,n)}finally{H.H=r}},useRef:function(e){return Z=`useRef`,c(),ed(),Cf(e)},useState:function(e){Z=`useState`,c(),ed();var t=H.H;H.H=fN;try{return af(e)}finally{H.H=t}},useDebugValue:function(){Z=`useDebugValue`,c(),ed()},useDeferredValue:function(e,t){return Z=`useDeferredValue`,c(),ed(),dp(e,t)},useTransition:function(){return Z=`useTransition`,c(),ed(),xp()},useSyncExternalStore:function(e,t,n){return Z=`useSyncExternalStore`,c(),ed(),Cd(e,t,n)},useId:function(){return Z=`useId`,c(),ed(),Tp()},useFormState:function(e,t){return Z=`useFormState`,c(),ed(),_f(e,t)},useActionState:function(e,t){return Z=`useActionState`,c(),ed(),_f(e,t)},useOptimistic:function(e){return Z=`useOptimistic`,c(),ed(),of(e)},useMemoCache:function(e){return c(),_d(e)},useHostTransitionStatus:wp,useCacheRefresh:function(){return Z=`useCacheRefresh`,ed(),Ep()},useEffectEvent:function(e){return Z=`useEffectEvent`,c(),ed(),tp(e)}},pN={readContext:function(e){return l(),sc(e)},use:function(e){return c(),gd(e)},useCallback:function(e,t){return Z=`useCallback`,c(),B(),cp(e,t)},useContext:function(e){return Z=`useContext`,c(),B(),sc(e)},useEffect:function(e,t){Z=`useEffect`,c(),B(),Tf(2048,mM,e,t)},useImperativeHandle:function(e,t,n){return Z=`useImperativeHandle`,c(),B(),op(e,t,n)},useInsertionEffect:function(e,t){return Z=`useInsertionEffect`,c(),B(),Tf(4,fM,e,t)},useLayoutEffect:function(e,t){return Z=`useLayoutEffect`,c(),B(),Tf(4,pM,e,t)},useMemo:function(e,t){Z=`useMemo`,c(),B();var n=H.H;H.H=pN;try{return up(e,t)}finally{H.H=n}},useReducer:function(e,t,n){Z=`useReducer`,c(),B();var r=H.H;H.H=pN;try{return bd(e,t,n)}finally{H.H=r}},useRef:function(){return Z=`useRef`,c(),B(),pd().memoizedState},useState:function(){Z=`useState`,c(),B();var e=H.H;H.H=pN;try{return bd(vd)}finally{H.H=e}},useDebugValue:function(){Z=`useDebugValue`,c(),B()},useDeferredValue:function(e,t){return Z=`useDeferredValue`,c(),B(),fp(e,t)},useTransition:function(){return Z=`useTransition`,c(),B(),Sp()},useSyncExternalStore:function(e,t,n){return Z=`useSyncExternalStore`,c(),B(),wd(e,t,n)},useId:function(){return Z=`useId`,c(),B(),pd().memoizedState},useFormState:function(e){return Z=`useFormState`,c(),B(),vf(e)},useActionState:function(e){return Z=`useActionState`,c(),B(),vf(e)},useOptimistic:function(e,t){return Z=`useOptimistic`,c(),B(),sf(e,t)},useMemoCache:function(e){return c(),_d(e)},useHostTransitionStatus:wp,useCacheRefresh:function(){return Z=`useCacheRefresh`,B(),pd().memoizedState},useEffectEvent:function(e){return Z=`useEffectEvent`,c(),B(),np(e)}},mN={readContext:function(e){return l(),sc(e)},use:function(e){return c(),gd(e)},useCallback:function(e,t){return Z=`useCallback`,c(),B(),cp(e,t)},useContext:function(e){return Z=`useContext`,c(),B(),sc(e)},useEffect:function(e,t){Z=`useEffect`,c(),B(),Tf(2048,mM,e,t)},useImperativeHandle:function(e,t,n){return Z=`useImperativeHandle`,c(),B(),op(e,t,n)},useInsertionEffect:function(e,t){return Z=`useInsertionEffect`,c(),B(),Tf(4,fM,e,t)},useLayoutEffect:function(e,t){return Z=`useLayoutEffect`,c(),B(),Tf(4,pM,e,t)},useMemo:function(e,t){Z=`useMemo`,c(),B();var n=H.H;H.H=pN;try{return up(e,t)}finally{H.H=n}},useReducer:function(e,t,n){Z=`useReducer`,c(),B();var r=H.H;H.H=pN;try{return Sd(e,t,n)}finally{H.H=r}},useRef:function(){return Z=`useRef`,c(),B(),pd().memoizedState},useState:function(){Z=`useState`,c(),B();var e=H.H;H.H=pN;try{return Sd(vd)}finally{H.H=e}},useDebugValue:function(){Z=`useDebugValue`,c(),B()},useDeferredValue:function(e,t){return Z=`useDeferredValue`,c(),B(),pp(e,t)},useTransition:function(){return Z=`useTransition`,c(),B(),Cp()},useSyncExternalStore:function(e,t,n){return Z=`useSyncExternalStore`,c(),B(),wd(e,t,n)},useId:function(){return Z=`useId`,c(),B(),pd().memoizedState},useFormState:function(e){return Z=`useFormState`,c(),B(),xf(e)},useActionState:function(e){return Z=`useActionState`,c(),B(),xf(e)},useOptimistic:function(e,t){return Z=`useOptimistic`,c(),B(),lf(e,t)},useMemoCache:function(e){return c(),_d(e)},useHostTransitionStatus:wp,useCacheRefresh:function(){return Z=`useCacheRefresh`,B(),pd().memoizedState},useEffectEvent:function(e){return Z=`useEffectEvent`,c(),B(),np(e)}};var hN={},gN=new Set,_N=new Set,vN=new Set,yN=new Set,bN=new Set,xN=new Set,SN=new Set,CN=new Set,wN=new Set,TN=new Set;Object.freeze(hN);var EN={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=g0(e),i=su(r);i.payload=t,n!=null&&(cm(n),i.callback=n),(t=cu(e,i,r))!==null&&(mc(r,`this.setState()`,e),y0(t,e,r),lu(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=g0(e),i=su(r);i.tag=Cj,i.payload=t,n!=null&&(cm(n),i.callback=n),(t=cu(e,i,r))!==null&&(mc(r,`this.replaceState()`,e),y0(t,e,r),lu(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=g0(e),r=su(n);r.tag=wj,t!=null&&(cm(t),r.callback=t),(t=cu(e,r,n))!==null&&(mc(n,`this.forceUpdate()`,e),y0(t,e,n),lu(t,e,n))}},eP=null,tP=null,nP=Error(`This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue.`),rP=!1,iP={},aP={},oP={},sP={},cP=!1,lP={},uP={},dP={},fP={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},pP=!1,mP=null;mP=new Set;var hP=!1,gP=null,_P=null,vP=0,yP=new Map,bP={},xP=0,SP=1,CP=2,wP=!1,TP=!1,EP=!1,eF=!1,tF=typeof WeakSet==`function`?WeakSet:Set,nF=null,rF=null,iF=null,aF=!1,oF=!1,sF=!1,cF=!1,lF=null,uF=!1,dF=null,fF=!1,pF=8192,mF={getCacheForType:function(e){var t=sc(oO),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return sc(oO).controller.signal},getOwner:function(){return t7}};if(typeof Symbol==`function`&&Symbol.for){var hF=Symbol.for;hF(`selector.component`),hF(`selector.has_pseudo_class`),hF(`selector.role`),hF(`selector.test_id`),hF(`selector.text`)}var gF=[],_F=typeof WeakMap==`function`?WeakMap:Map,vF=0,yF=2,bF=4,xF=0,SF=1,CF=2,wF=3,TF=4,EF=6,eI=5,tI=vF,nI=null,Q=null,$=0,rI=0,iI=1,aI=2,oI=3,sI=4,cI=5,lI=6,uI=7,dI=8,fI=9,pI=rI,mI=null,hI=!1,gI=!1,_I=!1,vI=0,yI=xF,bI=0,xI=0,SI=0,CI=0,wI=0,TI=null,EI=null,eL=!1,tL=0,nL=0,rL=300,iL=1/0,aL=500,oL=null,sL=null,cL=null,lL=0,uL=1,dL=2,fL=3,pL=0,mL=1,hL=2,gL=3,_L=4,vL=5,yL=0,bL=null,xL=null,SL=0,CL=0,wL=-0,TL=null,EL=null,eR=null,tR=null,nR=null,rR=null,iR=lL,aR=null,oR=50,sR=0,cR=null,lR=!1,uR=!1,dR=50,fR=0,pR=null,mR=!1,hR=!1,gR=null,_R=!1,vR=new Set,yR={},bR=null,xR=null,SR=!1,CR=!1,wR=!1,TR=!1,ER=0,ez={};(function(){for(var e=0;e<CT.length;e++){var t=CT[e],n=t.toLowerCase();t=t[0].toUpperCase()+t.slice(1),ya(n,`on`+t)}ya(hT,`onAnimationEnd`),ya(gT,`onAnimationIteration`),ya(_T,`onAnimationStart`),ya(`dblclick`,`onDoubleClick`),ya(`focusin`,`onFocus`),ya(`focusout`,`onBlur`),ya(vT,`onTransitionRun`),ya(yT,`onTransitionStart`),ya(bT,`onTransitionCancel`),ya(xT,`onTransitionEnd`)})(),an(`onMouseEnter`,[`mouseout`,`mouseover`]),an(`onMouseLeave`,[`mouseout`,`mouseover`]),an(`onPointerEnter`,[`pointerout`,`pointerover`]),an(`onPointerLeave`,[`pointerout`,`pointerover`]),rn(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),rn(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),rn(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),rn(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),rn(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),rn(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var tz=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),nz=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(tz)),rz=`_reactListening`+Math.random().toString(36).slice(2),iz=!1,az=!1,oz=!1,sz=!1,cz=!1,lz=!1,uz=!1,dz={},fz=/\r\n?/g,pz=/\u0000|\uFFFD/g,mz=`http://www.w3.org/1999/xlink`,hz=`http://www.w3.org/XML/1998/namespace`,gz={},_z=`javascript:throw new Error('React form unexpectedly submitted.')`,vz=`suppressHydrationWarning`,yz=`&`,bz=`/&`,xz=`$`,Sz=`/$`,Cz=`$?`,wz=`$~`,Tz=`$!`,Ez=`html`,eB=`body`,tB=`head`,nB=`F!`,rB=`F`,iB=`loading`,aB=`style`,oB=0,sB=1,cB=2,lB=null,uB=null,dB=!1,fB={dialog:!0,webview:!0},pB=null,mB=void 0,hB=typeof setTimeout==`function`?setTimeout:void 0,gB=typeof clearTimeout==`function`?clearTimeout:void 0,_B=-1,vB=typeof Promise==`function`?Promise:void 0,yB=typeof requestAnimationFrame==`function`?requestAnimationFrame:hB,bB=typeof queueMicrotask==`function`?queueMicrotask:vB===void 0?hB:function(e){return vB.resolve(null).then(e).catch(_4)},xB=500;v3.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:V({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},v3.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},v3.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},b3.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(T3(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=C3(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),E(this._fragmentFiber,x3,e,s,r)}this._eventListeners=a}},b3.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=T3(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=C3(i.optionsOrUseCapture),E(this._fragmentFiber,S3,e,n,i),r.splice(t,1),a!==null&&a()}},b3.prototype.dispatchEvent=function(e){var t=O(this._fragmentFiber);if(t===null)return!0;t=ne(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,C3(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,C3(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},b3.prototype.focus=function(e){D(this._fragmentFiber.child,!0,E3,e,void 0,void 0)},b3.prototype.focusLast=function(e){var t=[];D(this._fragmentFiber.child,!0,e6,t,void 0,void 0);for(var n=t.length-1;0<=n&&!E3(t[n],e);n--);},b3.prototype.blur=function(){var e=O(this._fragmentFiber);e!==null&&(e=ne(e),(e=l4(e).activeElement)!==null&&E(this._fragmentFiber,t6,e))},b3.prototype.observeUsing=function(e){var t=!1,n=!1;E(this._fragmentFiber,function(e){if(e.tag===6)t=!0;else return n=!0;return!1}),t&&!n&&console.error(`observeUsing() was called on a FragmentInstance with only text children. Observers do not work on text nodes.`),this._observers===null&&(this._observers=new Set),this._observers.add(e),E(this._fragmentFiber,n6,e)},b3.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),E(this._fragmentFiber,r6,e);for(var n=t=0;n<SB.length;n++){var r=SB[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):SB[t++]=r}SB.length=t}else console.error(`You are calling unobserveUsing() with an observer that is not being observed with this fragment instance. First attach the observer with observeUsing()`)};var SB=[],CB=!1;b3.prototype.getClientRects=function(){var e=[];return E(this._fragmentFiber,a6,e),e},b3.prototype.getRootNode=function(e){var t=O(this._fragmentFiber);return t===null?this:ne(t).getRootNode(e)},b3.prototype.compareDocumentPosition=function(e){var t=O(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];E(this._fragmentFiber,e6,n);var r=ne(t);if(n.length===0){if(t=r,k(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var i=r=t.compareDocumentPosition(e);return t===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=te(n)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=ne(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ne(n[0]),i=ne(n[n.length-1]);var a=k(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||o6(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},b3.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(`FragmentInstance.scrollIntoView() does not support scrollIntoViewOptions. Use the alignToTop boolean instead.`);var t=[];E(this._fragmentFiber,e6,t);var n=!1!==e;if(t.length===0){var r=te(this._fragmentFiber);if((r=n?r[1]||r[0]||O(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=ne(r),s6(e,n);return}if((r=ne(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)===null?console.warn(`You are attempting to scroll a FragmentInstance that is only mounted inside a detached DocumentFragment. No scroll was performed.`):n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=ne(i),s6(i,n)):ne(i).scrollIntoView(e),r+=n?-1:1}};var wB=null,TB=0,EB=1,eV=2,tV=3,nV=4,rV=new Map,iV=new Set,aV=s5.d;s5.d={f:function(){var e=aV.f(),t=w0();return e||t},r:function(e){var t=Tt(e);t!==null&&t.tag===5&&t.type===`form`?bp(t):aV.r(e)},D:function(e){aV.D(e),ob(`dns-prefetch`,e,null)},C:function(e,t){aV.C(e,t),ob(`preconnect`,e,t)},L:function(e,t,n){aV.L(e,t,n);var r=oV;if(r&&e&&t){var i=`link[rel="preload"][as="`+vn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+vn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+vn(n.imageSizes)+`"]`)):i+=`[href="`+vn(e)+`"]`;var a=i;switch(t){case`style`:a=lb(e);break;case`script`:a=pb(e)}if(!(rV.has(a)||(e=V({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),rV.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(ub(a))||t===`script`&&r.querySelector(mb(a))))){var o=r.createElement(`link`);S2(o,`link`,e),t===`style`&&(o[p9]=!0,o.onload=o.onerror=function(){nn(o)}),tn(o),r.head.appendChild(o)}}},m:function(e,t){aV.m(e,t);var n=oV;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+vn(r)+`"][href="`+vn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=pb(e)}if(!rV.has(a)&&(e=V({rel:`modulepreload`,href:e},t),rV.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(mb(a)))return}r=n.createElement(`link`),S2(r,`link`,e),tn(r),n.head.appendChild(r)}}},X:function(e,t){aV.X(e,t);var n=oV;if(n&&e){var r=en(n).hoistableScripts,i=pb(e),a=r.get(i);a||((a=n.querySelector(mb(i)))||(e=V({src:e,async:!0},t),(t=rV.get(i))&&vb(e,t),a=n.createElement(`script`),tn(a),S2(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){aV.S(e,t,n);var r=oV;if(r&&e){var i=en(r).hoistableStyles,a=lb(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:TB,preload:null};if(o=r.querySelector(ub(a)))s.loading=EB|nV;else{e=V({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=rV.get(a))&&_b(e,n);var c=o=r.createElement(`link`);tn(c),S2(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=EB}),c.addEventListener(`error`,function(){s.loading|=eV}),s.loading|=nV,gb(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){aV.M(e,t);var n=oV;if(n&&e){var r=en(n).hoistableScripts,i=pb(e),a=r.get(i);a||((a=n.querySelector(mb(i)))||(e=V({src:e,async:!0,type:`module`},t),(t=rV.get(i))&&vb(e,t),a=n.createElement(`script`),tn(a),S2(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var oV=typeof document>`u`?null:document,sV=null,cV=6e4,lV=800,uV=500,dV=0,fV=null,pV=null,mV=c5,hV={$$typeof:bx,Provider:null,Consumer:null,_currentValue:mV,_currentValue2:mV,_threadCount:0},gV=`%c%s%c`,_V=`background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px`,vV=``,yV=` `,bV=Function.prototype.bind,xV=!1,SV=null,CV=null,wV=null,TV=null,EV=null,eH=null,tH=null,nH=null,rH=null,iH=null;SV=function(e,r,i,a){(r=t(e,r))!==null&&(i=n(r.memoizedState,i,0,a),r.memoizedState=i,r.baseState=i,e.memoizedProps=V({},e.memoizedProps),(i=_o(e,2))!==null&&y0(i,e,2))},CV=function(e,n,r){(n=t(e,n))!==null&&(r=a(n.memoizedState,r,0),n.memoizedState=r,n.baseState=r,e.memoizedProps=V({},e.memoizedProps),(r=_o(e,2))!==null&&y0(r,e,2))},wV=function(e,n,i,a){(n=t(e,n))!==null&&(i=r(n.memoizedState,i,a),n.memoizedState=i,n.baseState=i,e.memoizedProps=V({},e.memoizedProps),(i=_o(e,2))!==null&&y0(i,e,2))},TV=function(e,t,r){e.pendingProps=n(e.memoizedProps,t,0,r),e.alternate&&(e.alternate.pendingProps=e.pendingProps),(t=_o(e,2))!==null&&y0(t,e,2)},EV=function(e,t){e.pendingProps=a(e.memoizedProps,t,0),e.alternate&&(e.alternate.pendingProps=e.pendingProps),(t=_o(e,2))!==null&&y0(t,e,2)},eH=function(e,t,n){e.pendingProps=r(e.memoizedProps,t,n),e.alternate&&(e.alternate.pendingProps=e.pendingProps),(t=_o(e,2))!==null&&y0(t,e,2)},tH=function(e){var t=_o(e,2);t!==null&&y0(t,e,2)},nH=function(e){var t=ut(),n=_o(e,t);n!==null&&y0(n,e,t)},rH=function(e){s=e},iH=function(e){o=e};var aH=!0,oH=null,sH=!1,cH=null,lH=null,uH=null,dH=new Map,fH=new Map,pH=[],mH=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `),hH=null;if(ox.prototype.render=ax.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(`Cannot update an unmounted root.`);var n=arguments;typeof n[1]==`function`?console.error(`does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().`):b(n[1])?console.error(`You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.`):n[1]!==void 0&&console.error(`You passed a second argument to root.render(...) but it only accepts one argument.`),n=e;var r=t.current;l8(r,g0(r),n,t,null,null)},ox.prototype.unmount=ax.prototype.unmount=function(){var e=arguments;if(typeof e[0]==`function`&&console.error(`does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().`),(e=this._internalRoot)!==null){this._internalRoot=null;var t=e.containerInfo;(tI&(yF|bF))!==vF&&console.error(`Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition.`),l8(e.current,2,null,e,null,null),w0(),t[s9]=null}},ox.prototype.unstable_scheduleHydration=function(e){if(e){var t=xt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<pH.length&&t!==0&&t<pH[n].priority;n++);pH.splice(n,0,e),n===0&&w8(e)}},(function(){var e=lx.version;if(e!==`19.3.1`)throw Error(`Incompatible React versions: The "react" and "react-dom" packages must have the exact same version. Instead got:
  - react:      `+(e+`
  - react-dom:  19.3.1
Learn more: https://react.dev/warnings/version-mismatch`))})(),typeof Map==`function`&&Map.prototype!=null&&typeof Map.prototype.forEach==`function`&&typeof Set==`function`&&Set.prototype!=null&&typeof Set.prototype.clear==`function`&&typeof Set.prototype.forEach==`function`||console.error(`React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills`),s5.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(`Unable to find node on an unmounted component.`):(e=Object.keys(e).join(`,`),Error(`Argument appears to not be a ReactComponent. Keys: `+e));return e=w(t),e=e===null?null:T(e),e=e===null?null:e.stateNode},!(function(){var e={bundleType:1,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:H,reconcilerVersion:`19.3.1`};return e.overrideHookState=SV,e.overrideHookStateDeletePath=CV,e.overrideHookStateRenamePath=wV,e.overrideProps=TV,e.overridePropsDeletePath=EV,e.overridePropsRenamePath=eH,e.scheduleUpdate=tH,e.scheduleRetry=nH,e.setErrorHandler=rH,e.setSuspenseHandler=iH,e.scheduleRefresh=v,e.scheduleRoot=_,e.setRefreshHandler=y,e.getCurrentFiber=m8,rt(e)})()&&hC&&window.top===window.self&&(-1<navigator.userAgent.indexOf(`Chrome`)&&navigator.userAgent.indexOf(`Edge`)===-1||-1<navigator.userAgent.indexOf(`Firefox`))){var gH=window.location.protocol;/^(https?|file):$/.test(gH)&&console.info(`%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools`+(gH===`file:`?`
You might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq`:``),`font-weight:bold`)}e.createRoot=function(e,t){if(!b(e))throw Error(`Target container is not a DOM element.`);sx(e);var n=!1,r=``,i=pm,a=mm,o=hm;return t!=null&&(t.hydrate?console.warn(`hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.`):typeof t==`object`&&t&&t.$$typeof===mx&&console.error(`You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:

  let root = createRoot(domContainer);
  root.render(<App />);`),!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=s8(e,1,!1,null,null,n,r,null,i,a,o,ix),e[s9]=t.current,i2(e),new ax(t)},e.hydrateRoot=function(e,t,n){if(!b(e))throw Error(`Target container is not a DOM element.`);sx(e),t===void 0&&console.error(`Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)`);var r=!1,i=``,a=pm,o=mm,s=hm,c=null;return n!=null&&(!0===n.unstable_strictMode&&(r=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.formState!==void 0&&(c=n.formState)),t=s8(e,1,!0,t,n??null,r,i,c,a,o,s,ix),t.context=c8(null),n=t.current,r=g0(n),r=_t(r),i=su(r),i.callback=null,cu(n,i,r),mc(r,`hydrateRoot()`,null),n=r,t.current.lanes=n,ft(t,n),hy(t),e[s9]=t.current,i2(e),new ox(t)},e.version=`19.3.1`,typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop==`function`&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())})()})),_=o(((e,t)=>{t.exports=g()})),v=o(((e,t)=>{var n;(function(r){typeof e==`object`&&t!==void 0?t.exports=r():typeof n==`function`&&n.amd?n([],r):(typeof window<`u`?window:typeof global<`u`?global:typeof self<`u`?self:this).JSZip=r()})(function(){return function e(t,n,r){function i(o,s){if(!n[o]){if(!t[o]){var c=typeof l==`function`&&l;if(!s&&c)return c(o,!0);if(a)return a(o,!0);var u=Error(`Cannot find module '`+o+`'`);throw u.code=`MODULE_NOT_FOUND`,u}var d=n[o]={exports:{}};t[o][0].call(d.exports,function(e){return i(t[o][1][e]||e)},d,d.exports,e,t,n,r)}return n[o].exports}for(var a=typeof l==`function`&&l,o=0;o<r.length;o++)i(r[o]);return i}({1:[function(e,t,n){var r=e(`./utils`),i=e(`./support`),a=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`;n.encode=function(e){for(var t,n,i,o,s,c,l,u=[],d=0,f=e.length,p=f,m=r.getTypeOf(e)!==`string`;d<e.length;)p=f-d,i=m?(t=e[d++],n=d<f?e[d++]:0,d<f?e[d++]:0):(t=e.charCodeAt(d++),n=d<f?e.charCodeAt(d++):0,d<f?e.charCodeAt(d++):0),o=t>>2,s=(3&t)<<4|n>>4,c=1<p?(15&n)<<2|i>>6:64,l=2<p?63&i:64,u.push(a.charAt(o)+a.charAt(s)+a.charAt(c)+a.charAt(l));return u.join(``)},n.decode=function(e){var t,n,r,o,s,c,l=0,u=0,d=`data:`;if(e.substr(0,d.length)===d)throw Error(`Invalid base64 input, it looks like a data url.`);var f,p=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,``)).length/4;if(e.charAt(e.length-1)===a.charAt(64)&&p--,e.charAt(e.length-2)===a.charAt(64)&&p--,p%1!=0)throw Error(`Invalid base64 input, bad content length.`);for(f=i.uint8array?new Uint8Array(0|p):Array(0|p);l<e.length;)t=a.indexOf(e.charAt(l++))<<2|(o=a.indexOf(e.charAt(l++)))>>4,n=(15&o)<<4|(s=a.indexOf(e.charAt(l++)))>>2,r=(3&s)<<6|(c=a.indexOf(e.charAt(l++))),f[u++]=t,s!==64&&(f[u++]=n),c!==64&&(f[u++]=r);return f}},{"./support":30,"./utils":32}],2:[function(e,t,n){var r=e(`./external`),i=e(`./stream/DataWorker`),a=e(`./stream/Crc32Probe`),o=e(`./stream/DataLengthProbe`);function s(e,t,n,r,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=n,this.compression=r,this.compressedContent=i}s.prototype={getContentWorker:function(){var e=new i(r.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new o(`data_length`)),t=this;return e.on(`end`,function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw Error(`Bug : uncompressed data size mismatch`)}),e},getCompressedWorker:function(){return new i(r.Promise.resolve(this.compressedContent)).withStreamInfo(`compressedSize`,this.compressedSize).withStreamInfo(`uncompressedSize`,this.uncompressedSize).withStreamInfo(`crc32`,this.crc32).withStreamInfo(`compression`,this.compression)}},s.createWorkerFrom=function(e,t,n){return e.pipe(new a).pipe(new o(`uncompressedSize`)).pipe(t.compressWorker(n)).pipe(new o(`compressedSize`)).withStreamInfo(`compression`,t)},t.exports=s},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,n){var r=e(`./stream/GenericWorker`);n.STORE={magic:`\0\0`,compressWorker:function(){return new r(`STORE compression`)},uncompressWorker:function(){return new r(`STORE decompression`)}},n.DEFLATE=e(`./flate`)},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,n){var r=e(`./utils`),i=function(){for(var e,t=[],n=0;n<256;n++){e=n;for(var r=0;r<8;r++)e=1&e?0xedb88320^e>>>1:e>>>1;t[n]=e}return t}();t.exports=function(e,t){return e!==void 0&&e.length?r.getTypeOf(e)===`string`?function(e,t,n,r){var a=i,o=r+n;e^=-1;for(var s=r;s<o;s++)e=e>>>8^a[255&(e^t.charCodeAt(s))];return-1^e}(0|t,e,e.length,0):function(e,t,n,r){var a=i,o=r+n;e^=-1;for(var s=r;s<o;s++)e=e>>>8^a[255&(e^t[s])];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,n){n.base64=!1,n.binary=!1,n.dir=!1,n.createFolders=!0,n.date=null,n.compression=null,n.compressionOptions=null,n.comment=null,n.unixPermissions=null,n.dosPermissions=null},{}],6:[function(e,t,n){var r=null;r=typeof Promise<`u`?Promise:e(`lie`),t.exports={Promise:r}},{lie:37}],7:[function(e,t,n){var r=typeof Uint8Array<`u`&&typeof Uint16Array<`u`&&typeof Uint32Array<`u`,i=e(`pako`),a=e(`./utils`),o=e(`./stream/GenericWorker`),s=r?`uint8array`:`array`;function c(e,t){o.call(this,`FlateWorker/`+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}n.magic=`\b\0`,a.inherits(c,o),c.prototype.processChunk=function(e){this.meta=e.meta,this._pako===null&&this._createPako(),this._pako.push(a.transformTo(s,e.data),!1)},c.prototype.flush=function(){o.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},c.prototype.cleanUp=function(){o.prototype.cleanUp.call(this),this._pako=null},c.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var e=this;this._pako.onData=function(t){e.push({data:t,meta:e.meta})}},n.compressWorker=function(e){return new c(`Deflate`,e)},n.uncompressWorker=function(){return new c(`Inflate`,{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,n){function r(e,t){var n,r=``;for(n=0;n<t;n++)r+=String.fromCharCode(255&e),e>>>=8;return r}function i(e,t,n,i,o,u){var d,f,p=e.file,m=e.compression,h=u!==s.utf8encode,g=a.transformTo(`string`,u(p.name)),_=a.transformTo(`string`,s.utf8encode(p.name)),v=p.comment,y=a.transformTo(`string`,u(v)),b=a.transformTo(`string`,s.utf8encode(v)),x=_.length!==p.name.length,ee=b.length!==v.length,S=``,C=``,w=``,T=p.dir,E=p.date,D={crc32:0,compressedSize:0,uncompressedSize:0};t&&!n||(D.crc32=e.crc32,D.compressedSize=e.compressedSize,D.uncompressedSize=e.uncompressedSize);var O=0;t&&(O|=8),h||!x&&!ee||(O|=2048);var k=0,te=0;T&&(k|=16),o===`UNIX`?(te=798,k|=function(e,t){var n=e;return e||(n=t?16893:33204),(65535&n)<<16}(p.unixPermissions,T)):(te=20,k|=function(e){return 63&(e||0)}(p.dosPermissions)),d=E.getUTCHours(),d<<=6,d|=E.getUTCMinutes(),d<<=5,d|=E.getUTCSeconds()/2,f=E.getUTCFullYear()-1980,f<<=4,f|=E.getUTCMonth()+1,f<<=5,f|=E.getUTCDate(),x&&(C=r(1,1)+r(c(g),4)+_,S+=`up`+r(C.length,2)+C),ee&&(w=r(1,1)+r(c(y),4)+b,S+=`uc`+r(w.length,2)+w);var A=``;return A+=`
\0`,A+=r(O,2),A+=m.magic,A+=r(d,2),A+=r(f,2),A+=r(D.crc32,4),A+=r(D.compressedSize,4),A+=r(D.uncompressedSize,4),A+=r(g.length,2),A+=r(S.length,2),{fileRecord:l.LOCAL_FILE_HEADER+A+g+S,dirRecord:l.CENTRAL_FILE_HEADER+r(te,2)+A+r(y.length,2)+`\0\0\0\0`+r(k,4)+r(i,4)+g+S+y}}var a=e(`../utils`),o=e(`../stream/GenericWorker`),s=e(`../utf8`),c=e(`../crc32`),l=e(`../signature`);function u(e,t,n,r){o.call(this,`ZipFileWorker`),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=n,this.encodeFileName=r,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}a.inherits(u,o),u.prototype.push=function(e){var t=e.meta.percent||0,n=this.entriesCount,r=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,o.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:n?(t+100*(n-r-1))/n:100}}))},u.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var n=i(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:n.fileRecord,meta:{percent:0}})}else this.accumulate=!0},u.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,n=i(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(n.dirRecord),t)this.push({data:l.DATA_DESCRIPTOR+r(e.crc32,4)+r(e.compressedSize,4)+r(e.uncompressedSize,4),meta:{percent:100}});else for(this.push({data:n.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},u.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var n=this.bytesWritten-e,i=function(e,t,n,i,o){var s=a.transformTo(`string`,o(i));return l.CENTRAL_DIRECTORY_END+`\0\0\0\0`+r(e,2)+r(e,2)+r(t,4)+r(n,4)+r(s.length,2)+s}(this.dirRecords.length,n,e,this.zipComment,this.encodeFileName);this.push({data:i,meta:{percent:100}})},u.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},u.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on(`data`,function(e){t.processChunk(e)}),e.on(`end`,function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on(`error`,function(e){t.error(e)}),this},u.prototype.resume=function(){return!!o.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},u.prototype.error=function(e){var t=this._sources;if(!o.prototype.error.call(this,e))return!1;for(var n=0;n<t.length;n++)try{t[n].error(e)}catch{}return!0},u.prototype.lock=function(){o.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=u},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,n){var r=e(`../compressions`),i=e(`./ZipFileWorker`);n.generateWorker=function(e,t,n){var a=new i(t.streamFiles,n,t.platform,t.encodeFileName),o=0;try{e.forEach(function(e,n){o++;var i=function(e,t){var n=e||t,i=r[n];if(!i)throw Error(n+` is not a valid compression method !`);return i}(n.options.compression,t.compression),s=n.options.compressionOptions||t.compressionOptions||{},c=n.dir,l=n.date;n._compressWorker(i,s).withStreamInfo(`file`,{name:e,dir:c,date:l,comment:n.comment||``,unixPermissions:n.unixPermissions,dosPermissions:n.dosPermissions}).pipe(a)}),a.entriesCount=o}catch(e){a.error(e)}return a}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,n){function r(){if(!(this instanceof r))return new r;if(arguments.length)throw Error(`The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.`);this.files=Object.create(null),this.comment=null,this.root=``,this.clone=function(){var e=new r;for(var t in this)typeof this[t]!=`function`&&(e[t]=this[t]);return e}}(r.prototype=e(`./object`)).loadAsync=e(`./load`),r.support=e(`./support`),r.defaults=e(`./defaults`),r.version=`3.10.2`,r.loadAsync=function(e,t){return new r().loadAsync(e,t)},r.external=e(`./external`),t.exports=r},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,n){var r=e(`./utils`),i=e(`./external`),a=e(`./utf8`),o=e(`./zipEntries`),s=e(`./stream/Crc32Probe`),c=e(`./nodejsUtils`);function l(e){return new i.Promise(function(t,n){var r=e.decompressed.getContentWorker().pipe(new s);r.on(`error`,function(e){n(e)}).on(`end`,function(){r.streamInfo.crc32===e.decompressed.crc32?t():n(Error(`Corrupted zip : CRC32 mismatch`))}).resume()})}t.exports=function(e,t){var n=this;return t=r.extend(t||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:a.utf8decode}),c.isNode&&c.isStream(e)?i.Promise.reject(Error(`JSZip can't accept a stream when loading a zip file.`)):r.prepareContent(`the loaded zip file`,e,!0,t.optimizedBinaryString,t.base64).then(function(e){var n=new o(t);return n.load(e),n}).then(function(e){var n=[i.Promise.resolve(e)],r=e.files;if(t.checkCRC32)for(var a=0;a<r.length;a++)n.push(l(r[a]));return i.Promise.all(n)}).then(function(e){for(var i=e.shift(),a=i.files,o=0;o<a.length;o++){var s=a[o],c=s.fileNameStr,l=r.resolve(s.fileNameStr);n.file(l,s.decompressed,{binary:!0,optimizedBinaryString:!0,date:s.date,dir:s.dir,comment:s.fileCommentStr.length?s.fileCommentStr:null,unixPermissions:s.unixPermissions,dosPermissions:s.dosPermissions,createFolders:t.createFolders}),s.dir||(n.file(l).unsafeOriginalName=c)}return i.zipComment.length&&(n.comment=i.zipComment),n})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,n){var r=e(`../utils`),i=e(`../stream/GenericWorker`);function a(e,t){i.call(this,`Nodejs stream input adapter for `+e),this._upstreamEnded=!1,this._bindStream(t)}r.inherits(a,i),a.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on(`data`,function(e){t.push({data:e,meta:{percent:0}})}).on(`error`,function(e){t.isPaused?this.generatedError=e:t.error(e)}).on(`end`,function(){t.isPaused?t._upstreamEnded=!0:t.end()})},a.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=a},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,n){var r=e(`readable-stream`).Readable;function i(e,t,n){r.call(this,t),this._helper=e;var i=this;e.on(`data`,function(e,t){i.push(e)||i._helper.pause(),n&&n(t)}).on(`error`,function(e){i.emit(`error`,e)}).on(`end`,function(){i.push(null)})}e(`../utils`).inherits(i,r),i.prototype._read=function(){this._helper.resume()},t.exports=i},{"../utils":32,"readable-stream":16}],14:[function(e,t,n){t.exports={isNode:typeof Buffer<`u`,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if(typeof e==`number`)throw Error(`The "data" argument must not be a number`);return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&typeof e.on==`function`&&typeof e.pause==`function`&&typeof e.resume==`function`}}},{}],15:[function(e,t,n){function r(e,t,n){var r,i=a.getTypeOf(t),s=a.extend(n||{},c);s.date=s.date||new Date,s.compression!==null&&(s.compression=s.compression.toUpperCase()),typeof s.unixPermissions==`string`&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=h(e)),s.createFolders&&(r=m(e))&&g.call(this,r,!0);var d=i===`string`&&!1===s.binary&&!1===s.base64;n&&n.binary!==void 0||(s.binary=!d),(t instanceof l&&t.uncompressedSize===0||s.dir||!t||t.length===0)&&(s.base64=!1,s.binary=!0,t=``,s.compression=`STORE`,i=`string`);var _=null;_=t instanceof l||t instanceof o?t:f.isNode&&f.isStream(t)?new p(e,t):a.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var v=new u(e,_,s);this.files[e]=v}var i=e(`./utf8`),a=e(`./utils`),o=e(`./stream/GenericWorker`),s=e(`./stream/StreamHelper`),c=e(`./defaults`),l=e(`./compressedObject`),u=e(`./zipObject`),d=e(`./generate`),f=e(`./nodejsUtils`),p=e(`./nodejs/NodejsStreamInputAdapter`),m=function(e){e.slice(-1)===`/`&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf(`/`);return 0<t?e.substring(0,t):``},h=function(e){return e.slice(-1)!==`/`&&(e+=`/`),e},g=function(e,t){return t=t===void 0?c.createFolders:t,e=h(e),this.files[e]||r.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function _(e){return Object.prototype.toString.call(e)===`[object RegExp]`}t.exports={load:function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},forEach:function(e){var t,n,r;for(t in this.files)r=this.files[t],(n=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(n,r)},filter:function(e){var t=[];return this.forEach(function(n,r){e(n,r)&&t.push(r)}),t},file:function(e,t,n){if(arguments.length!==1)return e=this.root+e,r.call(this,e,t,n),this;if(_(e)){var i=e;return this.filter(function(e,t){return!t.dir&&i.test(e)})}var a=this.files[this.root+e];return a&&!a.dir?a:null},folder:function(e){if(!e)return this;if(_(e))return this.filter(function(t,n){return n.dir&&e.test(t)});var t=this.root+e,n=g.call(this,t),r=this.clone();return r.root=n.name,r},remove:function(e){e=this.root+e;var t=this.files[e];if((t||=(e.slice(-1)!==`/`&&(e+=`/`),this.files[e]))&&!t.dir)delete this.files[e];else for(var n=this.filter(function(t,n){return n.name.slice(0,e.length)===e}),r=0;r<n.length;r++)delete this.files[n[r].name];return this},generate:function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},generateInternalStream:function(e){var t,n={};try{if((n=a.extend(e||{},{streamFiles:!1,compression:`STORE`,compressionOptions:null,type:``,platform:`DOS`,comment:null,mimeType:`application/zip`,encodeFileName:i.utf8encode})).type=n.type.toLowerCase(),n.compression=n.compression.toUpperCase(),n.type===`binarystring`&&(n.type=`string`),!n.type)throw Error(`No output type specified.`);a.checkSupport(n.type),n.platform!==`darwin`&&n.platform!==`freebsd`&&n.platform!==`linux`&&n.platform!==`sunos`||(n.platform=`UNIX`),n.platform===`win32`&&(n.platform=`DOS`);var r=n.comment||this.comment||``;t=d.generateWorker(this,n,r)}catch(e){(t=new o(`error`)).error(e)}return new s(t,n.type||`string`,n.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e||={}).type||(e.type=`nodebuffer`),this.generateInternalStream(e).toNodejsStream(t)}}},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,n){t.exports=e(`stream`)},{stream:void 0}],17:[function(e,t,n){var r=e(`./DataReader`);function i(e){r.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e(`../utils`).inherits(i,r),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2),i=e.charCodeAt(3),a=this.length-4;0<=a;--a)if(this.data[a]===t&&this.data[a+1]===n&&this.data[a+2]===r&&this.data[a+3]===i)return a-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2),i=e.charCodeAt(3),a=this.readData(4);return t===a[0]&&n===a[1]&&r===a[2]&&i===a[3]},i.prototype.readData=function(e){if(this.checkOffset(e),e===0)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,n){var r=e(`../utils`);function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw Error(`End of data reached (data length = `+this.length+`, asked index = `+e+`). Corrupted zip ?`)},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,n=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)n=(n<<8)+this.byteAt(t);return this.index+=e,n},readString:function(e){return r.transformTo(`string`,this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,n){var r=e(`./Uint8ArrayReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,n){var r=e(`./DataReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,n){var r=e(`./ArrayReader`);function i(e){r.call(this,e)}e(`../utils`).inherits(i,r),i.prototype.readData=function(e){if(this.checkOffset(e),e===0)return new Uint8Array;var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,n){var r=e(`../utils`),i=e(`../support`),a=e(`./ArrayReader`),o=e(`./StringReader`),s=e(`./NodeBufferReader`),c=e(`./Uint8ArrayReader`);t.exports=function(e){var t=r.getTypeOf(e);return r.checkSupport(t),t!==`string`||i.uint8array?t===`nodebuffer`?new s(e):i.uint8array?new c(r.transformTo(`uint8array`,e)):new a(r.transformTo(`array`,e)):new o(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,n){n.LOCAL_FILE_HEADER=`PK`,n.CENTRAL_FILE_HEADER=`PK`,n.CENTRAL_DIRECTORY_END=`PK`,n.ZIP64_CENTRAL_DIRECTORY_LOCATOR=`PK\x07`,n.ZIP64_CENTRAL_DIRECTORY_END=`PK`,n.DATA_DESCRIPTOR=`PK\x07\b`},{}],24:[function(e,t,n){var r=e(`./GenericWorker`),i=e(`../utils`);function a(e){r.call(this,`ConvertWorker to `+e),this.destType=e}i.inherits(a,r),a.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=a},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,n){var r=e(`./GenericWorker`),i=e(`../crc32`);function a(){r.call(this,`Crc32Probe`),this.withStreamInfo(`crc32`,0)}e(`../utils`).inherits(a,r),a.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=a},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,n){var r=e(`../utils`),i=e(`./GenericWorker`);function a(e){i.call(this,`DataLengthProbe for `+e),this.propName=e,this.withStreamInfo(e,0)}r.inherits(a,i),a.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=a},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,n){var r=e(`../utils`),i=e(`./GenericWorker`);function a(e){i.call(this,`DataWorker`);var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type=``,this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=r.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}r.inherits(a,i),a.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},a.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,r.delay(this._tickAndRepeat,[],this)),!0)},a.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(r.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},a.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case`string`:e=this.data.substring(this.index,t);break;case`uint8array`:e=this.data.subarray(this.index,t);break;case`array`:case`nodebuffer`:e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=a},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,n){function r(e){this.name=e||`default`,this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}r.prototype={push:function(e){this.emit(`data`,e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit(`end`),this.cleanUp(),this.isFinished=!0}catch(e){this.emit(`error`,e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit(`error`,e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var n=0;n<this._listeners[e].length;n++)this._listeners[e][n].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw Error(`The stream '`+this+`' has already been used.`);this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on(`data`,function(e){t.processChunk(e)}),e.on(`end`,function(){t.end()}),e.on(`error`,function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw Error(`The stream '`+this+`' has already been used.`);this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e=`Worker `+this.name;return this.previous?this.previous+` -> `+e:e}},t.exports=r},{}],29:[function(e,t,n){var r=e(`../utils`),i=e(`./ConvertWorker`),a=e(`./GenericWorker`),o=e(`../base64`),s=e(`../support`),c=e(`../external`),l=null;if(s.nodestream)try{l=e(`../nodejs/NodejsStreamOutputAdapter`)}catch{}function u(e,t){return new c.Promise(function(n,i){var a=[],s=e._internalType,c=e._outputType,l=e._mimeType;e.on(`data`,function(e,n){a.push(e),t&&t(n)}).on(`error`,function(e){a=[],i(e)}).on(`end`,function(){try{n(function(e,t,n){switch(e){case`blob`:return r.newBlob(r.transformTo(`arraybuffer`,t),n);case`base64`:return o.encode(t);default:return r.transformTo(e,t)}}(c,function(e,t){var n,r=0,i=null,a=0;for(n=0;n<t.length;n++)a+=t[n].length;switch(e){case`string`:return t.join(``);case`array`:return Array.prototype.concat.apply([],t);case`uint8array`:for(i=new Uint8Array(a),n=0;n<t.length;n++)i.set(t[n],r),r+=t[n].length;return i;case`nodebuffer`:return Buffer.concat(t);default:throw Error(`concat : unsupported type '`+e+`'`)}}(s,a),l))}catch(e){i(e)}a=[]}).resume()})}function d(e,t,n){var o=t;switch(t){case`blob`:case`arraybuffer`:o=`uint8array`;break;case`base64`:o=`string`}try{this._internalType=o,this._outputType=t,this._mimeType=n,r.checkSupport(o),this._worker=e.pipe(new i(o)),e.lock()}catch(e){this._worker=new a(`error`),this._worker.error(e)}}d.prototype={accumulate:function(e){return u(this,e)},on:function(e,t){var n=this;return e===`data`?this._worker.on(e,function(e){t.call(n,e.data,e.meta)}):this._worker.on(e,function(){r.delay(t,arguments,n)}),this},resume:function(){return r.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(r.checkSupport(`nodestream`),this._outputType!==`nodebuffer`)throw Error(this._outputType+` is not supported by this method`);return new l(this,{objectMode:this._outputType!==`nodebuffer`},e)}},t.exports=d},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,n){if(n.base64=!0,n.array=!0,n.string=!0,n.arraybuffer=typeof ArrayBuffer<`u`&&typeof Uint8Array<`u`,n.nodebuffer=typeof Buffer<`u`,n.uint8array=typeof Uint8Array<`u`,typeof ArrayBuffer>`u`)n.blob=!1;else{var r=new ArrayBuffer(0);try{n.blob=new Blob([r],{type:`application/zip`}).size===0}catch{try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(r),n.blob=i.getBlob(`application/zip`).size===0}catch{n.blob=!1}}}try{n.nodestream=!!e(`readable-stream`).Readable}catch{n.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,n){for(var r=e(`./utils`),i=e(`./support`),a=e(`./nodejsUtils`),o=e(`./stream/GenericWorker`),s=Array(256),c=0;c<256;c++)s[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;s[254]=s[254]=1;function l(){o.call(this,`utf-8 decode`),this.leftOver=null}function u(){o.call(this,`utf-8 encode`)}n.utf8encode=function(e){return i.nodebuffer?a.newBufferFrom(e,`utf-8`):function(e){var t,n,r,a,o,s=e.length,c=0;for(a=0;a<s;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(r=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(r-56320),a++),c+=n<128?1:n<2048?2:n<65536?3:4;for(t=i.uint8array?new Uint8Array(c):Array(c),a=o=0;o<c;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(r=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(r-56320),a++),n<128?t[o++]=n:(n<2048?t[o++]=192|n>>>6:(n<65536?t[o++]=224|n>>>12:(t[o++]=240|n>>>18,t[o++]=128|n>>>12&63),t[o++]=128|n>>>6&63),t[o++]=128|63&n);return t}(e)},n.utf8decode=function(e){return i.nodebuffer?r.transformTo(`nodebuffer`,e).toString(`utf-8`):function(e){var t,n,i,a,o=e.length,c=Array(2*o);for(t=n=0;t<o;)if((i=e[t++])<128)c[n++]=i;else if(4<(a=s[i]))c[n++]=65533,t+=a-1;else{for(i&=a===2?31:a===3?15:7;1<a&&t<o;)i=i<<6|63&e[t++],a--;1<a?c[n++]=65533:i<65536?c[n++]=i:(i-=65536,c[n++]=55296|i>>10&1023,c[n++]=56320|1023&i)}return c.length!==n&&(c.subarray?c=c.subarray(0,n):c.length=n),r.applyFromCharCode(c)}(e=r.transformTo(i.uint8array?`uint8array`:`array`,e))},r.inherits(l,o),l.prototype.processChunk=function(e){var t=r.transformTo(i.uint8array?`uint8array`:`array`,e.data);if(this.leftOver&&this.leftOver.length){if(i.uint8array){var a=t;(t=new Uint8Array(a.length+this.leftOver.length)).set(this.leftOver,0),t.set(a,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var o=function(e,t){var n;for((t||=e.length)>e.length&&(t=e.length),n=t-1;0<=n&&(192&e[n])==128;)n--;return n<0||n===0?t:n+s[e[n]]>t?n:t}(t),c=t;o!==t.length&&(i.uint8array?(c=t.subarray(0,o),this.leftOver=t.subarray(o,t.length)):(c=t.slice(0,o),this.leftOver=t.slice(o,t.length))),this.push({data:n.utf8decode(c),meta:e.meta})},l.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:n.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},n.Utf8DecodeWorker=l,r.inherits(u,o),u.prototype.processChunk=function(e){this.push({data:n.utf8encode(e.data),meta:e.meta})},n.Utf8EncodeWorker=u},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,n){var r=e(`./support`),i=e(`./base64`),a=e(`./nodejsUtils`),o=e(`./external`);function s(e){return e}function c(e,t){for(var n=0;n<e.length;++n)t[n]=255&e.charCodeAt(n);return t}e(`setimmediate`),n.newBlob=function(e,t){n.checkSupport(`blob`);try{return new Blob([e],{type:t})}catch{try{var r=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return r.append(e),r.getBlob(t)}catch{throw Error(`Bug : can't construct the Blob.`)}}};var l={stringifyByChunk:function(e,t,n){var r=[],i=0,a=e.length;if(a<=n)return String.fromCharCode.apply(null,e);for(;i<a;)t===`array`||t===`nodebuffer`?r.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+n,a)))):r.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+n,a)))),i+=n;return r.join(``)},stringifyByChar:function(e){for(var t=``,n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return t},applyCanBeUsed:{uint8array:function(){try{return r.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}}(),nodebuffer:function(){try{return r.nodebuffer&&String.fromCharCode.apply(null,a.allocBuffer(1)).length===1}catch{return!1}}()}};function u(e){var t=65536,r=n.getTypeOf(e),i=!0;if(r===`uint8array`?i=l.applyCanBeUsed.uint8array:r===`nodebuffer`&&(i=l.applyCanBeUsed.nodebuffer),i)for(;1<t;)try{return l.stringifyByChunk(e,r,t)}catch{t=Math.floor(t/2)}return l.stringifyByChar(e)}function d(e,t){for(var n=0;n<e.length;n++)t[n]=e[n];return t}n.applyFromCharCode=u;var f={};f.string={string:s,array:function(e){return c(e,Array(e.length))},arraybuffer:function(e){return f.string.uint8array(e).buffer},uint8array:function(e){return c(e,new Uint8Array(e.length))},nodebuffer:function(e){return c(e,a.allocBuffer(e.length))}},f.array={string:u,array:s,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return a.newBufferFrom(e)}},f.arraybuffer={string:function(e){return u(new Uint8Array(e))},array:function(e){return d(new Uint8Array(e),Array(e.byteLength))},arraybuffer:s,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return a.newBufferFrom(new Uint8Array(e))}},f.uint8array={string:u,array:function(e){return d(e,Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:s,nodebuffer:function(e){return a.newBufferFrom(e)}},f.nodebuffer={string:u,array:function(e){return d(e,Array(e.length))},arraybuffer:function(e){return f.nodebuffer.uint8array(e).buffer},uint8array:function(e){return d(e,new Uint8Array(e.length))},nodebuffer:s},n.transformTo=function(e,t){return t||=``,e?(n.checkSupport(e),f[n.getTypeOf(t)][e](t)):t},n.resolve=function(e){for(var t=e.split(`/`),n=[],r=0;r<t.length;r++){var i=t[r];i===`.`||i===``&&r!==0&&r!==t.length-1||(i===`..`?n.pop():n.push(i))}return n.join(`/`)},n.getTypeOf=function(e){if(typeof e==`string`)return`string`;var t=Object.prototype.toString.call(e);return t===`[object Array]`?`array`:r.nodebuffer&&a.isBuffer(e)?`nodebuffer`:r.uint8array&&t===`[object Uint8Array]`?`uint8array`:r.arraybuffer&&t===`[object ArrayBuffer]`?`arraybuffer`:void 0},n.checkSupport=function(e){if(!r[e.toLowerCase()])throw Error(e+` is not supported by this platform`)},n.MAX_VALUE_16BITS=65535,n.MAX_VALUE_32BITS=-1,n.pretty=function(e){var t,n,r=``;for(n=0;n<(e||``).length;n++)r+=`\\x`+((t=e.charCodeAt(n))<16?`0`:``)+t.toString(16).toUpperCase();return r},n.delay=function(e,t,n){setImmediate(function(){e.apply(n||null,t||[])})},n.inherits=function(e,t){function n(){}n.prototype=t.prototype,e.prototype=new n},n.extend=function(){var e,t,n={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&n[t]===void 0&&(n[t]=arguments[e][t]);return n},n.prepareContent=function(e,t,a,s,l){return o.Promise.resolve(t).then(function(t){return r.blob&&(t instanceof Blob||[`[object File]`,`[object Blob]`].indexOf(Object.prototype.toString.call(t))!==-1)?Blob.prototype.arrayBuffer===void 0?typeof FileReader<`u`?new o.Promise(function(e,n){var r=new FileReader;r.onload=function(t){e(t.target.result)},r.onerror=function(e){n(e.target.error)},r.readAsArrayBuffer(t)}):o.Promise.reject(Error(e+` is a Blob, but we have no way of reading it.`)):t.arrayBuffer():t}).then(function(t){var u,d=n.getTypeOf(t);return d?(d===`arraybuffer`?t=n.transformTo(`uint8array`,t):d===`string`&&(l?t=i.decode(t):a&&!0!==s&&(t=(u=t,c(u,r.uint8array?new Uint8Array(u.length):Array(u.length))))),t):o.Promise.reject(Error(`Can't read the data of '`+e+`'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?`))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,n){var r=e(`./reader/readerFor`),i=e(`./utils`),a=e(`./signature`),o=e(`./zipEntry`),s=e(`./support`);function c(e){this.files=[],this.loadOptions=e}c.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw Error(`Corrupted zip or bug: unexpected signature (`+i.pretty(t)+`, expected `+i.pretty(e)+`)`)}},isSignature:function(e,t){var n=this.reader.index;this.reader.setIndex(e);var r=this.reader.readString(4)===t;return this.reader.setIndex(n),r},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=s.uint8array?`uint8array`:`array`,n=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(n)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,n,r=this.zip64EndOfCentralSize-44;0<r;)e=this.reader.readInt(2),t=this.reader.readInt(4),n=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:n}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw Error(`Multi-volumes zip are not supported`)},readLocalFiles:function(){for(var e=0,t;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(a.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);)(e=new o({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw Error(`Corrupted zip or bug: expected `+this.centralDirRecords+` records in central dir, got `+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);if(e<0)throw this.isSignature(0,a.LOCAL_FILE_HEADER)?Error(`Corrupted zip: can't find end of central directory`):Error(`Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html`);this.reader.setIndex(e);var t=e;if(this.checkSignature(a.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw Error(`Corrupted zip: can't find the ZIP64 end of central directory locator`);if(this.reader.setIndex(e),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,a.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw Error(`Corrupted zip: can't find the ZIP64 end of central directory`);this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var n=this.centralDirOffset+this.centralDirSize;this.zip64&&(n+=20,n+=12+this.zip64EndOfCentralSize);var r=t-n;if(0<r)this.isSignature(t,a.CENTRAL_FILE_HEADER)||(this.reader.zero=r);else if(r<0)throw Error(`Corrupted zip: missing `+Math.abs(r)+` bytes.`)},prepareReader:function(e){this.reader=r(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=c},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,n){var r=e(`./reader/readerFor`),i=e(`./utils`),a=e(`./compressedObject`),o=e(`./crc32`),s=e(`./utf8`),c=e(`./compressions`),l=e(`./support`);function u(e,t){this.options=e,this.loadOptions=t}u.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(e){var t,n;if(e.skip(22),this.fileNameLength=e.readInt(2),n=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(n),this.compressedSize===-1||this.uncompressedSize===-1)throw Error(`Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)`);if((t=function(e){for(var t in c)if(Object.prototype.hasOwnProperty.call(c,t)&&c[t].magic===e)return c[t];return null}(this.compressionMethod))===null)throw Error(`Corrupted zip : compression `+i.pretty(this.compressionMethod)+` unknown (inner file : `+i.transformTo(`string`,this.fileName)+`)`);this.decompressed=new a(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw Error(`Encrypted zip are not supported`);e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),e==0&&(this.dosPermissions=63&this.externalFileAttributes),e==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!==`/`||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=r(this.extraFields[1].value);this.uncompressedSize===i.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===i.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===i.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===i.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,n,r,i=e.index+this.extraFieldsLength;for(this.extraFields||={};e.index+4<i;)t=e.readInt(2),n=e.readInt(2),r=e.readData(n),this.extraFields[t]={id:t,length:n,value:r};e.setIndex(i)},handleUTF8:function(){var e=l.uint8array?`uint8array`:`array`;if(this.useUTF8())this.fileNameStr=s.utf8decode(this.fileName),this.fileCommentStr=s.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(t!==null)this.fileNameStr=t;else{var n=i.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(n)}var r=this.findExtraFieldUnicodeComment();if(r!==null)this.fileCommentStr=r;else{var a=i.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(a)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=r(e.value);return t.readInt(1)===1&&o(this.fileName)===t.readInt(4)?s.utf8decode(t.readData(e.length-5)):null}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=r(e.value);return t.readInt(1)===1&&o(this.fileComment)===t.readInt(4)?s.utf8decode(t.readData(e.length-5)):null}return null}},t.exports=u},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,n){function r(e,t,n){this.name=e,this.dir=n.dir,this.date=n.date,this.comment=n.comment,this.unixPermissions=n.unixPermissions,this.dosPermissions=n.dosPermissions,this._data=t,this._dataBinary=n.binary,this.options={compression:n.compression,compressionOptions:n.compressionOptions}}var i=e(`./stream/StreamHelper`),a=e(`./stream/DataWorker`),o=e(`./utf8`),s=e(`./compressedObject`),c=e(`./stream/GenericWorker`);r.prototype={internalStream:function(e){var t=null,n=`string`;try{if(!e)throw Error(`No output type specified.`);var r=(n=e.toLowerCase())===`string`||n===`text`;n!==`binarystring`&&n!==`text`||(n=`string`),t=this._decompressWorker();var a=!this._dataBinary;a&&!r&&(t=t.pipe(new o.Utf8EncodeWorker)),!a&&r&&(t=t.pipe(new o.Utf8DecodeWorker))}catch(e){(t=new c(`error`)).error(e)}return new i(t,n,``)},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||`nodebuffer`).toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof s&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var n=this._decompressWorker();return this._dataBinary||(n=n.pipe(new o.Utf8EncodeWorker)),s.createWorkerFrom(n,e,t)},_decompressWorker:function(){return this._data instanceof s?this._data.getContentWorker():this._data instanceof c?this._data:new a(this._data)}};for(var l=[`asText`,`asBinary`,`asNodeBuffer`,`asUint8Array`,`asArrayBuffer`],u=function(){throw Error(`This method has been removed in JSZip 3.0, please check the upgrade guide.`)},d=0;d<l.length;d++)r.prototype[l[d]]=u;t.exports=r},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,t,n){(function(e){var n,r,i=e.MutationObserver||e.WebKitMutationObserver;if(i){var a=0,o=new i(u),s=e.document.createTextNode(``);o.observe(s,{characterData:!0}),n=function(){s.data=a=++a%2}}else if(e.setImmediate||e.MessageChannel===void 0)n=`document`in e&&`onreadystatechange`in e.document.createElement(`script`)?function(){var t=e.document.createElement(`script`);t.onreadystatechange=function(){u(),t.onreadystatechange=null,t.parentNode.removeChild(t),t=null},e.document.documentElement.appendChild(t)}:function(){setTimeout(u,0)};else{var c=new e.MessageChannel;c.port1.onmessage=u,n=function(){c.port2.postMessage(0)}}var l=[];function u(){var e,t;r=!0;for(var n=l.length;n;){for(t=l,l=[],e=-1;++e<n;)t[e]();n=l.length}r=!1}t.exports=function(e){l.push(e)!==1||r||n()}}).call(this,typeof global<`u`?global:typeof self<`u`?self:typeof window<`u`?window:{})},{}],37:[function(e,t,n){var r=e(`immediate`);function i(){}var a={},o=[`REJECTED`],s=[`FULFILLED`],c=[`PENDING`];function l(e){if(typeof e!=`function`)throw TypeError(`resolver must be a function`);this.state=c,this.queue=[],this.outcome=void 0,e!==i&&p(this,e)}function u(e,t,n){this.promise=e,typeof t==`function`&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),typeof n==`function`&&(this.onRejected=n,this.callRejected=this.otherCallRejected)}function d(e,t,n){r(function(){var r;try{r=t(n)}catch(t){return a.reject(e,t)}r===e?a.reject(e,TypeError(`Cannot resolve promise with itself`)):a.resolve(e,r)})}function f(e){var t=e&&e.then;if(e&&(typeof e==`object`||typeof e==`function`)&&typeof t==`function`)return function(){t.apply(e,arguments)}}function p(e,t){var n=!1;function r(t){n||(n=!0,a.reject(e,t))}function i(t){n||(n=!0,a.resolve(e,t))}var o=m(function(){t(i,r)});o.status===`error`&&r(o.value)}function m(e,t){var n={};try{n.value=e(t),n.status=`success`}catch(e){n.status=`error`,n.value=e}return n}(t.exports=l).prototype.finally=function(e){if(typeof e!=`function`)return this;var t=this.constructor;return this.then(function(n){return t.resolve(e()).then(function(){return n})},function(n){return t.resolve(e()).then(function(){throw n})})},l.prototype.catch=function(e){return this.then(null,e)},l.prototype.then=function(e,t){if(typeof e!=`function`&&this.state===s||typeof t!=`function`&&this.state===o)return this;var n=new this.constructor(i);return this.state===c?this.queue.push(new u(n,e,t)):d(n,this.state===s?e:t,this.outcome),n},u.prototype.callFulfilled=function(e){a.resolve(this.promise,e)},u.prototype.otherCallFulfilled=function(e){d(this.promise,this.onFulfilled,e)},u.prototype.callRejected=function(e){a.reject(this.promise,e)},u.prototype.otherCallRejected=function(e){d(this.promise,this.onRejected,e)},a.resolve=function(e,t){var n=m(f,t);if(n.status===`error`)return a.reject(e,n.value);var r=n.value;if(r)p(e,r);else{e.state=s,e.outcome=t;for(var i=-1,o=e.queue.length;++i<o;)e.queue[i].callFulfilled(t)}return e},a.reject=function(e,t){e.state=o,e.outcome=t;for(var n=-1,r=e.queue.length;++n<r;)e.queue[n].callRejected(t);return e},l.resolve=function(e){return e instanceof this?e:a.resolve(new this(i),e)},l.reject=function(e){var t=new this(i);return a.reject(t,e)},l.all=function(e){var t=this;if(Object.prototype.toString.call(e)!==`[object Array]`)return this.reject(TypeError(`must be an array`));var n=e.length,r=!1;if(!n)return this.resolve([]);for(var o=Array(n),s=0,c=-1,l=new this(i);++c<n;)u(e[c],c);return l;function u(e,i){t.resolve(e).then(function(e){o[i]=e,++s!==n||r||(r=!0,a.resolve(l,o))},function(e){r||(r=!0,a.reject(l,e))})}},l.race=function(e){var t=this;if(Object.prototype.toString.call(e)!==`[object Array]`)return this.reject(TypeError(`must be an array`));var n=e.length,r=!1;if(!n)return this.resolve([]);for(var o=-1,s=new this(i);++o<n;)c=e[o],t.resolve(c).then(function(e){r||(r=!0,a.resolve(s,e))},function(e){r||(r=!0,a.reject(s,e))});var c;return s}},{immediate:36}],38:[function(e,t,n){var r={};(0,e(`./lib/utils/common`).assign)(r,e(`./lib/deflate`),e(`./lib/inflate`),e(`./lib/zlib/constants`)),t.exports=r},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,n){var r=e(`./zlib/deflate`),i=e(`./utils/common`),a=e(`./utils/strings`),o=e(`./zlib/messages`),s=e(`./zlib/zstream`),c=Object.prototype.toString,l=0,u=-1,d=0,f=8;function p(e){if(!(this instanceof p))return new p(e);this.options=i.assign({level:u,method:f,chunkSize:16384,windowBits:15,memLevel:8,strategy:d,to:``},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg=``,this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var n=r.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(n!==l)throw Error(o[n]);if(t.header&&r.deflateSetHeader(this.strm,t.header),t.dictionary){var m=typeof t.dictionary==`string`?a.string2buf(t.dictionary):c.call(t.dictionary)===`[object ArrayBuffer]`?new Uint8Array(t.dictionary):t.dictionary;if((n=r.deflateSetDictionary(this.strm,m))!==l)throw Error(o[n]);this._dict_set=!0}}function m(e,t){var n=new p(t);if(n.push(e,!0),n.err)throw n.msg||o[n.err];return n.result}p.prototype.push=function(e,t){var n,o,s=this.strm,u=this.options.chunkSize;if(this.ended)return!1;o=t===~~t?t:!0===t?4:0,s.input=typeof e==`string`?a.string2buf(e):c.call(e)===`[object ArrayBuffer]`?new Uint8Array(e):e,s.next_in=0,s.avail_in=s.input.length;do{if(s.avail_out===0&&(s.output=new i.Buf8(u),s.next_out=0,s.avail_out=u),(n=r.deflate(s,o))!==1&&n!==l)return this.onEnd(n),!(this.ended=!0);s.avail_out!==0&&(s.avail_in!==0||o!==4&&o!==2)||(this.options.to===`string`?this.onData(a.buf2binstring(i.shrinkBuf(s.output,s.next_out))):this.onData(i.shrinkBuf(s.output,s.next_out)))}while((0<s.avail_in||s.avail_out===0)&&n!==1);return o===4?(n=r.deflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===l):o!==2||(this.onEnd(l),!(s.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&(this.result=this.options.to===`string`?this.chunks.join(``):i.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},n.Deflate=p,n.deflate=m,n.deflateRaw=function(e,t){return(t||={}).raw=!0,m(e,t)},n.gzip=function(e,t){return(t||={}).gzip=!0,m(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,n){var r=e(`./zlib/inflate`),i=e(`./utils/common`),a=e(`./utils/strings`),o=e(`./zlib/constants`),s=e(`./zlib/messages`),c=e(`./zlib/zstream`),l=e(`./zlib/gzheader`),u=Object.prototype.toString;function d(e){if(!(this instanceof d))return new d(e);this.options=i.assign({chunkSize:16384,windowBits:0,to:``},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,t.windowBits===0&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&!(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg=``,this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var n=r.inflateInit2(this.strm,t.windowBits);if(n!==o.Z_OK)throw Error(s[n]);this.header=new l,r.inflateGetHeader(this.strm,this.header)}function f(e,t){var n=new d(t);if(n.push(e,!0),n.err)throw n.msg||s[n.err];return n.result}d.prototype.push=function(e,t){var n,s,c,l,d,f,p=this.strm,m=this.options.chunkSize,h=this.options.dictionary,g=!1;if(this.ended)return!1;s=t===~~t?t:!0===t?o.Z_FINISH:o.Z_NO_FLUSH,p.input=typeof e==`string`?a.binstring2buf(e):u.call(e)===`[object ArrayBuffer]`?new Uint8Array(e):e,p.next_in=0,p.avail_in=p.input.length;do{if(p.avail_out===0&&(p.output=new i.Buf8(m),p.next_out=0,p.avail_out=m),(n=r.inflate(p,o.Z_NO_FLUSH))===o.Z_NEED_DICT&&h&&(f=typeof h==`string`?a.string2buf(h):u.call(h)===`[object ArrayBuffer]`?new Uint8Array(h):h,n=r.inflateSetDictionary(this.strm,f)),n===o.Z_BUF_ERROR&&!0===g&&(n=o.Z_OK,g=!1),n!==o.Z_STREAM_END&&n!==o.Z_OK)return this.onEnd(n),!(this.ended=!0);p.next_out&&(p.avail_out!==0&&n!==o.Z_STREAM_END&&(p.avail_in!==0||s!==o.Z_FINISH&&s!==o.Z_SYNC_FLUSH)||(this.options.to===`string`?(c=a.utf8border(p.output,p.next_out),l=p.next_out-c,d=a.buf2string(p.output,c),p.next_out=l,p.avail_out=m-l,l&&i.arraySet(p.output,p.output,c,l,0),this.onData(d)):this.onData(i.shrinkBuf(p.output,p.next_out)))),p.avail_in===0&&p.avail_out===0&&(g=!0)}while((0<p.avail_in||p.avail_out===0)&&n!==o.Z_STREAM_END);return n===o.Z_STREAM_END&&(s=o.Z_FINISH),s===o.Z_FINISH?(n=r.inflateEnd(this.strm),this.onEnd(n),this.ended=!0,n===o.Z_OK):s!==o.Z_SYNC_FLUSH||(this.onEnd(o.Z_OK),!(p.avail_out=0))},d.prototype.onData=function(e){this.chunks.push(e)},d.prototype.onEnd=function(e){e===o.Z_OK&&(this.result=this.options.to===`string`?this.chunks.join(``):i.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},n.Inflate=d,n.inflate=f,n.inflateRaw=function(e,t){return(t||={}).raw=!0,f(e,t)},n.ungzip=f},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,n){var r=typeof Uint8Array<`u`&&typeof Uint16Array<`u`&&typeof Int32Array<`u`;n.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var n=t.shift();if(n){if(typeof n!=`object`)throw TypeError(n+`must be non-object`);for(var r in n)n.hasOwnProperty(r)&&(e[r]=n[r])}}return e},n.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,n,r,i){if(t.subarray&&e.subarray)e.set(t.subarray(n,n+r),i);else for(var a=0;a<r;a++)e[i+a]=t[n+a]},flattenChunks:function(e){for(var t=r=0,n=e.length,r,i,a,o;t<n;t++)r+=e[t].length;for(o=new Uint8Array(r),t=i=0,n=e.length;t<n;t++)a=e[t],o.set(a,i),i+=a.length;return o}},a={arraySet:function(e,t,n,r,i){for(var a=0;a<r;a++)e[i+a]=t[n+a]},flattenChunks:function(e){return[].concat.apply([],e)}};n.setTyped=function(e){e?(n.Buf8=Uint8Array,n.Buf16=Uint16Array,n.Buf32=Int32Array,n.assign(n,i)):(n.Buf8=Array,n.Buf16=Array,n.Buf32=Array,n.assign(n,a))},n.setTyped(r)},{}],42:[function(e,t,n){var r=e(`./common`),i=!0,a=!0;try{String.fromCharCode.apply(null,[0])}catch{i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{a=!1}for(var o=new r.Buf8(256),s=0;s<256;s++)o[s]=252<=s?6:248<=s?5:240<=s?4:224<=s?3:192<=s?2:1;function c(e,t){if(t<65537&&(e.subarray&&a||!e.subarray&&i))return String.fromCharCode.apply(null,r.shrinkBuf(e,t));for(var n=``,o=0;o<t;o++)n+=String.fromCharCode(e[o]);return n}o[254]=o[254]=1,n.string2buf=function(e){var t,n,i,a,o,s=e.length,c=0;for(a=0;a<s;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(i=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(i-56320),a++),c+=n<128?1:n<2048?2:n<65536?3:4;for(t=new r.Buf8(c),a=o=0;o<c;a++)(64512&(n=e.charCodeAt(a)))==55296&&a+1<s&&(64512&(i=e.charCodeAt(a+1)))==56320&&(n=65536+(n-55296<<10)+(i-56320),a++),n<128?t[o++]=n:(n<2048?t[o++]=192|n>>>6:(n<65536?t[o++]=224|n>>>12:(t[o++]=240|n>>>18,t[o++]=128|n>>>12&63),t[o++]=128|n>>>6&63),t[o++]=128|63&n);return t},n.buf2binstring=function(e){return c(e,e.length)},n.binstring2buf=function(e){for(var t=new r.Buf8(e.length),n=0,i=t.length;n<i;n++)t[n]=e.charCodeAt(n);return t},n.buf2string=function(e,t){var n,r,i,a,s=t||e.length,l=Array(2*s);for(n=r=0;n<s;)if((i=e[n++])<128)l[r++]=i;else if(4<(a=o[i]))l[r++]=65533,n+=a-1;else{for(i&=a===2?31:a===3?15:7;1<a&&n<s;)i=i<<6|63&e[n++],a--;1<a?l[r++]=65533:i<65536?l[r++]=i:(i-=65536,l[r++]=55296|i>>10&1023,l[r++]=56320|1023&i)}return c(l,r)},n.utf8border=function(e,t){var n;for((t||=e.length)>e.length&&(t=e.length),n=t-1;0<=n&&(192&e[n])==128;)n--;return n<0||n===0?t:n+o[e[n]]>t?n:t}},{"./common":41}],43:[function(e,t,n){t.exports=function(e,t,n,r){for(var i=65535&e,a=e>>>16&65535,o=0;n!==0;){for(n-=o=2e3<n?2e3:n;a=a+(i=i+t[r++]|0)|0,--o;);i%=65521,a%=65521}return i|a<<16}},{}],44:[function(e,t,n){t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,n){var r=function(){for(var e,t=[],n=0;n<256;n++){e=n;for(var r=0;r<8;r++)e=1&e?0xedb88320^e>>>1:e>>>1;t[n]=e}return t}();t.exports=function(e,t,n,i){var a=r,o=i+n;e^=-1;for(var s=i;s<o;s++)e=e>>>8^a[255&(e^t[s])];return-1^e}},{}],46:[function(e,t,n){var r,i=e(`../utils/common`),a=e(`./trees`),o=e(`./adler32`),s=e(`./crc32`),c=e(`./messages`),l=0,u=4,d=0,f=-2,p=-1,m=4,h=2,g=8,_=9,v=286,y=30,b=19,x=2*v+1,ee=15,S=3,C=258,w=C+S+1,T=42,E=113,D=1,O=2,k=3,te=4;function A(e,t){return e.msg=c[t],t}function ne(e){return(e<<1)-(4<e?9:0)}function re(e){for(var t=e.length;0<=--t;)e[t]=0}function j(e){var t=e.state,n=t.pending;n>e.avail_out&&(n=e.avail_out),n!==0&&(i.arraySet(e.output,t.pending_buf,t.pending_out,n,e.next_out),e.next_out+=n,t.pending_out+=n,e.total_out+=n,e.avail_out-=n,t.pending-=n,t.pending===0&&(t.pending_out=0))}function M(e,t){a._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,j(e.strm)}function N(e,t){e.pending_buf[e.pending++]=t}function P(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function F(e,t){var n,r,i=e.max_chain_length,a=e.strstart,o=e.prev_length,s=e.nice_match,c=e.strstart>e.w_size-w?e.strstart-(e.w_size-w):0,l=e.window,u=e.w_mask,d=e.prev,f=e.strstart+C,p=l[a+o-1],m=l[a+o];e.prev_length>=e.good_match&&(i>>=2),s>e.lookahead&&(s=e.lookahead);do if(l[(n=t)+o]===m&&l[n+o-1]===p&&l[n]===l[a]&&l[++n]===l[a+1]){a+=2,n++;do;while(l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&l[++a]===l[++n]&&a<f);if(r=C-(f-a),a=f-C,o<r){if(e.match_start=t,s<=(o=r))break;p=l[a+o-1],m=l[a+o]}}while((t=d[t&u])>c&&--i!=0);return o<=e.lookahead?o:e.lookahead}function ie(e){var t,n,r,a,c,l,u,d,f,p,m=e.w_size;do{if(a=e.window_size-e.lookahead-e.strstart,e.strstart>=m+(m-w)){for(i.arraySet(e.window,e.window,m,m,0),e.match_start-=m,e.strstart-=m,e.block_start-=m,t=n=e.hash_size;r=e.head[--t],e.head[t]=m<=r?r-m:0,--n;);for(t=n=m;r=e.prev[--t],e.prev[t]=m<=r?r-m:0,--n;);a+=m}if(e.strm.avail_in===0)break;if(l=e.strm,u=e.window,d=e.strstart+e.lookahead,f=a,p=void 0,p=l.avail_in,f<p&&(p=f),n=p===0?0:(l.avail_in-=p,i.arraySet(u,l.input,l.next_in,p,d),l.state.wrap===1?l.adler=o(l.adler,u,p,d):l.state.wrap===2&&(l.adler=s(l.adler,u,p,d)),l.next_in+=p,l.total_in+=p,p),e.lookahead+=n,e.lookahead+e.insert>=S)for(c=e.strstart-e.insert,e.ins_h=e.window[c],e.ins_h=(e.ins_h<<e.hash_shift^e.window[c+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[c+S-1])&e.hash_mask,e.prev[c&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=c,c++,e.insert--,!(e.lookahead+e.insert<S)););}while(e.lookahead<w&&e.strm.avail_in!==0)}function I(e,t){for(var n,r;;){if(e.lookahead<w){if(ie(e),e.lookahead<w&&t===l)return D;if(e.lookahead===0)break}if(n=0,e.lookahead>=S&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+S-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),n!==0&&e.strstart-n<=e.w_size-w&&(e.match_length=F(e,n)),e.match_length>=S){if(r=a._tr_tally(e,e.strstart-e.match_start,e.match_length-S),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=S){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+S-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,--e.match_length!=0;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask}else r=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(r&&(M(e,!1),e.strm.avail_out===0))return D}return e.insert=e.strstart<S-1?e.strstart:S-1,t===u?(M(e,!0),e.strm.avail_out===0?k:te):e.last_lit&&(M(e,!1),e.strm.avail_out===0)?D:O}function ae(e,t){for(var n,r,i;;){if(e.lookahead<w){if(ie(e),e.lookahead<w&&t===l)return D;if(e.lookahead===0)break}if(n=0,e.lookahead>=S&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+S-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=S-1,n!==0&&e.prev_length<e.max_lazy_match&&e.strstart-n<=e.w_size-w&&(e.match_length=F(e,n),e.match_length<=5&&(e.strategy===1||e.match_length===S&&4096<e.strstart-e.match_start)&&(e.match_length=S-1)),e.prev_length>=S&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-S,r=a._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-S),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+S-1])&e.hash_mask,n=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),--e.prev_length!=0;);if(e.match_available=0,e.match_length=S-1,e.strstart++,r&&(M(e,!1),e.strm.avail_out===0))return D}else if(e.match_available){if((r=a._tr_tally(e,0,e.window[e.strstart-1]))&&M(e,!1),e.strstart++,e.lookahead--,e.strm.avail_out===0)return D}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&=(r=a._tr_tally(e,0,e.window[e.strstart-1]),0),e.insert=e.strstart<S-1?e.strstart:S-1,t===u?(M(e,!0),e.strm.avail_out===0?k:te):e.last_lit&&(M(e,!1),e.strm.avail_out===0)?D:O}function oe(e,t,n,r,i){this.good_length=e,this.max_lazy=t,this.nice_length=n,this.max_chain=r,this.func=i}function L(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=g,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new i.Buf16(2*x),this.dyn_dtree=new i.Buf16(2*(2*y+1)),this.bl_tree=new i.Buf16(2*(2*b+1)),re(this.dyn_ltree),re(this.dyn_dtree),re(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new i.Buf16(ee+1),this.heap=new i.Buf16(2*v+1),re(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new i.Buf16(2*v+1),re(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function se(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=h,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?T:E,e.adler=t.wrap===2?0:1,t.last_flush=l,a._tr_init(t),d):A(e,f)}function ce(e){var t=se(e);return t===d&&function(e){e.window_size=2*e.w_size,re(e.head),e.max_lazy_match=r[e.level].max_lazy,e.good_match=r[e.level].good_length,e.nice_match=r[e.level].nice_length,e.max_chain_length=r[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=S-1,e.match_available=0,e.ins_h=0}(e.state),t}function le(e,t,n,r,a,o){if(!e)return f;var s=1;if(t===p&&(t=6),r<0?(s=0,r=-r):15<r&&(s=2,r-=16),a<1||_<a||n!==g||r<8||15<r||t<0||9<t||o<0||m<o)return A(e,f);r===8&&(r=9);var c=new L;return(e.state=c).strm=e,c.wrap=s,c.gzhead=null,c.w_bits=r,c.w_size=1<<c.w_bits,c.w_mask=c.w_size-1,c.hash_bits=a+7,c.hash_size=1<<c.hash_bits,c.hash_mask=c.hash_size-1,c.hash_shift=~~((c.hash_bits+S-1)/S),c.window=new i.Buf8(2*c.w_size),c.head=new i.Buf16(c.hash_size),c.prev=new i.Buf16(c.w_size),c.lit_bufsize=1<<a+6,c.pending_buf_size=4*c.lit_bufsize,c.pending_buf=new i.Buf8(c.pending_buf_size),c.d_buf=+c.lit_bufsize,c.l_buf=3*c.lit_bufsize,c.level=t,c.strategy=o,c.method=n,ce(e)}r=[new oe(0,0,0,0,function(e,t){var n=65535;for(n>e.pending_buf_size-5&&(n=e.pending_buf_size-5);;){if(e.lookahead<=1){if(ie(e),e.lookahead===0&&t===l)return D;if(e.lookahead===0)break}e.strstart+=e.lookahead,e.lookahead=0;var r=e.block_start+n;if((e.strstart===0||e.strstart>=r)&&(e.lookahead=e.strstart-r,e.strstart=r,M(e,!1),e.strm.avail_out===0)||e.strstart-e.block_start>=e.w_size-w&&(M(e,!1),e.strm.avail_out===0))return D}return e.insert=0,t===u?(M(e,!0),e.strm.avail_out===0?k:te):(e.strstart>e.block_start&&(M(e,!1),e.strm.avail_out),D)}),new oe(4,4,8,4,I),new oe(4,5,16,8,I),new oe(4,6,32,32,I),new oe(4,4,16,16,ae),new oe(8,16,32,32,ae),new oe(8,16,128,128,ae),new oe(8,32,128,256,ae),new oe(32,128,258,1024,ae),new oe(32,258,258,4096,ae)],n.deflateInit=function(e,t){return le(e,t,g,15,8,0)},n.deflateInit2=le,n.deflateReset=ce,n.deflateResetKeep=se,n.deflateSetHeader=function(e,t){return e&&e.state&&e.state.wrap===2?(e.state.gzhead=t,d):f},n.deflate=function(e,t){var n,i,o,c;if(!e||!e.state||5<t||t<0)return e?A(e,f):f;if(i=e.state,!e.output||!e.input&&e.avail_in!==0||i.status===666&&t!==u)return A(e,e.avail_out===0?-5:f);if(i.strm=e,n=i.last_flush,i.last_flush=t,i.status===T){if(i.wrap===2)e.adler=0,N(i,31),N(i,139),N(i,8),i.gzhead?(N(i,+!!i.gzhead.text+(i.gzhead.hcrc?2:0)+(i.gzhead.extra?4:0)+(i.gzhead.name?8:0)+(i.gzhead.comment?16:0)),N(i,255&i.gzhead.time),N(i,i.gzhead.time>>8&255),N(i,i.gzhead.time>>16&255),N(i,i.gzhead.time>>24&255),N(i,i.level===9?2:2<=i.strategy||i.level<2?4:0),N(i,255&i.gzhead.os),i.gzhead.extra&&i.gzhead.extra.length&&(N(i,255&i.gzhead.extra.length),N(i,i.gzhead.extra.length>>8&255)),i.gzhead.hcrc&&(e.adler=s(e.adler,i.pending_buf,i.pending,0)),i.gzindex=0,i.status=69):(N(i,0),N(i,0),N(i,0),N(i,0),N(i,0),N(i,i.level===9?2:2<=i.strategy||i.level<2?4:0),N(i,3),i.status=E);else{var p=g+(i.w_bits-8<<4)<<8;p|=(2<=i.strategy||i.level<2?0:i.level<6?1:i.level===6?2:3)<<6,i.strstart!==0&&(p|=32),p+=31-p%31,i.status=E,P(i,p),i.strstart!==0&&(P(i,e.adler>>>16),P(i,65535&e.adler)),e.adler=1}}if(i.status===69){if(i.gzhead.extra){for(o=i.pending;i.gzindex<(65535&i.gzhead.extra.length)&&(i.pending!==i.pending_buf_size||(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),j(e),o=i.pending,i.pending!==i.pending_buf_size));)N(i,255&i.gzhead.extra[i.gzindex]),i.gzindex++;i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),i.gzindex===i.gzhead.extra.length&&(i.gzindex=0,i.status=73)}else i.status=73}if(i.status===73){if(i.gzhead.name){o=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),j(e),o=i.pending,i.pending===i.pending_buf_size)){c=1;break}c=i.gzindex<i.gzhead.name.length?255&i.gzhead.name.charCodeAt(i.gzindex++):0,N(i,c)}while(c!==0);i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),c===0&&(i.gzindex=0,i.status=91)}else i.status=91}if(i.status===91){if(i.gzhead.comment){o=i.pending;do{if(i.pending===i.pending_buf_size&&(i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),j(e),o=i.pending,i.pending===i.pending_buf_size)){c=1;break}c=i.gzindex<i.gzhead.comment.length?255&i.gzhead.comment.charCodeAt(i.gzindex++):0,N(i,c)}while(c!==0);i.gzhead.hcrc&&i.pending>o&&(e.adler=s(e.adler,i.pending_buf,i.pending-o,o)),c===0&&(i.status=103)}else i.status=103}if(i.status===103&&(i.gzhead.hcrc?(i.pending+2>i.pending_buf_size&&j(e),i.pending+2<=i.pending_buf_size&&(N(i,255&e.adler),N(i,e.adler>>8&255),e.adler=0,i.status=E)):i.status=E),i.pending!==0){if(j(e),e.avail_out===0)return i.last_flush=-1,d}else if(e.avail_in===0&&ne(t)<=ne(n)&&t!==u)return A(e,-5);if(i.status===666&&e.avail_in!==0)return A(e,-5);if(e.avail_in!==0||i.lookahead!==0||t!==l&&i.status!==666){var m=i.strategy===2?function(e,t){for(var n;;){if(e.lookahead===0&&(ie(e),e.lookahead===0)){if(t===l)return D;break}if(e.match_length=0,n=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,n&&(M(e,!1),e.strm.avail_out===0))return D}return e.insert=0,t===u?(M(e,!0),e.strm.avail_out===0?k:te):e.last_lit&&(M(e,!1),e.strm.avail_out===0)?D:O}(i,t):i.strategy===3?function(e,t){for(var n,r,i,o,s=e.window;;){if(e.lookahead<=C){if(ie(e),e.lookahead<=C&&t===l)return D;if(e.lookahead===0)break}if(e.match_length=0,e.lookahead>=S&&0<e.strstart&&(r=s[i=e.strstart-1])===s[++i]&&r===s[++i]&&r===s[++i]){o=e.strstart+C;do;while(r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&r===s[++i]&&i<o);e.match_length=C-(o-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=S?(n=a._tr_tally(e,1,e.match_length-S),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(n=a._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),n&&(M(e,!1),e.strm.avail_out===0))return D}return e.insert=0,t===u?(M(e,!0),e.strm.avail_out===0?k:te):e.last_lit&&(M(e,!1),e.strm.avail_out===0)?D:O}(i,t):r[i.level].func(i,t);if(m!==k&&m!==te||(i.status=666),m===D||m===k)return e.avail_out===0&&(i.last_flush=-1),d;if(m===O&&(t===1?a._tr_align(i):t!==5&&(a._tr_stored_block(i,0,0,!1),t===3&&(re(i.head),i.lookahead===0&&(i.strstart=0,i.block_start=0,i.insert=0))),j(e),e.avail_out===0))return i.last_flush=-1,d}return t===u?i.wrap<=0?1:(i.wrap===2?(N(i,255&e.adler),N(i,e.adler>>8&255),N(i,e.adler>>16&255),N(i,e.adler>>24&255),N(i,255&e.total_in),N(i,e.total_in>>8&255),N(i,e.total_in>>16&255),N(i,e.total_in>>24&255)):(P(i,e.adler>>>16),P(i,65535&e.adler)),j(e),0<i.wrap&&(i.wrap=-i.wrap),i.pending===0?1:d):d},n.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==T&&t!==69&&t!==73&&t!==91&&t!==103&&t!==E&&t!==666?A(e,f):(e.state=null,t===E?A(e,-3):d):f},n.deflateSetDictionary=function(e,t){var n,r,a,s,c,l,u,p,m=t.length;if(!e||!e.state||(s=(n=e.state).wrap)===2||s===1&&n.status!==T||n.lookahead)return f;for(s===1&&(e.adler=o(e.adler,t,m,0)),n.wrap=0,m>=n.w_size&&(s===0&&(re(n.head),n.strstart=0,n.block_start=0,n.insert=0),p=new i.Buf8(n.w_size),i.arraySet(p,t,m-n.w_size,n.w_size,0),t=p,m=n.w_size),c=e.avail_in,l=e.next_in,u=e.input,e.avail_in=m,e.next_in=0,e.input=t,ie(n);n.lookahead>=S;){for(r=n.strstart,a=n.lookahead-(S-1);n.ins_h=(n.ins_h<<n.hash_shift^n.window[r+S-1])&n.hash_mask,n.prev[r&n.w_mask]=n.head[n.ins_h],n.head[n.ins_h]=r,r++,--a;);n.strstart=r,n.lookahead=S-1,ie(n)}return n.strstart+=n.lookahead,n.block_start=n.strstart,n.insert=n.lookahead,n.lookahead=0,n.match_length=n.prev_length=S-1,n.match_available=0,e.next_in=l,e.input=u,e.avail_in=c,n.wrap=s,d},n.deflateInfo=`pako deflate (from Nodeca project)`},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,n){t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name=``,this.comment=``,this.hcrc=0,this.done=!1}},{}],48:[function(e,t,n){t.exports=function(e,t){var n=e.state,r=e.next_in,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,ee,S,C,w=e.input,T;i=r+(e.avail_in-5),a=e.next_out,T=e.output,o=a-(t-e.avail_out),s=a+(e.avail_out-257),c=n.dmax,l=n.wsize,u=n.whave,d=n.wnext,f=n.window,p=n.hold,m=n.bits,h=n.lencode,g=n.distcode,_=(1<<n.lenbits)-1,v=(1<<n.distbits)-1;e:do for(m<15&&(p+=w[r++]<<m,m+=8,p+=w[r++]<<m,m+=8),y=h[p&_];;){if(p>>>=b=y>>>24,m-=b,(b=y>>>16&255)==0)T[a++]=65535&y;else{if(!(16&b)){if(!(64&b)){y=h[(65535&y)+(p&(1<<b)-1)];continue}if(32&b){n.mode=12;break e}e.msg=`invalid literal/length code`,n.mode=30;break e}for(x=65535&y,(b&=15)&&(m<b&&(p+=w[r++]<<m,m+=8),x+=p&(1<<b)-1,p>>>=b,m-=b),m<15&&(p+=w[r++]<<m,m+=8,p+=w[r++]<<m,m+=8),y=g[p&v];;){if(p>>>=b=y>>>24,m-=b,!(16&(b=y>>>16&255))){if(!(64&b)){y=g[(65535&y)+(p&(1<<b)-1)];continue}e.msg=`invalid distance code`,n.mode=30;break e}if(ee=65535&y,m<(b&=15)&&(p+=w[r++]<<m,(m+=8)<b&&(p+=w[r++]<<m,m+=8)),c<(ee+=p&(1<<b)-1)){e.msg=`invalid distance too far back`,n.mode=30;break e}if(p>>>=b,m-=b,(b=a-o)<ee){if(u<(b=ee-b)&&n.sane){e.msg=`invalid distance too far back`,n.mode=30;break e}if(C=f,(S=0)===d){if(S+=l-b,b<x){for(x-=b;T[a++]=f[S++],--b;);S=a-ee,C=T}}else if(d<b){if(S+=l+d-b,(b-=d)<x){for(x-=b;T[a++]=f[S++],--b;);if(S=0,d<x){for(x-=b=d;T[a++]=f[S++],--b;);S=a-ee,C=T}}}else if(S+=d-b,b<x){for(x-=b;T[a++]=f[S++],--b;);S=a-ee,C=T}for(;2<x;)T[a++]=C[S++],T[a++]=C[S++],T[a++]=C[S++],x-=3;x&&(T[a++]=C[S++],1<x&&(T[a++]=C[S++]))}else{for(S=a-ee;T[a++]=T[S++],T[a++]=T[S++],T[a++]=T[S++],2<(x-=3););x&&(T[a++]=T[S++],1<x&&(T[a++]=T[S++]))}break}}break}while(r<i&&a<s);r-=x=m>>3,p&=(1<<(m-=x<<3))-1,e.next_in=r,e.next_out=a,e.avail_in=r<i?i-r+5:5-(r-i),e.avail_out=a<s?s-a+257:257-(a-s),n.hold=p,n.bits=m}},{}],49:[function(e,t,n){var r=e(`../utils/common`),i=e(`./adler32`),a=e(`./crc32`),o=e(`./inffast`),s=e(`./inftrees`),c=1,l=2,u=0,d=-2,f=1,p=852,m=592;function h(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function g(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new r.Buf16(320),this.work=new r.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function _(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg=``,t.wrap&&(e.adler=1&t.wrap),t.mode=f,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new r.Buf32(p),t.distcode=t.distdyn=new r.Buf32(m),t.sane=1,t.back=-1,u):d}function v(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,_(e)):d}function y(e,t){var n,r;return e&&e.state?(r=e.state,t<0?(n=0,t=-t):(n=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?d:(r.window!==null&&r.wbits!==t&&(r.window=null),r.wrap=n,r.wbits=t,v(e))):d}function b(e,t){var n,r;return e?(r=new g,(e.state=r).window=null,(n=y(e,t))!==u&&(e.state=null),n):d}var x,ee,S=!0;function C(e){if(S){var t;for(x=new r.Buf32(512),ee=new r.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(s(c,e.lens,0,288,x,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;s(l,e.lens,0,32,ee,0,e.work,{bits:5}),S=!1}e.lencode=x,e.lenbits=9,e.distcode=ee,e.distbits=5}function w(e,t,n,i){var a,o=e.state;return o.window===null&&(o.wsize=1<<o.wbits,o.wnext=0,o.whave=0,o.window=new r.Buf8(o.wsize)),i>=o.wsize?(r.arraySet(o.window,t,n-o.wsize,o.wsize,0),o.wnext=0,o.whave=o.wsize):(i<(a=o.wsize-o.wnext)&&(a=i),r.arraySet(o.window,t,n-i,a,o.wnext),(i-=a)?(r.arraySet(o.window,t,n-i,i,0),o.wnext=i,o.whave=o.wsize):(o.wnext+=a,o.wnext===o.wsize&&(o.wnext=0),o.whave<o.wsize&&(o.whave+=a))),0}n.inflateReset=v,n.inflateReset2=y,n.inflateResetKeep=_,n.inflateInit=function(e){return b(e,15)},n.inflateInit2=b,n.inflate=function(e,t){var n,p,m,g,_,v,y,b,x,ee,S,T,E,D,O,k,te,A,ne,re,j,M,N,P,F=0,ie=new r.Buf8(4),I=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&e.avail_in!==0)return d;(n=e.state).mode===12&&(n.mode=13),_=e.next_out,m=e.output,y=e.avail_out,g=e.next_in,p=e.input,v=e.avail_in,b=n.hold,x=n.bits,ee=v,S=y,M=u;e:for(;;)switch(n.mode){case f:if(n.wrap===0){n.mode=13;break}for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(2&n.wrap&&b===35615){ie[n.check=0]=255&b,ie[1]=b>>>8&255,n.check=a(n.check,ie,2,0),x=b=0,n.mode=2;break}if(n.flags=0,n.head&&(n.head.done=!1),!(1&n.wrap)||(((255&b)<<8)+(b>>8))%31){e.msg=`incorrect header check`,n.mode=30;break}if((15&b)!=8){e.msg=`unknown compression method`,n.mode=30;break}if(x-=4,j=8+(15&(b>>>=4)),n.wbits===0)n.wbits=j;else if(j>n.wbits){e.msg=`invalid window size`,n.mode=30;break}n.dmax=1<<j,e.adler=n.check=1,n.mode=512&b?10:12,x=b=0;break;case 2:for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(n.flags=b,(255&n.flags)!=8){e.msg=`unknown compression method`,n.mode=30;break}if(57344&n.flags){e.msg=`unknown header flags set`,n.mode=30;break}n.head&&(n.head.text=b>>8&1),512&n.flags&&(ie[0]=255&b,ie[1]=b>>>8&255,n.check=a(n.check,ie,2,0)),x=b=0,n.mode=3;case 3:for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.head&&(n.head.time=b),512&n.flags&&(ie[0]=255&b,ie[1]=b>>>8&255,ie[2]=b>>>16&255,ie[3]=b>>>24&255,n.check=a(n.check,ie,4,0)),x=b=0,n.mode=4;case 4:for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.head&&(n.head.xflags=255&b,n.head.os=b>>8),512&n.flags&&(ie[0]=255&b,ie[1]=b>>>8&255,n.check=a(n.check,ie,2,0)),x=b=0,n.mode=5;case 5:if(1024&n.flags){for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.length=b,n.head&&(n.head.extra_len=b),512&n.flags&&(ie[0]=255&b,ie[1]=b>>>8&255,n.check=a(n.check,ie,2,0)),x=b=0}else n.head&&(n.head.extra=null);n.mode=6;case 6:if(1024&n.flags&&(v<(T=n.length)&&(T=v),T&&(n.head&&(j=n.head.extra_len-n.length,n.head.extra||(n.head.extra=Array(n.head.extra_len)),r.arraySet(n.head.extra,p,g,T,j)),512&n.flags&&(n.check=a(n.check,p,T,g)),v-=T,g+=T,n.length-=T),n.length))break e;n.length=0,n.mode=7;case 7:if(2048&n.flags){if(v===0)break e;for(T=0;j=p[g+T++],n.head&&j&&n.length<65536&&(n.head.name+=String.fromCharCode(j)),j&&T<v;);if(512&n.flags&&(n.check=a(n.check,p,T,g)),v-=T,g+=T,j)break e}else n.head&&(n.head.name=null);n.length=0,n.mode=8;case 8:if(4096&n.flags){if(v===0)break e;for(T=0;j=p[g+T++],n.head&&j&&n.length<65536&&(n.head.comment+=String.fromCharCode(j)),j&&T<v;);if(512&n.flags&&(n.check=a(n.check,p,T,g)),v-=T,g+=T,j)break e}else n.head&&(n.head.comment=null);n.mode=9;case 9:if(512&n.flags){for(;x<16;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b!==(65535&n.check)){e.msg=`header crc mismatch`,n.mode=30;break}x=b=0}n.head&&(n.head.hcrc=n.flags>>9&1,n.head.done=!0),e.adler=n.check=0,n.mode=12;break;case 10:for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}e.adler=n.check=h(b),x=b=0,n.mode=11;case 11:if(n.havedict===0)return e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,2;e.adler=n.check=1,n.mode=12;case 12:if(t===5||t===6)break e;case 13:if(n.last){b>>>=7&x,x-=7&x,n.mode=27;break}for(;x<3;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}switch(n.last=1&b,--x,3&(b>>>=1)){case 0:n.mode=14;break;case 1:if(C(n),n.mode=20,t!==6)break;b>>>=2,x-=2;break e;case 2:n.mode=17;break;case 3:e.msg=`invalid block type`,n.mode=30}b>>>=2,x-=2;break;case 14:for(b>>>=7&x,x-=7&x;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if((65535&b)!=(b>>>16^65535)){e.msg=`invalid stored block lengths`,n.mode=30;break}if(n.length=65535&b,x=b=0,n.mode=15,t===6)break e;case 15:n.mode=16;case 16:if(T=n.length){if(v<T&&(T=v),y<T&&(T=y),T===0)break e;r.arraySet(m,p,g,T,_),v-=T,g+=T,y-=T,_+=T,n.length-=T;break}n.mode=12;break;case 17:for(;x<14;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(n.nlen=257+(31&b),b>>>=5,x-=5,n.ndist=1+(31&b),b>>>=5,x-=5,n.ncode=4+(15&b),b>>>=4,x-=4,286<n.nlen||30<n.ndist){e.msg=`too many length or distance symbols`,n.mode=30;break}n.have=0,n.mode=18;case 18:for(;n.have<n.ncode;){for(;x<3;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.lens[I[n.have++]]=7&b,b>>>=3,x-=3}for(;n.have<19;)n.lens[I[n.have++]]=0;if(n.lencode=n.lendyn,n.lenbits=7,N={bits:n.lenbits},M=s(0,n.lens,0,19,n.lencode,0,n.work,N),n.lenbits=N.bits,M){e.msg=`invalid code lengths set`,n.mode=30;break}n.have=0,n.mode=19;case 19:for(;n.have<n.nlen+n.ndist;){for(;k=(F=n.lencode[b&(1<<n.lenbits)-1])>>>16&255,te=65535&F,!((O=F>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(te<16)b>>>=O,x-=O,n.lens[n.have++]=te;else{if(te===16){for(P=O+2;x<P;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b>>>=O,x-=O,n.have===0){e.msg=`invalid bit length repeat`,n.mode=30;break}j=n.lens[n.have-1],T=3+(3&b),b>>>=2,x-=2}else if(te===17){for(P=O+3;x<P;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}x-=O,j=0,T=3+(7&(b>>>=O)),b>>>=3,x-=3}else{for(P=O+7;x<P;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}x-=O,j=0,T=11+(127&(b>>>=O)),b>>>=7,x-=7}if(n.have+T>n.nlen+n.ndist){e.msg=`invalid bit length repeat`,n.mode=30;break}for(;T--;)n.lens[n.have++]=j}}if(n.mode===30)break;if(n.lens[256]===0){e.msg=`invalid code -- missing end-of-block`,n.mode=30;break}if(n.lenbits=9,N={bits:n.lenbits},M=s(c,n.lens,0,n.nlen,n.lencode,0,n.work,N),n.lenbits=N.bits,M){e.msg=`invalid literal/lengths set`,n.mode=30;break}if(n.distbits=6,n.distcode=n.distdyn,N={bits:n.distbits},M=s(l,n.lens,n.nlen,n.ndist,n.distcode,0,n.work,N),n.distbits=N.bits,M){e.msg=`invalid distances set`,n.mode=30;break}if(n.mode=20,t===6)break e;case 20:n.mode=21;case 21:if(6<=v&&258<=y){e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,o(e,S),_=e.next_out,m=e.output,y=e.avail_out,g=e.next_in,p=e.input,v=e.avail_in,b=n.hold,x=n.bits,n.mode===12&&(n.back=-1);break}for(n.back=0;k=(F=n.lencode[b&(1<<n.lenbits)-1])>>>16&255,te=65535&F,!((O=F>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(k&&!(240&k)){for(A=O,ne=k,re=te;k=(F=n.lencode[re+((b&(1<<A+ne)-1)>>A)])>>>16&255,te=65535&F,!(A+(O=F>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}b>>>=A,x-=A,n.back+=A}if(b>>>=O,x-=O,n.back+=O,n.length=te,k===0){n.mode=26;break}if(32&k){n.back=-1,n.mode=12;break}if(64&k){e.msg=`invalid literal/length code`,n.mode=30;break}n.extra=15&k,n.mode=22;case 22:if(n.extra){for(P=n.extra;x<P;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.length+=b&(1<<n.extra)-1,b>>>=n.extra,x-=n.extra,n.back+=n.extra}n.was=n.length,n.mode=23;case 23:for(;k=(F=n.distcode[b&(1<<n.distbits)-1])>>>16&255,te=65535&F,!((O=F>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(!(240&k)){for(A=O,ne=k,re=te;k=(F=n.distcode[re+((b&(1<<A+ne)-1)>>A)])>>>16&255,te=65535&F,!(A+(O=F>>>24)<=x);){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}b>>>=A,x-=A,n.back+=A}if(b>>>=O,x-=O,n.back+=O,64&k){e.msg=`invalid distance code`,n.mode=30;break}n.offset=te,n.extra=15&k,n.mode=24;case 24:if(n.extra){for(P=n.extra;x<P;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}n.offset+=b&(1<<n.extra)-1,b>>>=n.extra,x-=n.extra,n.back+=n.extra}if(n.offset>n.dmax){e.msg=`invalid distance too far back`,n.mode=30;break}n.mode=25;case 25:if(y===0)break e;if(T=S-y,n.offset>T){if((T=n.offset-T)>n.whave&&n.sane){e.msg=`invalid distance too far back`,n.mode=30;break}E=T>n.wnext?(T-=n.wnext,n.wsize-T):n.wnext-T,T>n.length&&(T=n.length),D=n.window}else D=m,E=_-n.offset,T=n.length;for(y<T&&(T=y),y-=T,n.length-=T;m[_++]=D[E++],--T;);n.length===0&&(n.mode=21);break;case 26:if(y===0)break e;m[_++]=n.length,y--,n.mode=21;break;case 27:if(n.wrap){for(;x<32;){if(v===0)break e;v--,b|=p[g++]<<x,x+=8}if(S-=y,e.total_out+=S,n.total+=S,S&&(e.adler=n.check=n.flags?a(n.check,m,S,_-S):i(n.check,m,S,_-S)),S=y,(n.flags?b:h(b))!==n.check){e.msg=`incorrect data check`,n.mode=30;break}x=b=0}n.mode=28;case 28:if(n.wrap&&n.flags){for(;x<32;){if(v===0)break e;v--,b+=p[g++]<<x,x+=8}if(b!==(0|n.total)){e.msg=`incorrect length check`,n.mode=30;break}x=b=0}n.mode=29;case 29:M=1;break e;case 30:M=-3;break e;case 31:return-4;default:return d}return e.next_out=_,e.avail_out=y,e.next_in=g,e.avail_in=v,n.hold=b,n.bits=x,(n.wsize||S!==e.avail_out&&n.mode<30&&(n.mode<27||t!==4))&&w(e,e.output,e.next_out,S-e.avail_out)?(n.mode=31,-4):(ee-=e.avail_in,S-=e.avail_out,e.total_in+=ee,e.total_out+=S,n.total+=S,n.wrap&&S&&(e.adler=n.check=n.flags?a(n.check,m,S,e.next_out-S):i(n.check,m,S,e.next_out-S)),e.data_type=n.bits+(n.last?64:0)+(n.mode===12?128:0)+(n.mode===20||n.mode===15?256:0),(ee==0&&S===0||t===4)&&M===u&&(M=-5),M)},n.inflateEnd=function(e){if(!e||!e.state)return d;var t=e.state;return t.window&&=null,e.state=null,u},n.inflateGetHeader=function(e,t){var n;return e&&e.state&&2&(n=e.state).wrap?((n.head=t).done=!1,u):d},n.inflateSetDictionary=function(e,t){var n,r=t.length;return e&&e.state?(n=e.state).wrap!==0&&n.mode!==11?d:n.mode===11&&i(1,t,r,0)!==n.check?-3:w(e,t,r,r)?(n.mode=31,-4):(n.havedict=1,u):d},n.inflateInfo=`pako inflate (from Nodeca project)`},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,n){var r=e(`../utils/common`),i=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],a=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],o=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],s=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,n,c,l,u,d,f){var p,m,h,g,_,v,y,b,x,ee=f.bits,S=0,C=0,w=0,T=0,E=0,D=0,O=0,k=0,te=0,A=0,ne=null,re=0,j=new r.Buf16(16),M=new r.Buf16(16),N=null,P=0;for(S=0;S<=15;S++)j[S]=0;for(C=0;C<c;C++)j[t[n+C]]++;for(E=ee,T=15;1<=T&&j[T]===0;T--);if(T<E&&(E=T),T===0)return l[u++]=20971520,l[u++]=20971520,f.bits=1,0;for(w=1;w<T&&j[w]===0;w++);for(E<w&&(E=w),S=k=1;S<=15;S++)if(k<<=1,(k-=j[S])<0)return-1;if(0<k&&(e===0||T!==1))return-1;for(M[1]=0,S=1;S<15;S++)M[S+1]=M[S]+j[S];for(C=0;C<c;C++)t[n+C]!==0&&(d[M[t[n+C]]++]=C);if(v=e===0?(ne=N=d,19):e===1?(ne=i,re-=257,N=a,P-=257,256):(ne=o,N=s,-1),S=w,_=u,O=C=A=0,h=-1,g=(te=1<<(D=E))-1,e===1&&852<te||e===2&&592<te)return 1;for(;;){for(y=S-O,x=d[C]<v?(b=0,d[C]):d[C]>v?(b=N[P+d[C]],ne[re+d[C]]):(b=96,0),p=1<<S-O,w=m=1<<D;l[_+(A>>O)+(m-=p)]=y<<24|b<<16|x,m!==0;);for(p=1<<S-1;A&p;)p>>=1;if(p===0?A=0:(A&=p-1,A+=p),C++,--j[S]==0){if(S===T)break;S=t[n+d[C]]}if(E<S&&(A&g)!==h){for(O===0&&(O=E),_+=w,k=1<<(D=S-O);D+O<T&&!((k-=j[D+O])<=0);)D++,k<<=1;if(te+=1<<D,e===1&&852<te||e===2&&592<te)return 1;l[h=A&g]=E<<24|D<<16|_-u}}return A!==0&&(l[_+A]=S-O<<24|4194304),f.bits=E,0}},{"../utils/common":41}],51:[function(e,t,n){t.exports={2:`need dictionary`,1:`stream end`,0:``,"-1":`file error`,"-2":`stream error`,"-3":`data error`,"-4":`insufficient memory`,"-5":`buffer error`,"-6":`incompatible version`}},{}],52:[function(e,t,n){var r=e(`../utils/common`),i=0,a=1;function o(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,c=29,l=256,u=l+1+c,d=30,f=19,p=2*u+1,m=15,h=16,g=7,_=256,v=16,y=17,b=18,x=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],ee=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],S=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],C=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],w=Array(2*(u+2));o(w);var T=Array(2*d);o(T);var E=Array(512);o(E);var D=Array(256);o(D);var O=Array(c);o(O);var k,te,A,ne=Array(d);function re(e,t,n,r,i){this.static_tree=e,this.extra_bits=t,this.extra_base=n,this.elems=r,this.max_length=i,this.has_stree=e&&e.length}function j(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function M(e){return e<256?E[e]:E[256+(e>>>7)]}function N(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function P(e,t,n){e.bi_valid>h-n?(e.bi_buf|=t<<e.bi_valid&65535,N(e,e.bi_buf),e.bi_buf=t>>h-e.bi_valid,e.bi_valid+=n-h):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=n)}function F(e,t,n){P(e,n[2*t],n[2*t+1])}function ie(e,t){for(var n=0;n|=1&e,e>>>=1,n<<=1,0<--t;);return n>>>1}function I(e,t,n){var r,i,a=Array(m+1),o=0;for(r=1;r<=m;r++)a[r]=o=o+n[r-1]<<1;for(i=0;i<=t;i++){var s=e[2*i+1];s!==0&&(e[2*i]=ie(a[s]++,s))}}function ae(e){for(var t=0;t<u;t++)e.dyn_ltree[2*t]=0;for(t=0;t<d;t++)e.dyn_dtree[2*t]=0;for(t=0;t<f;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*_]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function oe(e){8<e.bi_valid?N(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function L(e,t,n,r){var i=2*t,a=2*n;return e[i]<e[a]||e[i]===e[a]&&r[t]<=r[n]}function se(e,t,n){for(var r=e.heap[n],i=n<<1;i<=e.heap_len&&(i<e.heap_len&&L(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!L(t,r,e.heap[i],e.depth));)e.heap[n]=e.heap[i],n=i,i<<=1;e.heap[n]=r}function ce(e,t,n){var r,i,a,o,s=0;if(e.last_lit!==0)for(;r=e.pending_buf[e.d_buf+2*s]<<8|e.pending_buf[e.d_buf+2*s+1],i=e.pending_buf[e.l_buf+s],s++,r===0?F(e,i,t):(F(e,(a=D[i])+l+1,t),(o=x[a])!==0&&P(e,i-=O[a],o),F(e,a=M(--r),n),(o=ee[a])!==0&&P(e,r-=ne[a],o)),s<e.last_lit;);F(e,_,t)}function le(e,t){var n,r,i,a=t.dyn_tree,o=t.stat_desc.static_tree,s=t.stat_desc.has_stree,c=t.stat_desc.elems,l=-1;for(e.heap_len=0,e.heap_max=p,n=0;n<c;n++)a[2*n]===0?a[2*n+1]=0:(e.heap[++e.heap_len]=l=n,e.depth[n]=0);for(;e.heap_len<2;)a[2*(i=e.heap[++e.heap_len]=l<2?++l:0)]=1,e.depth[i]=0,e.opt_len--,s&&(e.static_len-=o[2*i+1]);for(t.max_code=l,n=e.heap_len>>1;1<=n;n--)se(e,a,n);for(i=c;n=e.heap[1],e.heap[1]=e.heap[e.heap_len--],se(e,a,1),r=e.heap[1],e.heap[--e.heap_max]=n,e.heap[--e.heap_max]=r,a[2*i]=a[2*n]+a[2*r],e.depth[i]=(e.depth[n]>=e.depth[r]?e.depth[n]:e.depth[r])+1,a[2*n+1]=a[2*r+1]=i,e.heap[1]=i++,se(e,a,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var n,r,i,a,o,s,c=t.dyn_tree,l=t.max_code,u=t.stat_desc.static_tree,d=t.stat_desc.has_stree,f=t.stat_desc.extra_bits,h=t.stat_desc.extra_base,g=t.stat_desc.max_length,_=0;for(a=0;a<=m;a++)e.bl_count[a]=0;for(c[2*e.heap[e.heap_max]+1]=0,n=e.heap_max+1;n<p;n++)g<(a=c[2*c[2*(r=e.heap[n])+1]+1]+1)&&(a=g,_++),c[2*r+1]=a,l<r||(e.bl_count[a]++,o=0,h<=r&&(o=f[r-h]),s=c[2*r],e.opt_len+=s*(a+o),d&&(e.static_len+=s*(u[2*r+1]+o)));if(_!==0){do{for(a=g-1;e.bl_count[a]===0;)a--;e.bl_count[a]--,e.bl_count[a+1]+=2,e.bl_count[g]--,_-=2}while(0<_);for(a=g;a!==0;a--)for(r=e.bl_count[a];r!==0;)l<(i=e.heap[--n])||(c[2*i+1]!==a&&(e.opt_len+=(a-c[2*i+1])*c[2*i],c[2*i+1]=a),r--)}}(e,t),I(a,l,e.bl_count)}function ue(e,t,n){var r,i,a=-1,o=t[1],s=0,c=7,l=4;for(o===0&&(c=138,l=3),t[2*(n+1)+1]=65535,r=0;r<=n;r++)i=o,o=t[2*(r+1)+1],++s<c&&i===o||(s<l?e.bl_tree[2*i]+=s:i===0?s<=10?e.bl_tree[2*y]++:e.bl_tree[2*b]++:(i!==a&&e.bl_tree[2*i]++,e.bl_tree[2*v]++),a=i,l=(s=0)===o?(c=138,3):i===o?(c=6,3):(c=7,4))}function de(e,t,n){var r,i,a=-1,o=t[1],s=0,c=7,l=4;for(o===0&&(c=138,l=3),r=0;r<=n;r++)if(i=o,o=t[2*(r+1)+1],!(++s<c&&i===o)){if(s<l)for(;F(e,i,e.bl_tree),--s!=0;);else i===0?s<=10?(F(e,y,e.bl_tree),P(e,s-3,3)):(F(e,b,e.bl_tree),P(e,s-11,7)):(i!==a&&(F(e,i,e.bl_tree),s--),F(e,v,e.bl_tree),P(e,s-3,2));a=i,l=(s=0)===o?(c=138,3):i===o?(c=6,3):(c=7,4)}}o(ne);var fe=!1;function pe(e,t,n,i){P(e,(s<<1)+ +!!i,3),function(e,t,n,i){oe(e),N(e,n),N(e,~n),r.arraySet(e.pending_buf,e.window,t,n,e.pending),e.pending+=n}(e,t,n,!0)}n._tr_init=function(e){fe||=(function(){var e,t,n,r,i,a=Array(m+1);for(r=n=0;r<c-1;r++)for(O[r]=n,e=0;e<1<<x[r];e++)D[n++]=r;for(D[n-1]=r,r=i=0;r<16;r++)for(ne[r]=i,e=0;e<1<<ee[r];e++)E[i++]=r;for(i>>=7;r<d;r++)for(ne[r]=i<<7,e=0;e<1<<ee[r]-7;e++)E[256+i++]=r;for(t=0;t<=m;t++)a[t]=0;for(e=0;e<=143;)w[2*e+1]=8,e++,a[8]++;for(;e<=255;)w[2*e+1]=9,e++,a[9]++;for(;e<=279;)w[2*e+1]=7,e++,a[7]++;for(;e<=287;)w[2*e+1]=8,e++,a[8]++;for(I(w,u+1,a),e=0;e<d;e++)T[2*e+1]=5,T[2*e]=ie(e,5);k=new re(w,x,l+1,u,m),te=new re(T,ee,0,d,m),A=new re([],S,0,f,g)}(),!0),e.l_desc=new j(e.dyn_ltree,k),e.d_desc=new j(e.dyn_dtree,te),e.bl_desc=new j(e.bl_tree,A),e.bi_buf=0,e.bi_valid=0,ae(e)},n._tr_stored_block=pe,n._tr_flush_block=function(e,t,n,r){var o,s,c=0;0<e.level?(e.strm.data_type===2&&(e.strm.data_type=function(e){var t,n=0xf3ffc07f;for(t=0;t<=31;t++,n>>>=1)if(1&n&&e.dyn_ltree[2*t]!==0)return i;if(e.dyn_ltree[18]!==0||e.dyn_ltree[20]!==0||e.dyn_ltree[26]!==0)return a;for(t=32;t<l;t++)if(e.dyn_ltree[2*t]!==0)return a;return i}(e)),le(e,e.l_desc),le(e,e.d_desc),c=function(e){var t;for(ue(e,e.dyn_ltree,e.l_desc.max_code),ue(e,e.dyn_dtree,e.d_desc.max_code),le(e,e.bl_desc),t=f-1;3<=t&&e.bl_tree[2*C[t]+1]===0;t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),o=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=o&&(o=s)):o=s=n+5,n+4<=o&&t!==-1?pe(e,t,n,r):e.strategy===4||s===o?(P(e,2+ +!!r,3),ce(e,w,T)):(P(e,4+ +!!r,3),function(e,t,n,r){var i;for(P(e,t-257,5),P(e,n-1,5),P(e,r-4,4),i=0;i<r;i++)P(e,e.bl_tree[2*C[i]+1],3);de(e,e.dyn_ltree,t-1),de(e,e.dyn_dtree,n-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,c+1),ce(e,e.dyn_ltree,e.dyn_dtree)),ae(e),r&&oe(e)},n._tr_tally=function(e,t,n){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&n,e.last_lit++,t===0?e.dyn_ltree[2*n]++:(e.matches++,t--,e.dyn_ltree[2*(D[n]+l+1)]++,e.dyn_dtree[2*M(t)]++),e.last_lit===e.lit_bufsize-1},n._tr_align=function(e){P(e,2,3),F(e,_,w),function(e){e.bi_valid===16?(N(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,n){t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg=``,this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,n){(function(e){(function(e,t){if(!e.setImmediate){var n,r,i,a,o=1,s={},c=!1,l=e.document,u=Object.getPrototypeOf&&Object.getPrototypeOf(e);u=u&&u.setTimeout?u:e,n={}.toString.call(e.process)===`[object process]`?function(e){process.nextTick(function(){f(e)})}:function(){if(e.postMessage&&!e.importScripts){var t=!0,n=e.onmessage;return e.onmessage=function(){t=!1},e.postMessage(``,`*`),e.onmessage=n,t}}()?(a=`setImmediate$`+Math.random()+`$`,e.addEventListener?e.addEventListener(`message`,p,!1):e.attachEvent(`onmessage`,p),function(t){e.postMessage(a+t,`*`)}):e.MessageChannel?((i=new MessageChannel).port1.onmessage=function(e){f(e.data)},function(e){i.port2.postMessage(e)}):l&&`onreadystatechange`in l.createElement(`script`)?(r=l.documentElement,function(e){var t=l.createElement(`script`);t.onreadystatechange=function(){f(e),t.onreadystatechange=null,r.removeChild(t),t=null},r.appendChild(t)}):function(e){setTimeout(f,0,e)},u.setImmediate=function(e){typeof e!=`function`&&(e=Function(``+e));for(var t=Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];return s[o]={callback:e,args:t},n(o),o++},u.clearImmediate=d}function d(e){delete s[e]}function f(e){if(c)setTimeout(f,0,e);else{var n=s[e];if(n){c=!0;try{(function(e){var n=e.callback,r=e.args;switch(r.length){case 0:n();break;case 1:n(r[0]);break;case 2:n(r[0],r[1]);break;case 3:n(r[0],r[1],r[2]);break;default:n.apply(t,r)}})(n)}finally{d(e),c=!1}}}}function p(t){t.source===e&&typeof t.data==`string`&&t.data.indexOf(a)===0&&f(+t.data.slice(a.length))}})(typeof self>`u`?e===void 0?this:e:self)}).call(this,typeof global<`u`?global:typeof self<`u`?self:typeof window<`u`?window:{})},{}]},{},[10])(10)})})),y=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),b=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),x=e=>{let t=b(e);return t.charAt(0).toUpperCase()+t.slice(1)},ee=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),S=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0},C={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},w=p(),T=w.forwardRef(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>w.createElement(`svg`,{ref:c,...C,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:ee(`lucide`,i),...!a&&!S(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>w.createElement(e,t)),...Array.isArray(a)?a:[a]])),E=(e,t)=>{let n=w.forwardRef(({className:n,...r},i)=>w.createElement(T,{ref:i,iconNode:t,className:ee(`lucide-${y(x(e))}`,`lucide-${e}`,n),...r}));return n.displayName=x(e),n},D=E(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),O=E(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),k=E(`folder-archive`,[[`circle`,{cx:`15`,cy:`19`,r:`2`,key:`u2pros`}],[`path`,{d:`M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1`,key:`1jj40k`}],[`path`,{d:`M15 11v-1`,key:`cntcp`}],[`path`,{d:`M15 17v-2`,key:`1279jj`}]]),te=_(),A=c(v(),1),ne=new URL(`icon48.png`,import.meta.url).href,re=o((e=>{(function(){function t(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===D?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case g:return`Fragment`;case v:return`Profiler`;case _:return`StrictMode`;case ee:return`Suspense`;case S:return`SuspenseList`;case T:return`Activity`;case E:return`ViewTransition`}if(typeof e==`object`)switch(typeof e.tag==`number`&&console.error(`Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue.`),e.$$typeof){case h:return`Portal`;case b:return e.displayName||`Context`;case y:return(e._context.displayName||`Context`)+`.Consumer`;case x:var n=e.render;return e=e.displayName,e||=(e=n.displayName||n.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case C:return(n=e.displayName||null)===null?t(e.type)||`Memo`:n;case w:n=e._payload,e=e._init;try{return t(e(n))}catch{}}return null}function n(e){return``+e}function r(e){try{n(e);var t=!1}catch{t=!0}if(t){t=console;var r=t.error,i=typeof Symbol==`function`&&Symbol.toStringTag&&e[Symbol.toStringTag]||e.constructor.name||`Object`;return r.call(t,`The provided key is an unsupported type %s. This value must be coerced to a string before using it here.`,i),n(e)}}function i(e){if(e===g)return`<>`;if(typeof e==`object`&&e&&e.$$typeof===w)return`<...>`;try{var n=t(e);return n?`<`+n+`>`:`<...>`}catch{return`<...>`}}function a(){return Error(`react-stack-top-frame`)}function o(e){if(k.call(e,`key`)){var t=Object.getOwnPropertyDescriptor(e,`key`).get;if(t&&t.isReactWarning)return!1}return e.key!==void 0}function s(){var e=t(this.type);return re[e]||(re[e]=!0,console.error(`Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.`)),(e=this.props.ref)===void 0?null:e}function c(e,t,n,r,i,a){var o=n.ref;return e={$$typeof:m,type:e,key:t,props:n,_owner:r},(o===void 0?null:o)===null?Object.defineProperty(e,"ref",{enumerable:!1,value:null}):Object.defineProperty(e,"ref",{enumerable:!1,get:s}),e._store={},Object.defineProperty(e._store,"validated",{configurable:!1,enumerable:!1,writable:!0,value:0}),Object.defineProperty(e,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),Object.defineProperty(e,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:i}),Object.defineProperty(e,"_debugTask",{configurable:!1,enumerable:!1,writable:!0,value:a}),Object.freeze&&(Object.freeze(e.props),Object.freeze(e)),e}function l(e,n,i,a,s,l){var d=n.children;if(d!==void 0){if(a){if(te(d)){for(a=0;a<d.length;a++)u(d[a]);Object.freeze&&Object.freeze(d)}else console.error(`React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.`)}else u(d)}if(k.call(n,`key`)){d=t(e);var f=Object.keys(n).filter(function(e){return e!==`key`});a=0<f.length?`{key: someKey, `+f.join(`: ..., `)+`: ...}`:`{key: someKey}`,N[d+a]||(f=0<f.length?`{`+f.join(`: ..., `)+`: ...}`:`{}`,console.error(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,a,d,f,d),N[d+a]=!0)}if(d=null,i!==void 0&&(r(i),d=``+i),o(n)&&(r(n.key),d=``+n.key),`key`in n)for(var p in i={},n)p!==`key`&&(i[p]=n[p]);else i=n;return d&&function(e,t){function n(){ne||(ne=!0,console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",t))}n.isReactWarning=!0,Object.defineProperty(e,"key",{get:n,configurable:!0})}(i,typeof e==`function`?e.displayName||e.name||`Unknown`:e),c(e,d,i,function(){var e=O.A;return e===null?null:e.getOwner()}(),s,l)}function u(e){d(e)?e._store&&(e._store.validated=1):typeof e==`object`&&e&&e.$$typeof===w&&(e._payload.status===`fulfilled`?d(e._payload.value)&&e._payload.value._store&&(e._payload.value._store.validated=1):e._store&&(e._store.validated=1))}function d(e){return typeof e==`object`&&!!e&&e.$$typeof===m}var f=p(),m=Symbol.for(`react.transitional.element`),h=Symbol.for(`react.portal`),g=Symbol.for(`react.fragment`),_=Symbol.for(`react.strict_mode`),v=Symbol.for(`react.profiler`),y=Symbol.for(`react.consumer`),b=Symbol.for(`react.context`),x=Symbol.for(`react.forward_ref`),ee=Symbol.for(`react.suspense`),S=Symbol.for(`react.suspense_list`),C=Symbol.for(`react.memo`),w=Symbol.for(`react.lazy`),T=Symbol.for(`react.activity`),E=Symbol.for(`react.view_transition`),D=Symbol.for(`react.client.reference`),O=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=Object.prototype.hasOwnProperty,te=Array.isArray,A=console.createTask?console.createTask:function(){return null};f={react_stack_bottom_frame:function(e){return e()}};var ne,re={},j=f.react_stack_bottom_frame.bind(f,a)(),M=A(i(a)),N={};e.Fragment=g,e.jsxDEV=function(e,t,n,r){var a=1e4>O.recentlyCreatedOwnerStacks++;if(a){var o=Error.stackTraceLimit;Error.stackTraceLimit=10;var s=Error(`react-stack-top-frame`);Error.stackTraceLimit=o}else s=j;return l(e,t,n,r,s,a?A(i(e)):M)}})()})),j=o(((e,t)=>{t.exports=re()}))(),M=`/app/applet/src/components/ExtensionPreview.tsx`,N=[{key:`/alex.rivera`,name:`Alex Rivera`,mutuals:0},{key:`/samira.patel`,name:`Samira Patel`,mutuals:1},{key:`/jordan.kim`,name:`Jordan Kim`,mutuals:3},{key:`/chris.taylor`,name:`Chris Taylor`,mutuals:0},{key:`/maya.lin`,name:`Maya Lin`,mutuals:14},{key:`/devon.brooks`,name:`Devon Brooks`,mutuals:4}],P=[{key:`/nadia.hassan`,name:`Nadia Hassan`,mutuals:0},{key:`/liam.carter`,name:`Liam Carter`,mutuals:2},{key:`/priya.nair`,name:`Priya Nair`,mutuals:9}];function F(){return new Date().toTimeString().slice(0,8)}function ie(){return new Date().toISOString().slice(0,10)}function I(){let[e,t]=w.useState(!0),[n,r]=w.useState(`zero`),[i,a]=w.useState(5),[o,s]=w.useState(10),[c,l]=w.useState(2),[u,d]=w.useState(10),[f,p]=w.useState(50),[m,h]=w.useState(3),[g,_]=w.useState(!0),[v,y]=w.useState(!0),[b,x]=w.useState(!0),[ee,S]=w.useState(`until_matches`),[C,T]=w.useState(50),[E,D]=w.useState(10),[O,k]=w.useState(!1),[te,A]=w.useState(!1),[re,I]=w.useState(N),[ae,oe]=w.useState([]),[L,se]=w.useState(new Set),[ce,le]=w.useState([{key:`/maya.lin`,name:`Maya Lin`,mutuals:14,addedAt:ie()}]),[ue,de]=w.useState(``),[fe,pe]=w.useState(0),[me,he]=w.useState([]),[ge,R]=w.useState(!1),[_e,ve]=w.useState(`Idle`),[ye,be]=w.useState(`log`),[xe,Se]=w.useState([{text:`[${F()}] Preview ready. Scan friends, choose who to remove or exclude, then Start.`,level:`info`}]),z=w.useRef(!1),Ce=w.useRef(null);w.useEffect(()=>{Ce.current&&(ye===`log`||ye===`removed`)&&(Ce.current.scrollTop=Ce.current.scrollHeight)},[xe,me,ye]);function we(){A(!0),window.setTimeout(()=>A(!1),1200)}function Te(e,t=`info`){Se(n=>[...n.slice(-120),{text:`[${F()}] ${e}`,level:t}])}function Ee(t=re,r=me,a=ce){let o=new Set(r.map(e=>e.key)),s=0,c=0,l=t.filter(e=>{var t=e.mutuals;return(n===`less_than`?t<i:t===0)?function(e,t){let n=e.name.trim().toLowerCase();return t.some(t=>t.key&&t.key===e.key||t.name.trim().toLowerCase()===n)}(e,a)?(c+=1,!1):g&&o.has(e.key)?(s+=1,!1):!0:!1});oe(l),se(new Set(l.map(e=>e.key)));let u=n===`less_than`?`< ${i} mutuals`:`0 mutuals`,d=[];c>0&&d.push(`${c} excluded skipped`),s>0&&d.push(`${s} already removed skipped`);let f=d.length>0?` (${d.join(`, `)})`:``;Te(`Scan: ${t.length} loaded, ${l.length} selected (${u})${f}.`);for(let t of l){let r=`${t.mutuals} mutual${t.mutuals===1?``:`s`}`,a=n===`less_than`?`< ${i}`:`= 0`;Te(`✓ Selected: ${t.name} (${r}, ${a})`,e?`warn`:`info`)}return l}function et(e){let t=e.name.trim().toLowerCase(),n=ce.some(n=>n.key&&n.key===e.key||n.name.trim().toLowerCase()===t)?ce:[...ce,{key:e.key,name:e.name,mutuals:e.mutuals,addedAt:ie()}];le(n),oe(t=>t.filter(t=>t.key!==e.key)),se(t=>{let n=new Set(t);return n.delete(e.key),n}),Te(`Protected (Excluded): ${e.name}`,`warn`)}function tt(){he([]),pe(0),I(N),we()}let nt=n===`less_than`?`< ${i} Mutuals`:`0 Mutuals`,rt=e?`Highlight Matches`:ae.length>0?`Unfriend (${L.size})`:`Start Unfriending`;return j.jsxDEV(`div`,{className:`w-full max-w-[380px] mx-auto bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-[13px] text-slate-900 shadow-sm`,children:[j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2 mb-2.5`,children:[j.jsxDEV(`div`,{className:`flex items-center gap-2 min-w-0`,children:[j.jsxDEV(`img`,{src:ne,alt:`Facebook Friend Remover icon`,className:`w-[22px] h-[22px] rounded-[5px] shrink-0`},void 0,!1,{fileName:M,lineNumber:369,columnNumber:11},this),j.jsxDEV(`span`,{className:`text-[14px] font-bold tracking-tight truncate`,children:`Facebook Friend Remover`},void 0,!1,{fileName:M,lineNumber:374,columnNumber:11},this)]},void 0,!0,{fileName:M,lineNumber:368,columnNumber:9},this),j.jsxDEV(`div`,{className:`flex items-center gap-2 shrink-0`,children:[j.jsxDEV(`span`,{className:`text-[11px] font-semibold text-slate-500 tabular-nums`,children:_e},void 0,!1,{fileName:M,lineNumber:379,columnNumber:11},this),j.jsxDEV(`button`,{type:`button`,onClick:()=>k(e=>!e),className:`px-2 py-1 text-[11px] font-semibold rounded-md border cursor-pointer whitespace-nowrap ${O?`bg-[#1877F2] text-white border-[#1877F2]`:`bg-white text-slate-800 border-slate-200 hover:bg-slate-100`}`,children:O?`Back`:`Settings`},void 0,!1,{fileName:M,lineNumber:380,columnNumber:11},this)]},void 0,!0,{fileName:M,lineNumber:378,columnNumber:9},this)]},void 0,!0,{fileName:M,lineNumber:367,columnNumber:7},this),O?j.jsxDEV(`div`,{className:`space-y-2.5`,children:[j.jsxDEV(`div`,{className:`flex items-center justify-between`,children:[j.jsxDEV(`span`,{className:`text-[13px] font-bold text-slate-900`,children:`Extension Settings`},void 0,!1,{fileName:M,lineNumber:808,columnNumber:13},this),te&&j.jsxDEV(`span`,{className:`text-[11px] font-semibold text-emerald-600`,children:`Saved`},void 0,!1,{fileName:M,lineNumber:810,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:807,columnNumber:11},this),j.jsxDEV(`div`,{className:`bg-white border border-slate-200 rounded-lg p-3 space-y-2.5`,children:[j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`div`,{children:[j.jsxDEV(`div`,{className:`text-xs font-medium text-slate-800`,children:`Skip Already-Removed Friends`},void 0,!1,{fileName:M,lineNumber:817,columnNumber:17},this),j.jsxDEV(`div`,{className:`text-[10.5px] text-slate-500`,children:`Checks Removed History so Idle restarts never repeat`},void 0,!1,{fileName:M,lineNumber:820,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:816,columnNumber:15},this),j.jsxDEV(`input`,{type:`checkbox`,checked:g,disabled:ge,onChange:e=>{_(e.target.checked),we()},className:`w-4 h-4 accent-[#1877F2] cursor-pointer shrink-0`},void 0,!1,{fileName:M,lineNumber:824,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:815,columnNumber:13},this),j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`div`,{children:[j.jsxDEV(`div`,{className:`text-xs font-medium text-slate-800`,children:`Skip Failed Cards on Retry`},void 0,!1,{fileName:M,lineNumber:838,columnNumber:17},this),j.jsxDEV(`div`,{className:`text-[10.5px] text-slate-500`,children:`Skips broken profiles when restarting a session`},void 0,!1,{fileName:M,lineNumber:841,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:837,columnNumber:15},this),j.jsxDEV(`input`,{type:`checkbox`,checked:v,disabled:ge,onChange:e=>{y(e.target.checked),we()},className:`w-4 h-4 accent-[#1877F2] cursor-pointer shrink-0`},void 0,!1,{fileName:M,lineNumber:845,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:836,columnNumber:13},this),j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`div`,{children:[j.jsxDEV(`div`,{className:`text-xs font-medium text-slate-800`,children:`Auto-Scroll When Batch Ends`},void 0,!1,{fileName:M,lineNumber:859,columnNumber:17},this),j.jsxDEV(`div`,{className:`text-[10.5px] text-slate-500`,children:`Scrolls down automatically until Max Removals`},void 0,!1,{fileName:M,lineNumber:862,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:858,columnNumber:15},this),j.jsxDEV(`input`,{type:`checkbox`,checked:b,disabled:ge,onChange:e=>{x(e.target.checked),we()},className:`w-4 h-4 accent-[#1877F2] cursor-pointer shrink-0`},void 0,!1,{fileName:M,lineNumber:866,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:857,columnNumber:13},this),j.jsxDEV(`div`,{className:`border-t border-slate-100 pt-2 space-y-2`,children:[j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`span`,{className:`text-xs text-slate-800`,children:`Load More Behavior`},void 0,!1,{fileName:M,lineNumber:880,columnNumber:17},this),j.jsxDEV(`select`,{value:ee,disabled:ge,onChange:e=>{S(e.target.value===`fixed_steps`?`fixed_steps`:`until_matches`),we()},className:`px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs`,children:[j.jsxDEV(`option`,{value:`until_matches`,children:`Find up to N matches`},void 0,!1,{fileName:M,lineNumber:892,columnNumber:19},this),j.jsxDEV(`option`,{value:`fixed_steps`,children:`Fixed number of scrolls`},void 0,!1,{fileName:M,lineNumber:893,columnNumber:19},this)]},void 0,!0,{fileName:M,lineNumber:881,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:879,columnNumber:15},this),ee===`until_matches`?j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`div`,{children:[j.jsxDEV(`div`,{className:`text-xs text-slate-800`,children:`Target Matches Before Stop`},void 0,!1,{fileName:M,lineNumber:900,columnNumber:21},this),j.jsxDEV(`div`,{className:`text-[10.5px] text-slate-500`,children:`Stops scrolling once this many matches load`},void 0,!1,{fileName:M,lineNumber:901,columnNumber:21},this)]},void 0,!0,{fileName:M,lineNumber:899,columnNumber:19},this),j.jsxDEV(`input`,{type:`number`,min:1,max:500,value:C,disabled:ge,onChange:e=>{T(Math.min(500,Math.max(1,parseInt(e.target.value,10)||1))),we()},className:`w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums`},void 0,!1,{fileName:M,lineNumber:905,columnNumber:19},this)]},void 0,!0,{fileName:M,lineNumber:898,columnNumber:17},this):j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`div`,{children:[j.jsxDEV(`div`,{className:`text-xs text-slate-800`,children:`Scrolls per Click`},void 0,!1,{fileName:M,lineNumber:923,columnNumber:21},this),j.jsxDEV(`div`,{className:`text-[10.5px] text-slate-500`,children:`How many scroll steps each click runs`},void 0,!1,{fileName:M,lineNumber:924,columnNumber:21},this)]},void 0,!0,{fileName:M,lineNumber:922,columnNumber:19},this),j.jsxDEV(`input`,{type:`number`,min:1,max:100,value:E,disabled:ge,onChange:e=>{D(Math.min(100,Math.max(1,parseInt(e.target.value,10)||1))),we()},className:`w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums`},void 0,!1,{fileName:M,lineNumber:928,columnNumber:19},this)]},void 0,!0,{fileName:M,lineNumber:921,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:878,columnNumber:13},this),j.jsxDEV(`div`,{className:`border-t border-slate-100 pt-2 space-y-2`,children:[j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`span`,{className:`text-xs text-slate-800`,children:`Random Extra Delay (0–N sec)`},void 0,!1,{fileName:M,lineNumber:948,columnNumber:17},this),j.jsxDEV(`input`,{type:`number`,min:0,max:30,value:c,disabled:ge,onChange:e=>{l(Math.min(30,Math.max(0,parseInt(e.target.value,10)||0))),we()},className:`w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums`},void 0,!1,{fileName:M,lineNumber:949,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:947,columnNumber:15},this),j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`span`,{className:`text-xs text-slate-800`,children:`Safety Cooldown Every N`},void 0,!1,{fileName:M,lineNumber:966,columnNumber:17},this),j.jsxDEV(`input`,{type:`number`,min:0,max:50,value:u,disabled:ge,onChange:e=>{d(Math.min(50,Math.max(0,parseInt(e.target.value,10)||0))),we()},className:`w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums`},void 0,!1,{fileName:M,lineNumber:967,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:965,columnNumber:15},this),j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`span`,{className:`text-xs text-slate-800`,children:`Stop After Consecutive Errors`},void 0,!1,{fileName:M,lineNumber:984,columnNumber:17},this),j.jsxDEV(`input`,{type:`number`,min:1,max:10,value:m,disabled:ge,onChange:e=>{h(Math.min(10,Math.max(1,parseInt(e.target.value,10)||1))),we()},className:`w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums`},void 0,!1,{fileName:M,lineNumber:985,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:983,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:946,columnNumber:13},this)]},void 0,!0,{fileName:M,lineNumber:814,columnNumber:11},this),j.jsxDEV(`div`,{className:`grid grid-cols-2 gap-2`,children:[j.jsxDEV(`button`,{type:`button`,onClick:tt,className:`px-2.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 cursor-pointer`,children:[`Clear History (`,me.length,`)`]},void 0,!0,{fileName:M,lineNumber:1004,columnNumber:13},this),j.jsxDEV(`button`,{type:`button`,onClick:function(){t(!0),r(`zero`),a(5),s(10),l(2),d(10),p(50),h(3),_(!0),y(!0),x(!0),S(`until_matches`),T(50),D(10),we()},className:`px-2.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 cursor-pointer`,children:`Reset Defaults`},void 0,!1,{fileName:M,lineNumber:1011,columnNumber:13},this),j.jsxDEV(`button`,{type:`button`,onClick:()=>k(!1),className:`col-span-2 px-2.5 py-2 text-xs font-semibold rounded-md bg-[#1877F2] hover:bg-[#166FE5] text-white cursor-pointer`,children:`Done & Return`},void 0,!1,{fileName:M,lineNumber:1018,columnNumber:13},this)]},void 0,!0,{fileName:M,lineNumber:1003,columnNumber:11},this)]},void 0,!0,{fileName:M,lineNumber:806,columnNumber:9},this):j.jsxDEV(j.Fragment,{children:[j.jsxDEV(`div`,{className:`grid grid-cols-3 gap-2 mb-2.5`,children:[j.jsxDEV(`div`,{className:`bg-white border border-slate-200 rounded-lg p-2 text-center`,children:[j.jsxDEV(`span`,{className:`block text-base font-bold tabular-nums`,children:re.length},void 0,!1,{fileName:M,lineNumber:398,columnNumber:15},this),j.jsxDEV(`span`,{className:`text-[11px] text-slate-500`,children:`Loaded`},void 0,!1,{fileName:M,lineNumber:399,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:397,columnNumber:13},this),j.jsxDEV(`div`,{className:`bg-white border border-slate-200 rounded-lg p-2 text-center`,children:[j.jsxDEV(`span`,{className:`block text-base font-bold tabular-nums`,children:ae.length},void 0,!1,{fileName:M,lineNumber:402,columnNumber:15},this),j.jsxDEV(`span`,{className:`text-[11px] text-slate-500`,children:nt},void 0,!1,{fileName:M,lineNumber:405,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:401,columnNumber:13},this),j.jsxDEV(`div`,{className:`bg-white border border-slate-200 rounded-lg p-2 text-center`,children:[j.jsxDEV(`span`,{className:`block text-base font-bold tabular-nums`,children:fe},void 0,!1,{fileName:M,lineNumber:408,columnNumber:15},this),j.jsxDEV(`span`,{className:`text-[11px] text-slate-500`,children:`Session`},void 0,!1,{fileName:M,lineNumber:409,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:407,columnNumber:13},this)]},void 0,!0,{fileName:M,lineNumber:396,columnNumber:11},this),j.jsxDEV(`div`,{className:`bg-white border border-slate-200 rounded-lg px-3 py-2.5 mb-2.5 flex flex-col gap-2`,children:[j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`label`,{htmlFor:`preview-dry-run`,className:`text-[13px] text-slate-800`,children:`Dry Run (Highlight Only)`},void 0,!1,{fileName:M,lineNumber:415,columnNumber:15},this),j.jsxDEV(`input`,{id:`preview-dry-run`,type:`checkbox`,checked:e,disabled:ge,onChange:e=>t(e.target.checked),className:`w-4 h-4 accent-[#1877F2] cursor-pointer`},void 0,!1,{fileName:M,lineNumber:418,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:414,columnNumber:13},this),e&&j.jsxDEV(`div`,{className:`text-[11px] px-2 py-1.5 rounded-md bg-amber-100 text-amber-900 leading-snug`,children:`Dry Run is ON (safe preview). Turn this OFF to actually unfriend.`},void 0,!1,{fileName:M,lineNumber:429,columnNumber:15},this),j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`label`,{htmlFor:`preview-mutual-mode`,className:`text-[13px] text-slate-800`,children:`Mutual Friends`},void 0,!1,{fileName:M,lineNumber:435,columnNumber:15},this),j.jsxDEV(`select`,{id:`preview-mutual-mode`,value:n,disabled:ge,onChange:e=>r(e.target.value===`less_than`?`less_than`:`zero`),className:`px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs`,children:[j.jsxDEV(`option`,{value:`zero`,children:`0 mutual friends`},void 0,!1,{fileName:M,lineNumber:447,columnNumber:17},this),j.jsxDEV(`option`,{value:`less_than`,children:`Less than N mutuals...`},void 0,!1,{fileName:M,lineNumber:448,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:438,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:434,columnNumber:13},this),n===`less_than`&&j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`label`,{htmlFor:`preview-less-than`,className:`text-[13px] text-slate-800`,children:`Less than (<)`},void 0,!1,{fileName:M,lineNumber:454,columnNumber:17},this),j.jsxDEV(`div`,{className:`flex items-center gap-1.5`,children:[j.jsxDEV(`input`,{id:`preview-less-than`,type:`number`,min:1,max:5e3,value:i,disabled:ge,onChange:e=>a(Math.max(1,parseInt(e.target.value,10)||1)),className:`w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums`},void 0,!1,{fileName:M,lineNumber:458,columnNumber:19},this),j.jsxDEV(`span`,{className:`text-[11px] text-slate-500`,children:i===1?`(0 only)`:`(0–${i-1})`},void 0,!1,{fileName:M,lineNumber:470,columnNumber:19},this)]},void 0,!0,{fileName:M,lineNumber:457,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:453,columnNumber:15},this),j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`label`,{htmlFor:`preview-pause`,className:`text-[13px] text-slate-800`,children:`Pause Between Removals (sec)`},void 0,!1,{fileName:M,lineNumber:478,columnNumber:15},this),j.jsxDEV(`input`,{id:`preview-pause`,type:`number`,min:3,max:120,value:o,disabled:ge,onChange:e=>s(Math.min(120,Math.max(3,parseInt(e.target.value,10)||3))),className:`w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums`},void 0,!1,{fileName:M,lineNumber:481,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:477,columnNumber:13},this),j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2`,children:[j.jsxDEV(`label`,{htmlFor:`preview-max`,className:`text-[13px] text-slate-800`,children:`Max Removals per Session`},void 0,!1,{fileName:M,lineNumber:496,columnNumber:15},this),j.jsxDEV(`input`,{id:`preview-max`,type:`number`,min:1,max:500,value:f,disabled:ge,onChange:e=>p(Math.min(500,Math.max(1,parseInt(e.target.value,10)||1))),className:`w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums`},void 0,!1,{fileName:M,lineNumber:499,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:495,columnNumber:13},this),j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2 pt-1.5 border-t border-slate-100 text-[11px] text-slate-500`,children:[j.jsxDEV(`span`,{className:`truncate`,children:[`Load:`,` `,ee===`fixed_steps`?`${E} scrolls`:`Find ${C}`,` `,`· Excluded: `,ce.length]},void 0,!0,{fileName:M,lineNumber:514,columnNumber:15},this),j.jsxDEV(`button`,{type:`button`,onClick:()=>k(!0),className:`text-[#1877F2] font-semibold hover:underline cursor-pointer shrink-0`,children:`Edit Settings`},void 0,!1,{fileName:M,lineNumber:521,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:513,columnNumber:13},this)]},void 0,!0,{fileName:M,lineNumber:413,columnNumber:11},this),j.jsxDEV(`div`,{className:`grid grid-cols-2 gap-2 mb-2.5`,children:[j.jsxDEV(`button`,{type:`button`,onClick:function(){if(ge)return;let e=re.length===N.length?[...re,...P]:re;I(e),Te(ee===`fixed_steps`?`Scrolled ${E} time(s) to load sample friends...`:`Scrolling to find up to ${C} matching friend(s) in sample list...`),Ee(e)},disabled:ge,className:`px-2.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 disabled:opacity-45 cursor-pointer whitespace-nowrap`,children:ee===`fixed_steps`?`Load More (${E} Scrolls)`:`Load More (Find ${C})`},void 0,!1,{fileName:M,lineNumber:532,columnNumber:13},this),j.jsxDEV(`button`,{type:`button`,onClick:function(){Ee().length>0&&be(`matches`)},disabled:ge,className:`px-2.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 disabled:opacity-45 cursor-pointer whitespace-nowrap`,children:`Scan Loaded Friends`},void 0,!1,{fileName:M,lineNumber:542,columnNumber:13},this),j.jsxDEV(`button`,{type:`button`,onClick:async function(){if(ge)return;if(z.current=!1,!e&&ae.length>0&&L.size===0){be(`matches`),Te(`No friends checked in Matches. Check at least one friend or click Select All.`,`warn`);return}if(e){Te(`Dry Run is ON — highlighting selected friends only.`,`warn`),ae.length===0&&Ee();return}let t=(ae.length>0?ae:Ee()).filter(e=>L.has(e.key)).slice(0,f);if(t.length===0)Te(`No new matching friends found to remove.`,`warn`);else{be(`log`),R(!0),pe(0),ve(`Running`),Te(`Preview live run (${t.length} selected, pause ${o}–${o+c}s, excluded: ${ce.length}).`);for(let e=0;e<t.length;e++){if(z.current){Te(`Stopped by user.`,`warn`);break}let n=t[e],r=`${n.mutuals} mutual${n.mutuals===1?``:`s`}`;if(ve(`Removing ${e+1}/${t.length}`),Te(`Processing (${e+1}/${t.length}): ${n.name} (${r})...`),await new Promise(e=>window.setTimeout(e,550)),z.current){Te(`Stopped by user.`,`warn`);break}he(e=>[...e,{key:n.key,name:n.name,mutuals:n.mutuals,time:F()}]),oe(e=>e.filter(e=>e.key!==n.key)),se(e=>{let t=new Set(e);return t.delete(n.key),t}),pe(e=>e+1),Te(`✓ Removed: ${n.name} (${r})`,`success`),e<t.length-1&&!z.current&&(Te(`Pausing ${o}s before next unfriend (simulated in preview)...`),await new Promise(e=>window.setTimeout(e,650)))}R(!1),ve(`Idle`)}},disabled:ge,className:`px-2.5 py-2 text-xs font-semibold rounded-md bg-[#1877F2] hover:bg-[#166FE5] text-white disabled:opacity-45 cursor-pointer whitespace-nowrap`,children:rt},void 0,!1,{fileName:M,lineNumber:550,columnNumber:13},this),j.jsxDEV(`button`,{type:`button`,onClick:function(){z.current=!0,Te(`Stop requested...`,`warn`)},disabled:!ge,className:`px-2.5 py-2 text-xs font-semibold rounded-md bg-red-600 hover:bg-red-700 text-white disabled:opacity-45 cursor-pointer whitespace-nowrap`,children:`Stop`},void 0,!1,{fileName:M,lineNumber:558,columnNumber:13},this)]},void 0,!0,{fileName:M,lineNumber:531,columnNumber:11},this),j.jsxDEV(`div`,{className:`grid grid-cols-4 gap-1 mb-1.5`,children:[j.jsxDEV(`button`,{type:`button`,onClick:()=>be(`matches`),className:`px-1 py-1 text-[10.5px] font-semibold rounded-md truncate cursor-pointer border ${ye===`matches`?`bg-white text-slate-900 border-slate-200`:`text-slate-500 border-transparent`}`,children:[`Matches (`,ae.length,`)`]},void 0,!0,{fileName:M,lineNumber:569,columnNumber:13},this),j.jsxDEV(`button`,{type:`button`,onClick:()=>be(`excluded`),className:`px-1 py-1 text-[10.5px] font-semibold rounded-md truncate cursor-pointer border ${ye===`excluded`?`bg-white text-slate-900 border-slate-200`:`text-slate-500 border-transparent`}`,children:[`Excluded (`,ce.length,`)`]},void 0,!0,{fileName:M,lineNumber:580,columnNumber:13},this),j.jsxDEV(`button`,{type:`button`,onClick:()=>be(`log`),className:`px-1 py-1 text-[10.5px] font-semibold rounded-md truncate cursor-pointer border ${ye===`log`?`bg-white text-slate-900 border-slate-200`:`text-slate-500 border-transparent`}`,children:`Live Log`},void 0,!1,{fileName:M,lineNumber:591,columnNumber:13},this),j.jsxDEV(`button`,{type:`button`,onClick:()=>be(`removed`),className:`px-1 py-1 text-[10.5px] font-semibold rounded-md truncate cursor-pointer border ${ye===`removed`?`bg-white text-slate-900 border-slate-200`:`text-slate-500 border-transparent`}`,children:[`Removed (`,me.length,`)`]},void 0,!0,{fileName:M,lineNumber:602,columnNumber:13},this)]},void 0,!0,{fileName:M,lineNumber:568,columnNumber:11},this),ye===`matches`&&j.jsxDEV(`div`,{children:[j.jsxDEV(`div`,{className:`flex items-center justify-between mb-1.5 min-h-[24px] text-[11px]`,children:[j.jsxDEV(`div`,{className:`flex items-center gap-2`,children:[j.jsxDEV(`button`,{type:`button`,disabled:ge||ae.length===0,onClick:function(){se(new Set(ae.map(e=>e.key)))},className:`font-semibold text-[#1877F2] hover:underline disabled:opacity-45 cursor-pointer`,children:`Select All`},void 0,!1,{fileName:M,lineNumber:619,columnNumber:19},this),j.jsxDEV(`button`,{type:`button`,disabled:ge||L.size===0,onClick:function(){se(new Set)},className:`font-semibold text-[#1877F2] hover:underline disabled:opacity-45 cursor-pointer`,children:`Unselect All`},void 0,!1,{fileName:M,lineNumber:627,columnNumber:19},this)]},void 0,!0,{fileName:M,lineNumber:618,columnNumber:17},this),j.jsxDEV(`span`,{className:`text-slate-500 tabular-nums`,children:[L.size,` of `,ae.length,` selected`]},void 0,!0,{fileName:M,lineNumber:636,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:617,columnNumber:15},this),j.jsxDEV(`div`,{className:`h-[152px] overflow-y-auto bg-white border border-slate-200 rounded-lg`,children:ae.length===0?j.jsxDEV(`div`,{className:`p-4 text-center text-[11.5px] text-slate-500`,children:`Click Scan Loaded Friends to choose which friends to remove or exclude.`},void 0,!1,{fileName:M,lineNumber:642,columnNumber:19},this):ae.map(e=>j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2 px-2 py-1.5 border-b last:border-b-0 border-slate-100`,children:[j.jsxDEV(`label`,{className:`flex items-center gap-2 min-w-0 flex-1 cursor-pointer`,children:[j.jsxDEV(`input`,{type:`checkbox`,checked:L.has(e.key),disabled:ge,onChange:()=>function(e){se(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})}(e.key),className:`accent-[#1877F2] cursor-pointer shrink-0`},void 0,!1,{fileName:M,lineNumber:652,columnNumber:25},this),j.jsxDEV(`div`,{className:`min-w-0`,children:[j.jsxDEV(`div`,{className:`text-xs font-semibold text-slate-900 truncate`,children:e.name},void 0,!1,{fileName:M,lineNumber:660,columnNumber:27},this),j.jsxDEV(`div`,{className:`text-[10.5px] text-slate-500`,children:[e.mutuals,` mutual friend`,e.mutuals===1?``:`s`]},void 0,!0,{fileName:M,lineNumber:663,columnNumber:27},this)]},void 0,!0,{fileName:M,lineNumber:659,columnNumber:25},this)]},void 0,!0,{fileName:M,lineNumber:651,columnNumber:23},this),j.jsxDEV(`button`,{type:`button`,disabled:ge,onClick:()=>et(e),className:`px-2 py-0.5 text-[10.5px] font-semibold bg-slate-50 border border-slate-200 rounded hover:border-[#1877F2] hover:text-[#1877F2] cursor-pointer shrink-0`,children:`Exclude`},void 0,!1,{fileName:M,lineNumber:668,columnNumber:23},this)]},e.key,!0,{fileName:M,lineNumber:647,columnNumber:21},this))},void 0,!1,{fileName:M,lineNumber:640,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:616,columnNumber:13},this),ye===`excluded`&&j.jsxDEV(`div`,{children:[j.jsxDEV(`form`,{onSubmit:function(e){e.preventDefault();let t=ue.trim();if(!t)return;let n=t.toLowerCase();if(!ce.some(e=>e.name.trim().toLowerCase()===n)){let e=[...ce,{key:null,name:t,addedAt:ie()}];le(e),oe(e=>e.filter(e=>e.name.trim().toLowerCase()!==n)),Te(`Protected (Excluded): ${t}`,`warn`)}de(``)},className:`flex items-center gap-1.5 mb-1.5 min-h-[24px]`,children:[j.jsxDEV(`input`,{type:`text`,value:ue,disabled:ge,onChange:e=>de(e.target.value),placeholder:`Add friend name to always exclude...`,className:`flex-1 min-w-0 px-2 py-1 text-[11.5px] bg-white border border-slate-200 rounded-md`},void 0,!1,{fileName:M,lineNumber:689,columnNumber:17},this),j.jsxDEV(`button`,{type:`submit`,className:`px-2.5 py-1 text-[11px] font-semibold bg-[#1877F2] text-white rounded-md cursor-pointer`,children:`Add`},void 0,!1,{fileName:M,lineNumber:697,columnNumber:17},this),j.jsxDEV(`button`,{type:`button`,onClick:()=>le([]),disabled:ge||ce.length===0,className:`text-[11px] font-semibold text-red-600 hover:underline disabled:opacity-45 cursor-pointer px-1`,children:`Clear`},void 0,!1,{fileName:M,lineNumber:703,columnNumber:17},this)]},void 0,!0,{fileName:M,lineNumber:685,columnNumber:15},this),j.jsxDEV(`div`,{className:`h-[152px] overflow-y-auto bg-white border border-slate-200 rounded-lg`,children:ce.length===0?j.jsxDEV(`div`,{className:`p-4 text-center text-[11.5px] text-slate-500`,children:`No excluded friends saved. Add a name above or click Exclude on any match.`},void 0,!1,{fileName:M,lineNumber:714,columnNumber:19},this):ce.map((e,t)=>j.jsxDEV(`div`,{className:`flex items-center justify-between gap-2 px-2 py-1.5 border-b last:border-b-0 border-slate-100`,children:[j.jsxDEV(`div`,{className:`min-w-0`,children:[j.jsxDEV(`div`,{className:`text-xs font-semibold text-slate-900 truncate`,children:e.name},void 0,!1,{fileName:M,lineNumber:724,columnNumber:25},this),j.jsxDEV(`div`,{className:`text-[10.5px] text-slate-500`,children:[e.key?`Profile & name saved`:`Name saved`,` · `,e.addedAt]},void 0,!0,{fileName:M,lineNumber:727,columnNumber:25},this)]},void 0,!0,{fileName:M,lineNumber:723,columnNumber:23},this),j.jsxDEV(`button`,{type:`button`,disabled:ge,onClick:()=>function(e){le(t=>t.filter((t,n)=>n!==e))}(t),className:`px-2 py-0.5 text-[10.5px] font-semibold bg-slate-50 border border-slate-200 rounded hover:border-[#1877F2] hover:text-[#1877F2] cursor-pointer shrink-0`,children:`Remove`},void 0,!1,{fileName:M,lineNumber:731,columnNumber:23},this)]},`${e.name}-${t}`,!0,{fileName:M,lineNumber:719,columnNumber:21},this))},void 0,!1,{fileName:M,lineNumber:712,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:684,columnNumber:13},this),(ye===`log`||ye===`removed`)&&j.jsxDEV(`div`,{children:[j.jsxDEV(`div`,{className:`flex items-center justify-between mb-1.5 min-h-[24px] text-[11px]`,children:[j.jsxDEV(`span`,{className:`text-slate-500`,children:ye===`log`?`Session Console`:`Saved in memory (auto-skipped)`},void 0,!1,{fileName:M,lineNumber:749,columnNumber:17},this),ye===`log`?j.jsxDEV(`button`,{type:`button`,onClick:function(){Se([])},className:`font-semibold text-[#1877F2] hover:underline cursor-pointer`,children:`Clear Log`},void 0,!1,{fileName:M,lineNumber:753,columnNumber:19},this):j.jsxDEV(`button`,{type:`button`,onClick:tt,className:`font-semibold text-red-600 hover:underline cursor-pointer`,children:`Clear History`},void 0,!1,{fileName:M,lineNumber:761,columnNumber:19},this)]},void 0,!0,{fileName:M,lineNumber:748,columnNumber:15},this),j.jsxDEV(`div`,{ref:Ce,className:`h-[152px] overflow-y-auto bg-slate-950 text-slate-200 rounded-lg p-2.5 font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-words`,children:ye===`log`?xe.map((e,t)=>j.jsxDEV(`div`,{className:`mb-1 ${e.level===`warn`?`text-amber-400`:e.level===`success`?`text-emerald-400`:e.level===`muted`?`text-slate-400`:`text-slate-200`}`,children:e.text},t,!1,{fileName:M,lineNumber:776,columnNumber:21},this)):me.length===0?j.jsxDEV(`div`,{className:`text-slate-400`,children:`No removed friends saved in history yet.`},void 0,!1,{fileName:M,lineNumber:792,columnNumber:19},this):me.map((e,t)=>j.jsxDEV(`div`,{className:`mb-1 text-emerald-400`,children:[t+1,`. [`,e.time,`] Removed: `,e.name,` (`,e.mutuals,` mutual`,e.mutuals===1?``:`s`,`)`]},t,!0,{fileName:M,lineNumber:795,columnNumber:21},this))},void 0,!1,{fileName:M,lineNumber:770,columnNumber:15},this)]},void 0,!0,{fileName:M,lineNumber:747,columnNumber:13},this)]},void 0,!0,{fileName:M,lineNumber:395,columnNumber:9},this)]},void 0,!0,{fileName:M,lineNumber:366,columnNumber:5},this)}var ae=new URL(`icon16.png`,import.meta.url).href,oe=new URL(`icon128.png`,import.meta.url).href,L=`/app/applet/src/App.tsx`,se=[{name:`manifest.json`,content:`{
  "manifest_version": 3,
  "name": "Facebook Friend Remover",
  "version": "1.2.0",
  "description": "Scan loaded Facebook friends and safely remove friends with 0 mutual friends or less than N mutual friends.",
  "permissions": [
    "activeTab",
    "scripting",
    "storage"
  ],
  "host_permissions": [
    "https://*.facebook.com/*"
  ],
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  "action": {
    "default_popup": "popup.html",
    "default_title": "Facebook Friend Remover",
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    }
  }
}
`},{name:`popup.html`,content:`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Facebook Friend Remover</title>
    <style>
      :root {
        color-scheme: light dark;
        --bg: #f8fafc;
        --surface: #ffffff;
        --border: #e2e8f0;
        --text: #0f172a;
        --muted: #64748b;
        --primary: #1877f2;
        --primary-hover: #166fe5;
        --danger: #dc2626;
        --danger-hover: #b91c1c;
        --warn-bg: #fef3c7;
        --warn-text: #92400e;
        --log-bg: #0f172a;
        --log-text: #e2e8f0;
      }

      @media (prefers-color-scheme: dark) {
        :root {
          --bg: #0f172a;
          --surface: #1e293b;
          --border: #334155;
          --text: #f1f5f9;
          --muted: #94a3b8;
          --warn-bg: #451a03;
          --warn-text: #fde68a;
        }
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        padding: 14px;
        width: 380px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 13px;
        background: var(--bg);
        color: var(--text);
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 10px;
      }

      .brand {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }

      .logo {
        width: 22px;
        height: 22px;
        border-radius: 5px;
        flex-shrink: 0;
      }

      .title {
        font-size: 14px;
        font-weight: 700;
        margin: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .header-right {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      .status-text {
        font-size: 11px;
        font-weight: 600;
        color: var(--muted);
        max-width: 96px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .icon-btn {
        background: var(--surface);
        color: var(--text);
        border: 1px solid var(--border);
        border-radius: 6px;
        padding: 4px 8px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
      }

      .icon-btn.active {
        background: var(--primary);
        color: #ffffff;
        border-color: var(--primary);
      }

      .stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
        margin-bottom: 10px;
      }

      .stat-box {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 8px;
        text-align: center;
      }

      .stat-value {
        display: block;
        font-size: 16px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }

      .stat-label {
        font-size: 11px;
        color: var(--muted);
      }

      .card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 10px 12px;
        margin-bottom: 10px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .setting-label-wrap {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }

      .setting-sub {
        font-size: 10.5px;
        color: var(--muted);
        line-height: 1.25;
      }

      .less-than-group {
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .less-than-hint {
        font-size: 11px;
        color: var(--muted);
      }

      .hint {
        font-size: 11px;
        padding: 6px 8px;
        border-radius: 6px;
        background: var(--warn-bg);
        color: var(--warn-text);
        line-height: 1.35;
      }

      .summary-strip {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-top: 6px;
        border-top: 1px solid var(--border);
        font-size: 11px;
        color: var(--muted);
      }

      .summary-text {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .switch {
        position: relative;
        display: inline-block;
        width: 38px;
        height: 20px;
        flex-shrink: 0;
      }

      .switch input {
        opacity: 0;
        width: 0;
        height: 0;
      }

      .slider {
        position: absolute;
        cursor: pointer;
        inset: 0;
        background-color: #94a3b8;
        transition: 0.2s;
        border-radius: 20px;
      }

      .slider::before {
        position: absolute;
        content: "";
        height: 14px;
        width: 14px;
        left: 3px;
        bottom: 3px;
        background-color: #ffffff;
        transition: 0.2s;
        border-radius: 50%;
      }

      input:checked + .slider {
        background-color: var(--primary);
      }

      input:checked + .slider::before {
        transform: translateX(18px);
      }

      input[type="number"],
      select {
        padding: 4px 8px;
        border: 1px solid var(--border);
        border-radius: 6px;
        background: var(--bg);
        color: var(--text);
        font-size: 12.5px;
      }

      input[type="number"] {
        width: 72px;
        text-align: right;
      }

      select {
        max-width: 185px;
      }

      .actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
        margin-bottom: 10px;
      }

      button {
        border: none;
        border-radius: 7px;
        padding: 8px 10px;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        transition: opacity 0.15s, background-color 0.15s;
      }

      button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .btn-secondary {
        background: var(--surface);
        color: var(--text);
        border: 1px solid var(--border);
      }

      .btn-primary {
        background: var(--primary);
        color: #ffffff;
      }

      .btn-primary:hover:not(:disabled) {
        background: var(--primary-hover);
      }

      .btn-danger {
        background: var(--danger);
        color: #ffffff;
      }

      .btn-danger:hover:not(:disabled) {
        background: var(--danger-hover);
      }

      .tabs-bar {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 4px;
        margin-bottom: 6px;
      }

      .tab-btn {
        background: transparent;
        color: var(--muted);
        padding: 4px 4px;
        font-size: 10.5px;
        font-weight: 600;
        border-radius: 6px;
        border: 1px solid transparent;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-align: center;
      }

      .tab-btn.active {
        background: var(--surface);
        color: var(--text);
        border-color: var(--border);
      }

      .sub-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-bottom: 6px;
        min-height: 24px;
      }

      .sub-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .sub-meta {
        font-size: 11px;
        color: var(--muted);
        font-variant-numeric: tabular-nums;
      }

      .link-btn {
        background: transparent;
        border: none;
        color: var(--primary);
        font-size: 11px;
        font-weight: 600;
        padding: 2px 3px;
        cursor: pointer;
        white-space: nowrap;
      }

      .link-btn.danger {
        color: var(--danger);
      }

      .exclude-form {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
      }

      .exclude-input {
        flex: 1;
        min-width: 0;
        padding: 4px 8px;
        border: 1px solid var(--border);
        border-radius: 6px;
        background: var(--surface);
        color: var(--text);
        font-size: 11.5px;
      }

      .mini-btn {
        padding: 4px 9px;
        font-size: 11px;
        border-radius: 6px;
      }

      .list-panel {
        height: 152px;
        overflow-y: auto;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 8px;
      }

      .friend-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 8px;
        border-bottom: 1px solid var(--border);
      }

      .friend-item:last-child {
        border-bottom: none;
      }

      .friend-check {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
        flex: 1;
        cursor: pointer;
      }

      .friend-check input[type="checkbox"] {
        margin: 0;
        accent-color: var(--primary);
        cursor: pointer;
        flex-shrink: 0;
      }

      .friend-info {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      .friend-name {
        font-size: 12px;
        font-weight: 600;
        color: var(--text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .friend-sub {
        font-size: 10.5px;
        color: var(--muted);
      }

      .item-action-btn {
        background: var(--bg);
        color: var(--text);
        border: 1px solid var(--border);
        border-radius: 5px;
        padding: 3px 7px;
        font-size: 10.5px;
        font-weight: 600;
        flex-shrink: 0;
        cursor: pointer;
      }

      .item-action-btn:hover:not(:disabled) {
        border-color: var(--primary);
        color: var(--primary);
      }

      .list-empty {
        padding: 16px 12px;
        text-align: center;
        font-size: 11.5px;
        color: var(--muted);
        line-height: 1.45;
      }

      #log,
      #removedList {
        height: 152px;
        overflow-y: auto;
        background: var(--log-bg);
        color: var(--log-text);
        border-radius: 8px;
        padding: 8px 10px;
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 11.5px;
        line-height: 1.45;
        white-space: pre-wrap;
        word-break: break-word;
      }

      .log-entry {
        margin-bottom: 4px;
      }

      .log-muted {
        color: #94a3b8;
      }

      .log-warn {
        color: #fbbf24;
      }

      .log-error {
        color: #f87171;
      }

      .log-success {
        color: #4ade80;
      }

      .empty-removed {
        color: #94a3b8;
      }

      #settingsView {
        display: none;
      }

      .settings-title-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
      }

      .settings-title {
        font-size: 13px;
        font-weight: 700;
        margin: 0;
      }

      .saved-pill {
        font-size: 11px;
        font-weight: 600;
        color: #16a34a;
        opacity: 0;
        transition: opacity 0.2s;
      }

      .saved-pill.visible {
        opacity: 1;
      }

      .divider {
        height: 1px;
        background: var(--border);
        margin: 2px 0;
      }

      .settings-footer {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }

      .settings-footer .span-2 {
        grid-column: span 2;
      }
    </style>
  </head>
  <body>
    <div class="header">
      <div class="brand">
        <img src="icons/icon48.png" alt="Facebook Friend Remover" class="logo" />
        <h1 class="title">Facebook Friend Remover</h1>
      </div>
      <div class="header-right">
        <span id="statusBadge" class="status-text">Idle</span>
        <button id="settingsToggleBtn" class="icon-btn" type="button">Settings</button>
      </div>
    </div>

    <div id="mainView">
      <div class="stats">
        <div class="stat-box">
          <span id="scannedCount" class="stat-value">0</span>
          <span class="stat-label">Loaded</span>
        </div>
        <div class="stat-box">
          <span id="matchedCount" class="stat-value">0</span>
          <span id="targetStatLabel" class="stat-label">0 Mutuals</span>
        </div>
        <div class="stat-box">
          <span id="removedCount" class="stat-value">0</span>
          <span class="stat-label">Session</span>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <label for="dryRunToggle">Dry Run (Highlight Only)</label>
          <label class="switch">
            <input id="dryRunToggle" type="checkbox" checked />
            <span class="slider"></span>
          </label>
        </div>
        <div id="dryRunHint" class="hint">
          Dry Run is ON (safe preview). Turn this OFF to actually unfriend.
        </div>
        <div class="row">
          <label for="mutualMode">Mutual Friends</label>
          <select id="mutualMode">
            <option value="zero" selected>0 mutual friends</option>
            <option value="less_than">Less than N mutuals...</option>
          </select>
        </div>
        <div id="lessThanRow" class="row" style="display: none;">
          <label for="lessThanInput">Less than (&lt;)</label>
          <div class="less-than-group">
            <input id="lessThanInput" type="number" min="1" max="5000" value="5" />
            <span id="lessThanHint" class="less-than-hint">(0–4 mutuals)</span>
          </div>
        </div>
        <div class="row">
          <label for="pauseSeconds">Pause Between Removals (sec)</label>
          <input id="pauseSeconds" type="number" min="3" max="120" value="10" />
        </div>
        <div class="row">
          <label for="maxRemovals">Max Removals per Session</label>
          <input id="maxRemovals" type="number" min="1" max="500" value="50" />
        </div>
        <div class="summary-strip">
          <span id="settingsSummary" class="summary-text">
            Skip removed: On · Auto-scroll: On
          </span>
          <button id="openSettingsLink" class="link-btn" type="button">Edit Settings</button>
        </div>
      </div>

      <div class="actions">
        <button id="scrollBtn" class="btn-secondary" type="button">
          Load More (Find 50)
        </button>
        <button id="scanBtn" class="btn-secondary" type="button">
          Scan Loaded Friends
        </button>
        <button id="startBtn" class="btn-primary" type="button">
          Highlight Matches
        </button>
        <button id="stopBtn" class="btn-danger" type="button" disabled>
          Stop
        </button>
      </div>

      <div class="tabs-bar">
        <button id="tabMatchesBtn" class="tab-btn" type="button">Matches (0)</button>
        <button id="tabExcludedBtn" class="tab-btn" type="button">Excluded (0)</button>
        <button id="tabLogBtn" class="tab-btn active" type="button">Live Log</button>
        <button id="tabRemovedBtn" class="tab-btn" type="button">Removed (0)</button>
      </div>

      <div id="panelMatches" style="display: none;">
        <div class="sub-toolbar">
          <div class="sub-actions">
            <button id="selectAllBtn" class="link-btn" type="button">Select All</button>
            <button id="unselectAllBtn" class="link-btn" type="button">Unselect All</button>
          </div>
          <span id="selectedMatchCounter" class="sub-meta">0 selected</span>
        </div>
        <div id="matchesList" class="list-panel"></div>
      </div>

      <div id="panelExcluded" style="display: none;">
        <div class="sub-toolbar">
          <form id="addExcludeForm" class="exclude-form">
            <input
              id="excludeNameInput"
              class="exclude-input"
              type="text"
              placeholder="Add friend name to always exclude..."
            />
            <button id="addExcludeBtn" class="btn-primary mini-btn" type="submit">Add</button>
            <button id="clearExcludedBtn" class="link-btn danger" type="button">Clear</button>
          </form>
        </div>
        <div id="excludedList" class="list-panel"></div>
      </div>

      <div id="panelLog">
        <div class="sub-toolbar">
          <span class="sub-meta">Session Console</span>
          <div class="sub-actions">
            <button id="exportLogBtn" class="link-btn" type="button">Save Log</button>
            <button id="clearLogBtn" class="link-btn" type="button">Clear Log</button>
          </div>
        </div>
        <div id="log"></div>
      </div>

      <div id="panelRemoved" style="display: none;">
        <div class="sub-toolbar">
          <span class="sub-meta">Saved in memory (auto-skipped)</span>
          <div class="sub-actions">
            <button id="exportRemovedBtn" class="link-btn" type="button">Save Log</button>
            <button id="clearRemovedTabBtn" class="link-btn danger" type="button">Clear History</button>
          </div>
        </div>
        <div id="removedList"></div>
      </div>
    </div>

    <div id="settingsView">
      <div class="settings-title-row">
        <h2 class="settings-title">Extension Settings</h2>
        <span id="settingsSavedMsg" class="saved-pill">Saved</span>
      </div>

      <div class="card">
        <div class="row">
          <div class="setting-label-wrap">
            <label for="settingSkipRemoved">Skip Already-Removed Friends</label>
            <span class="setting-sub">
              Checks Removed History so restarting never retries removed friends
            </span>
          </div>
          <label class="switch">
            <input id="settingSkipRemoved" type="checkbox" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="row">
          <div class="setting-label-wrap">
            <label for="settingSkipFailed">Skip Failed Cards on Retry</label>
            <span class="setting-sub">
              Skips profiles that errored earlier in this session
            </span>
          </div>
          <label class="switch">
            <input id="settingSkipFailed" type="checkbox" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="row">
          <div class="setting-label-wrap">
            <label for="settingAutoScroll">Auto-Scroll When Batch Ends</label>
            <span class="setting-sub">
              Scrolls down to load more matches until Max Removals
            </span>
          </div>
          <label class="switch">
            <input id="settingAutoScroll" type="checkbox" checked />
            <span class="slider"></span>
          </label>
        </div>

        <div class="divider"></div>

        <div class="row">
          <label for="settingScrollMode">Load More Behavior</label>
          <select id="settingScrollMode">
            <option value="until_matches" selected>Find up to N matches</option>
            <option value="fixed_steps">Fixed number of scrolls</option>
          </select>
        </div>

        <div id="scrollTargetRow" class="row">
          <div class="setting-label-wrap">
            <label for="settingScrollTarget">Target Matches Before Stop</label>
            <span class="setting-sub">Stops scrolling once this many matches load</span>
          </div>
          <input id="settingScrollTarget" type="number" min="1" max="500" value="50" />
        </div>

        <div id="scrollStepsRow" class="row" style="display: none;">
          <div class="setting-label-wrap">
            <label for="settingScrollSteps">Scrolls per Click</label>
            <span class="setting-sub">How many scroll steps each click runs</span>
          </div>
          <input id="settingScrollSteps" type="number" min="1" max="100" value="10" />
        </div>

        <div class="divider"></div>

        <div class="row">
          <label for="settingPauseSeconds">Pause Between Removals (sec)</label>
          <input id="settingPauseSeconds" type="number" min="3" max="120" value="10" />
        </div>

        <div class="row">
          <div class="setting-label-wrap">
            <label for="settingJitterSeconds">Random Extra Delay (0–N sec)</label>
            <span class="setting-sub">Adds random jitter to look natural</span>
          </div>
          <input id="settingJitterSeconds" type="number" min="0" max="30" value="2" />
        </div>

        <div class="row">
          <div class="setting-label-wrap">
            <label for="settingCooldownEvery">Safety Cooldown Every N</label>
            <span class="setting-sub">25–35s extra pause every N (0 = off)</span>
          </div>
          <input id="settingCooldownEvery" type="number" min="0" max="50" value="10" />
        </div>

        <div class="row">
          <label for="settingMaxRemovals">Max Removals per Session</label>
          <input id="settingMaxRemovals" type="number" min="1" max="500" value="50" />
        </div>

        <div class="row">
          <div class="setting-label-wrap">
            <label for="settingMaxErrors">Stop After Consecutive Errors</label>
            <span class="setting-sub">Auto-halts on repeated UI/account failures</span>
          </div>
          <input id="settingMaxErrors" type="number" min="1" max="10" value="3" />
        </div>
      </div>

      <div class="settings-footer">
        <button id="clearHistoryBtn" class="btn-secondary" type="button">
          Clear History (0)
        </button>
        <button id="resetDefaultsBtn" class="btn-secondary" type="button">
          Reset Defaults
        </button>
        <button id="backToMainBtn" class="btn-primary span-2" type="button">
          Done &amp; Return
        </button>
      </div>
    </div>

    <script src="popup.js"><\/script>
  </body>
</html>
`},{name:`popup.js`,content:`const SETTINGS_STORAGE_KEY = "ffr_settings";
const HISTORY_STORAGE_KEY = "ffr_removed_history";
const EXCLUDED_STORAGE_KEY = "ffr_excluded_friends";

const DEFAULT_SETTINGS = {
  dryRun: true,
  mutualMode: "zero",
  lessThan: 5,
  pauseSeconds: 10,
  jitterSeconds: 2,
  cooldownEvery: 10,
  maxRemovals: 50,
  maxConsecutiveErrors: 3,
  skipAlreadyRemoved: true,
  skipFailedOnRetry: true,
  autoScrollOnEmpty: true,
  scrollMode: "until_matches",
  scrollTargetMatches: 50,
  scrollSteps: 10
};

const mainView = document.getElementById("mainView");
const settingsView = document.getElementById("settingsView");
const settingsToggleBtn = document.getElementById("settingsToggleBtn");
const openSettingsLink = document.getElementById("openSettingsLink");
const backToMainBtn = document.getElementById("backToMainBtn");
const settingsSavedMsg = document.getElementById("settingsSavedMsg");

const scrollBtn = document.getElementById("scrollBtn");
const scanBtn = document.getElementById("scanBtn");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

const dryRunToggle = document.getElementById("dryRunToggle");
const dryRunHint = document.getElementById("dryRunHint");
const mutualModeSelect = document.getElementById("mutualMode");
const lessThanRow = document.getElementById("lessThanRow");
const lessThanInput = document.getElementById("lessThanInput");
const lessThanHint = document.getElementById("lessThanHint");
const pauseSecondsInput = document.getElementById("pauseSeconds");
const maxRemovalsInput = document.getElementById("maxRemovals");
const settingsSummaryEl = document.getElementById("settingsSummary");

const settingSkipRemoved = document.getElementById("settingSkipRemoved");
const settingSkipFailed = document.getElementById("settingSkipFailed");
const settingAutoScroll = document.getElementById("settingAutoScroll");
const settingScrollMode = document.getElementById("settingScrollMode");
const scrollTargetRow = document.getElementById("scrollTargetRow");
const settingScrollTarget = document.getElementById("settingScrollTarget");
const scrollStepsRow = document.getElementById("scrollStepsRow");
const settingScrollSteps = document.getElementById("settingScrollSteps");
const settingPauseSeconds = document.getElementById("settingPauseSeconds");
const settingJitterSeconds = document.getElementById("settingJitterSeconds");
const settingCooldownEvery = document.getElementById("settingCooldownEvery");
const settingMaxRemovals = document.getElementById("settingMaxRemovals");
const settingMaxErrors = document.getElementById("settingMaxErrors");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const resetDefaultsBtn = document.getElementById("resetDefaultsBtn");

const statusBadge = document.getElementById("statusBadge");
const scannedCountEl = document.getElementById("scannedCount");
const matchedCountEl = document.getElementById("matchedCount");
const targetStatLabel = document.getElementById("targetStatLabel");
const removedCountEl = document.getElementById("removedCount");

const tabMatchesBtn = document.getElementById("tabMatchesBtn");
const tabExcludedBtn = document.getElementById("tabExcludedBtn");
const tabLogBtn = document.getElementById("tabLogBtn");
const tabRemovedBtn = document.getElementById("tabRemovedBtn");

const panelMatches = document.getElementById("panelMatches");
const panelExcluded = document.getElementById("panelExcluded");
const panelLog = document.getElementById("panelLog");
const panelRemoved = document.getElementById("panelRemoved");

const selectAllBtn = document.getElementById("selectAllBtn");
const unselectAllBtn = document.getElementById("unselectAllBtn");
const selectedMatchCounter = document.getElementById("selectedMatchCounter");
const matchesListEl = document.getElementById("matchesList");

const addExcludeForm = document.getElementById("addExcludeForm");
const excludeNameInput = document.getElementById("excludeNameInput");
const clearExcludedBtn = document.getElementById("clearExcludedBtn");
const excludedListEl = document.getElementById("excludedList");

const logEl = document.getElementById("log");
const removedListEl = document.getElementById("removedList");
const exportLogBtn = document.getElementById("exportLogBtn");
const clearLogBtn = document.getElementById("clearLogBtn");
const exportRemovedBtn = document.getElementById("exportRemovedBtn");
const clearRemovedTabBtn = document.getElementById("clearRemovedTabBtn");

let activeTabId = null;
let latestState = null;
let activeTab = "log";
let showingSettings = false;
let isCurrentlyBusy = false;
let currentSettings = { ...DEFAULT_SETTINGS };
let savedHistory = [];
let excludedFriends = [];
let latestMatchedFriends = [];
let knownMatchKeys = new Set();
let selectedMatchKeys = new Set();
let savedFeedbackTimer = null;

function clampInt(value, min, max, fallback) {
  const n = parseInt(value, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeSettings(raw = {}) {
  return {
    dryRun: typeof raw.dryRun === "boolean" ? raw.dryRun : DEFAULT_SETTINGS.dryRun,
    mutualMode: raw.mutualMode === "less_than" ? "less_than" : "zero",
    lessThan: clampInt(raw.lessThan, 1, 5000, DEFAULT_SETTINGS.lessThan),
    pauseSeconds: clampInt(raw.pauseSeconds, 3, 120, DEFAULT_SETTINGS.pauseSeconds),
    jitterSeconds: clampInt(raw.jitterSeconds, 0, 30, DEFAULT_SETTINGS.jitterSeconds),
    cooldownEvery: clampInt(raw.cooldownEvery, 0, 50, DEFAULT_SETTINGS.cooldownEvery),
    maxRemovals: clampInt(raw.maxRemovals, 1, 500, DEFAULT_SETTINGS.maxRemovals),
    maxConsecutiveErrors: clampInt(
      raw.maxConsecutiveErrors,
      1,
      10,
      DEFAULT_SETTINGS.maxConsecutiveErrors
    ),
    skipAlreadyRemoved:
      typeof raw.skipAlreadyRemoved === "boolean"
        ? raw.skipAlreadyRemoved
        : DEFAULT_SETTINGS.skipAlreadyRemoved,
    skipFailedOnRetry:
      typeof raw.skipFailedOnRetry === "boolean"
        ? raw.skipFailedOnRetry
        : DEFAULT_SETTINGS.skipFailedOnRetry,
    autoScrollOnEmpty:
      typeof raw.autoScrollOnEmpty === "boolean"
        ? raw.autoScrollOnEmpty
        : DEFAULT_SETTINGS.autoScrollOnEmpty,
    scrollMode: raw.scrollMode === "fixed_steps" ? "fixed_steps" : "until_matches",
    scrollTargetMatches: clampInt(
      raw.scrollTargetMatches,
      1,
      500,
      DEFAULT_SETTINGS.scrollTargetMatches
    ),
    scrollSteps: clampInt(raw.scrollSteps, 1, 100, DEFAULT_SETTINGS.scrollSteps)
  };
}

function storageGet(keys) {
  return new Promise((resolve) => {
    if (!chrome?.storage?.local) {
      resolve({});
      return;
    }
    chrome.storage.local.get(keys, (res) => resolve(res || {}));
  });
}

function storageSet(values) {
  return new Promise((resolve) => {
    if (!chrome?.storage?.local) {
      resolve();
      return;
    }
    chrome.storage.local.set(values, () => resolve());
  });
}

function flashSavedPill() {
  settingsSavedMsg.classList.add("visible");
  if (savedFeedbackTimer) clearTimeout(savedFeedbackTimer);
  savedFeedbackTimer = setTimeout(() => {
    settingsSavedMsg.classList.remove("visible");
  }, 1400);
}

function applySettingsToInputs(settings) {
  dryRunToggle.checked = settings.dryRun;
  mutualModeSelect.value = settings.mutualMode;
  lessThanInput.value = String(settings.lessThan);
  pauseSecondsInput.value = String(settings.pauseSeconds);
  maxRemovalsInput.value = String(settings.maxRemovals);

  settingSkipRemoved.checked = settings.skipAlreadyRemoved;
  settingSkipFailed.checked = settings.skipFailedOnRetry;
  settingAutoScroll.checked = settings.autoScrollOnEmpty;
  settingScrollMode.value = settings.scrollMode;
  settingScrollTarget.value = String(settings.scrollTargetMatches);
  settingScrollSteps.value = String(settings.scrollSteps);
  settingPauseSeconds.value = String(settings.pauseSeconds);
  settingJitterSeconds.value = String(settings.jitterSeconds);
  settingCooldownEvery.value = String(settings.cooldownEvery);
  settingMaxRemovals.value = String(settings.maxRemovals);
  settingMaxErrors.value = String(settings.maxConsecutiveErrors);
}

function syncStartButtonLabel() {
  if (currentSettings.dryRun) {
    startBtn.textContent = "Highlight Matches";
    return;
  }
  if (latestMatchedFriends.length > 0) {
    startBtn.textContent = \`Unfriend (\${selectedMatchKeys.size})\`;
  } else {
    startBtn.textContent = "Start Unfriending";
  }
}

function syncSettingsUI() {
  const s = currentSettings;
  const isLessThan = s.mutualMode === "less_than";
  const isFixedScroll = s.scrollMode === "fixed_steps";

  lessThanRow.style.display = isLessThan ? "flex" : "none";
  lessThanHint.textContent = s.lessThan === 1 ? "(0 mutuals only)" : \`(0–\${s.lessThan - 1} mutuals)\`;

  scrollTargetRow.style.display = isFixedScroll ? "none" : "flex";
  scrollStepsRow.style.display = isFixedScroll ? "flex" : "none";

  dryRunHint.style.display = s.dryRun ? "block" : "none";
  targetStatLabel.textContent = isLessThan ? \`< \${s.lessThan} Mutuals\` : "0 Mutuals";
  syncStartButtonLabel();

  scrollBtn.textContent = isFixedScroll
    ? \`Load More (\${s.scrollSteps} Scrolls)\`
    : \`Load More (Find \${s.scrollTargetMatches})\`;

  const scrollSummary = isFixedScroll
    ? \`\${s.scrollSteps} scrolls\`
    : \`Find \${s.scrollTargetMatches}\`;
  settingsSummaryEl.textContent = \`Load: \${scrollSummary} · Excluded: \${excludedFriends.length}\`;
}

function setSettingsView(open) {
  showingSettings = open;
  mainView.style.display = open ? "none" : "block";
  settingsView.style.display = open ? "block" : "none";
  settingsToggleBtn.textContent = open ? "Back" : "Settings";
  settingsToggleBtn.classList.toggle("active", open);
}

function appendLog(message, level = "info") {
  const entry = document.createElement("div");
  entry.className = \`log-entry \${level !== "info" ? \`log-\${level}\` : ""}\`;
  entry.textContent = message;
  logEl.appendChild(entry);
  logEl.scrollTop = logEl.scrollHeight;
}

function renderLogs(logs = []) {
  logEl.textContent = "";
  for (const item of logs) {
    appendLog(item.text, item.level);
  }
}

function syncMatchesSelection(matchedFriends = []) {
  const list = Array.isArray(matchedFriends) ? matchedFriends : [];
  latestMatchedFriends = list;
  const activeKeySet = new Set(list.map((f) => f.key));

  for (const existingKey of Array.from(selectedMatchKeys)) {
    if (!activeKeySet.has(existingKey)) {
      selectedMatchKeys.delete(existingKey);
    }
  }

  for (const friend of list) {
    if (!knownMatchKeys.has(friend.key)) {
      selectedMatchKeys.add(friend.key);
    }
  }

  knownMatchKeys = activeKeySet;
}

function renderMatchesList() {
  tabMatchesBtn.textContent = \`Matches (\${latestMatchedFriends.length})\`;
  selectedMatchCounter.textContent = \`\${selectedMatchKeys.size} of \${latestMatchedFriends.length} selected\`;
  selectAllBtn.disabled = isCurrentlyBusy || latestMatchedFriends.length === 0;
  unselectAllBtn.disabled = isCurrentlyBusy || selectedMatchKeys.size === 0;
  syncStartButtonLabel();

  matchesListEl.textContent = "";

  if (latestMatchedFriends.length === 0) {
    const empty = document.createElement("div");
    empty.className = "list-empty";
    empty.textContent =
      "No scanned matches yet. Click Load More or Scan Loaded Friends to choose friends.";
    matchesListEl.appendChild(empty);
    return;
  }

  for (const friend of latestMatchedFriends) {
    const row = document.createElement("div");
    row.className = "friend-item";

    const label = document.createElement("label");
    label.className = "friend-check";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = selectedMatchKeys.has(friend.key);
    checkbox.disabled = isCurrentlyBusy;
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        selectedMatchKeys.add(friend.key);
      } else {
        selectedMatchKeys.delete(friend.key);
      }
      selectedMatchCounter.textContent = \`\${selectedMatchKeys.size} of \${latestMatchedFriends.length} selected\`;
      unselectAllBtn.disabled = isCurrentlyBusy || selectedMatchKeys.size === 0;
      syncStartButtonLabel();
    });

    const info = document.createElement("div");
    info.className = "friend-info";

    const nameSpan = document.createElement("span");
    nameSpan.className = "friend-name";
    nameSpan.textContent = friend.name;
    nameSpan.title = friend.name;

    const subSpan = document.createElement("span");
    subSpan.className = "friend-sub";
    const count = typeof friend.mutualCount === "number" ? friend.mutualCount : 0;
    subSpan.textContent = \`\${count} mutual friend\${count === 1 ? "" : "s"}\`;

    info.appendChild(nameSpan);
    info.appendChild(subSpan);
    label.appendChild(checkbox);
    label.appendChild(info);

    const excludeBtn = document.createElement("button");
    excludeBtn.type = "button";
    excludeBtn.className = "item-action-btn";
    excludeBtn.textContent = "Exclude";
    excludeBtn.title = "Save to Exclude list so this friend is always skipped";
    excludeBtn.disabled = isCurrentlyBusy;
    excludeBtn.addEventListener("click", () => {
      excludeScannedFriend(friend);
    });

    row.appendChild(label);
    row.appendChild(excludeBtn);
    matchesListEl.appendChild(row);
  }
}

function renderExcludedList(list = excludedFriends) {
  excludedFriends = Array.isArray(list) ? list : [];
  tabExcludedBtn.textContent = \`Excluded (\${excludedFriends.length})\`;
  clearExcludedBtn.disabled = isCurrentlyBusy || excludedFriends.length === 0;
  syncSettingsUI();

  excludedListEl.textContent = "";

  if (excludedFriends.length === 0) {
    const empty = document.createElement("div");
    empty.className = "list-empty";
    empty.textContent =
      "No excluded friends saved. Click Exclude on any match or type a friend's name above to protect them forever.";
    excludedListEl.appendChild(empty);
    return;
  }

  for (let i = 0; i < excludedFriends.length; i++) {
    const item = excludedFriends[i];
    const row = document.createElement("div");
    row.className = "friend-item";

    const info = document.createElement("div");
    info.className = "friend-info";

    const nameSpan = document.createElement("span");
    nameSpan.className = "friend-name";
    nameSpan.textContent = item.name;
    nameSpan.title = item.name;

    const subSpan = document.createElement("span");
    subSpan.className = "friend-sub";
    const parts = [];
    if (item.key) parts.push("Profile & name saved");
    else parts.push("Name saved");
    if (item.addedAt) parts.push(item.addedAt);
    subSpan.textContent = parts.join(" · ");

    info.appendChild(nameSpan);
    info.appendChild(subSpan);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "item-action-btn";
    removeBtn.textContent = "Remove";
    removeBtn.disabled = isCurrentlyBusy;
    removeBtn.addEventListener("click", () => {
      removeExcludedFriend(i);
    });

    row.appendChild(info);
    row.appendChild(removeBtn);
    excludedListEl.appendChild(row);
  }
}

function renderRemovedFriends(removedFriends = []) {
  const list = Array.isArray(removedFriends) ? removedFriends : [];
  savedHistory = list;

  removedListEl.textContent = "";
  tabRemovedBtn.textContent = \`Removed (\${list.length})\`;
  clearHistoryBtn.textContent = \`Clear History (\${list.length})\`;

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-removed";
    empty.textContent = "No removed friends saved in history yet.";
    removedListEl.appendChild(empty);
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const row = document.createElement("div");
    row.className = "log-entry log-success";
    const stamp = item.date ? \`\${item.date} \${item.time || ""}\`.trim() : item.time || "";
    const mutualNote =
      typeof item.mutuals === "number"
        ? \` (\${item.mutuals} mutual\${item.mutuals === 1 ? "" : "s"})\`
        : "";
    row.textContent = \`\${i + 1}. [\${stamp}] Removed: \${item.name}\${mutualNote}\`;
    removedListEl.appendChild(row);
  }
  removedListEl.scrollTop = removedListEl.scrollHeight;
}

function switchTab(tab) {
  activeTab = tab;
  panelMatches.style.display = tab === "matches" ? "block" : "none";
  panelExcluded.style.display = tab === "excluded" ? "block" : "none";
  panelLog.style.display = tab === "log" ? "block" : "none";
  panelRemoved.style.display = tab === "removed" ? "block" : "none";

  tabMatchesBtn.classList.toggle("active", tab === "matches");
  tabExcludedBtn.classList.toggle("active", tab === "excluded");
  tabLogBtn.classList.toggle("active", tab === "log");
  tabRemovedBtn.classList.toggle("active", tab === "removed");
}

function updateUI(state) {
  if (!state) return;
  latestState = state;

  const isBusy = Boolean(state.isRunning || state.isScrolling);
  isCurrentlyBusy = isBusy;

  scannedCountEl.textContent = String(state.scanned ?? 0);
  matchedCountEl.textContent = String(state.matchedCount ?? 0);
  removedCountEl.textContent = String(state.sessionRemoved ?? state.removed ?? 0);
  statusBadge.textContent = state.phase || (isBusy ? "Running" : "Idle");

  scrollBtn.disabled = isBusy;
  scanBtn.disabled = isBusy;
  startBtn.disabled = isBusy;
  dryRunToggle.disabled = isBusy;
  mutualModeSelect.disabled = isBusy;
  lessThanInput.disabled = isBusy;
  pauseSecondsInput.disabled = isBusy;
  maxRemovalsInput.disabled = isBusy;

  settingSkipRemoved.disabled = isBusy;
  settingSkipFailed.disabled = isBusy;
  settingAutoScroll.disabled = isBusy;
  settingScrollMode.disabled = isBusy;
  settingScrollTarget.disabled = isBusy;
  settingScrollSteps.disabled = isBusy;
  settingPauseSeconds.disabled = isBusy;
  settingJitterSeconds.disabled = isBusy;
  settingCooldownEvery.disabled = isBusy;
  settingMaxRemovals.disabled = isBusy;
  settingMaxErrors.disabled = isBusy;
  clearHistoryBtn.disabled = isBusy;
  resetDefaultsBtn.disabled = isBusy;
  clearRemovedTabBtn.disabled = isBusy;
  excludeNameInput.disabled = isBusy;

  stopBtn.disabled = !isBusy;

  if (isBusy && state.settings) {
    currentSettings = normalizeSettings(state.settings);
    applySettingsToInputs(currentSettings);
  }

  if (Array.isArray(state.matchedFriends)) {
    syncMatchesSelection(state.matchedFriends);
  }
  if (Array.isArray(state.excludedFriends)) {
    excludedFriends = state.excludedFriends;
  }

  syncSettingsUI();
  renderMatchesList();
  renderExcludedList(excludedFriends);

  if (Array.isArray(state.logs)) {
    renderLogs(state.logs);
  }
  if (Array.isArray(state.removedFriends)) {
    renderRemovedFriends(state.removedFriends);
  }
}

async function getFacebookTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id || !tab.url) {
    throw new Error("No active tab detected.");
  }

  let hostname = "";
  try {
    hostname = new URL(tab.url).hostname;
  } catch {
    throw new Error("Invalid tab URL.");
  }

  if (hostname !== "facebook.com" && !hostname.endsWith(".facebook.com")) {
    throw new Error("Open your Facebook Friends page first (facebook.com).");
  }

  return tab.id;
}

async function ensureContentScript(tabId) {
  await chrome.scripting.executeScript({
    target: { tabId },
    files: ["content.js"]
  });
}

async function sendCommand(payload) {
  const tabId = await getFacebookTab();
  activeTabId = tabId;
  await ensureContentScript(tabId);
  return chrome.tabs.sendMessage(tabId, payload);
}

async function saveAndSyncExcluded(nextList) {
  excludedFriends = nextList;
  await storageSet({ [EXCLUDED_STORAGE_KEY]: excludedFriends });
  renderExcludedList(excludedFriends);

  if (activeTabId) {
    try {
      const response = await sendCommand({
        type: "SYNC_EXCLUDED",
        excludedFriends
      });
      if (response?.state) {
        updateUI(response.state);
      }
    } catch {
      // Ignore if not on Facebook tab
    }
  }
}

async function excludeScannedFriend(friend) {
  const normName = (friend.name || "").trim().toLowerCase();
  const alreadySaved = excludedFriends.some(
    (ex) => (ex.key && ex.key === friend.key) || (normName && ex.name.trim().toLowerCase() === normName)
  );

  let nextList = excludedFriends;
  if (!alreadySaved) {
    nextList = [
      ...excludedFriends,
      {
        key: friend.key || null,
        name: friend.name,
        mutuals: friend.mutualCount,
        addedAt: new Date().toISOString().slice(0, 10)
      }
    ];
  }

  latestMatchedFriends = latestMatchedFriends.filter((f) => f.key !== friend.key);
  selectedMatchKeys.delete(friend.key);
  knownMatchKeys.delete(friend.key);
  renderMatchesList();

  excludedFriends = nextList;
  await storageSet({ [EXCLUDED_STORAGE_KEY]: excludedFriends });
  renderExcludedList(excludedFriends);

  if (activeTabId) {
    try {
      const response = await sendCommand({
        type: "EXCLUDE_FRIEND",
        friend
      });
      if (response?.state) {
        updateUI(response.state);
      }
    } catch {
      // Ignore if not on Facebook tab
    }
  }
}

async function removeExcludedFriend(index) {
  const nextList = excludedFriends.filter((_, i) => i !== index);
  await saveAndSyncExcluded(nextList);
}

async function persistSettings(patch, showSaved = false) {
  currentSettings = normalizeSettings({ ...currentSettings, ...patch });
  applySettingsToInputs(currentSettings);
  syncSettingsUI();
  await storageSet({ [SETTINGS_STORAGE_KEY]: currentSettings });
  if (showSaved) flashSavedPill();

  if (activeTabId) {
    try {
      await chrome.tabs.sendMessage(activeTabId, {
        type: "UPDATE_SETTINGS",
        settings: currentSettings
      });
    } catch {
      // Ignore if tab not injected yet
    }
  }
}

chrome.runtime.onMessage.addListener((message, sender) => {
  if (message?.type !== "STATUS_UPDATE") return;
  if (activeTabId && sender.tab?.id && sender.tab.id !== activeTabId) return;
  updateUI(message.state);
});

settingsToggleBtn.addEventListener("click", () => setSettingsView(!showingSettings));
openSettingsLink.addEventListener("click", () => setSettingsView(true));
backToMainBtn.addEventListener("click", () => setSettingsView(false));

dryRunToggle.addEventListener("change", () => {
  persistSettings({ dryRun: dryRunToggle.checked });
});

mutualModeSelect.addEventListener("change", () => {
  const mode = mutualModeSelect.value === "less_than" ? "less_than" : "zero";
  persistSettings({ mutualMode: mode });
  if (mode === "less_than") {
    lessThanInput.focus();
    lessThanInput.select();
  }
});

lessThanInput.addEventListener("input", () => {
  const val = clampInt(lessThanInput.value, 1, 5000, currentSettings.lessThan);
  currentSettings = { ...currentSettings, lessThan: val };
  syncSettingsUI();
});
lessThanInput.addEventListener("change", () => {
  persistSettings({
    lessThan: clampInt(lessThanInput.value, 1, 5000, DEFAULT_SETTINGS.lessThan)
  });
});

pauseSecondsInput.addEventListener("change", () => {
  persistSettings({
    pauseSeconds: clampInt(pauseSecondsInput.value, 3, 120, DEFAULT_SETTINGS.pauseSeconds)
  });
});

maxRemovalsInput.addEventListener("change", () => {
  persistSettings({
    maxRemovals: clampInt(maxRemovalsInput.value, 1, 500, DEFAULT_SETTINGS.maxRemovals)
  });
});

// Detailed Settings panel listeners
settingSkipRemoved.addEventListener("change", () => {
  persistSettings({ skipAlreadyRemoved: settingSkipRemoved.checked }, true);
});
settingSkipFailed.addEventListener("change", () => {
  persistSettings({ skipFailedOnRetry: settingSkipFailed.checked }, true);
});
settingAutoScroll.addEventListener("change", () => {
  persistSettings({ autoScrollOnEmpty: settingAutoScroll.checked }, true);
});
settingScrollMode.addEventListener("change", () => {
  const mode = settingScrollMode.value === "fixed_steps" ? "fixed_steps" : "until_matches";
  persistSettings({ scrollMode: mode }, true);
});
settingScrollTarget.addEventListener("change", () => {
  persistSettings(
    {
      scrollTargetMatches: clampInt(
        settingScrollTarget.value,
        1,
        500,
        DEFAULT_SETTINGS.scrollTargetMatches
      )
    },
    true
  );
});
settingScrollSteps.addEventListener("change", () => {
  persistSettings(
    {
      scrollSteps: clampInt(settingScrollSteps.value, 1, 100, DEFAULT_SETTINGS.scrollSteps)
    },
    true
  );
});
settingPauseSeconds.addEventListener("change", () => {
  persistSettings(
    {
      pauseSeconds: clampInt(settingPauseSeconds.value, 3, 120, DEFAULT_SETTINGS.pauseSeconds)
    },
    true
  );
});
settingJitterSeconds.addEventListener("change", () => {
  persistSettings(
    {
      jitterSeconds: clampInt(settingJitterSeconds.value, 0, 30, DEFAULT_SETTINGS.jitterSeconds)
    },
    true
  );
});
settingCooldownEvery.addEventListener("change", () => {
  persistSettings(
    {
      cooldownEvery: clampInt(settingCooldownEvery.value, 0, 50, DEFAULT_SETTINGS.cooldownEvery)
    },
    true
  );
});
settingMaxRemovals.addEventListener("change", () => {
  persistSettings(
    {
      maxRemovals: clampInt(settingMaxRemovals.value, 1, 500, DEFAULT_SETTINGS.maxRemovals)
    },
    true
  );
});
settingMaxErrors.addEventListener("change", () => {
  persistSettings(
    {
      maxConsecutiveErrors: clampInt(
        settingMaxErrors.value,
        1,
        10,
        DEFAULT_SETTINGS.maxConsecutiveErrors
      )
    },
    true
  );
});

async function handleClearHistory() {
  await storageSet({ [HISTORY_STORAGE_KEY]: [] });
  renderRemovedFriends([]);
  if (activeTabId) {
    try {
      const response = await sendCommand({ type: "CLEAR_HISTORY" });
      updateUI(response?.state);
    } catch {
      // Ignore if not on Facebook tab
    }
  }
  flashSavedPill();
}

clearHistoryBtn.addEventListener("click", handleClearHistory);
clearRemovedTabBtn.addEventListener("click", handleClearHistory);

resetDefaultsBtn.addEventListener("click", async () => {
  await persistSettings({ ...DEFAULT_SETTINGS }, true);
});

tabMatchesBtn.addEventListener("click", () => switchTab("matches"));
tabExcludedBtn.addEventListener("click", () => switchTab("excluded"));
tabLogBtn.addEventListener("click", () => switchTab("log"));
tabRemovedBtn.addEventListener("click", () => switchTab("removed"));

selectAllBtn.addEventListener("click", () => {
  selectedMatchKeys = new Set(latestMatchedFriends.map((f) => f.key));
  renderMatchesList();
});

unselectAllBtn.addEventListener("click", () => {
  selectedMatchKeys.clear();
  renderMatchesList();
});

addExcludeForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const rawName = excludeNameInput.value.trim();
  if (!rawName) return;

  const norm = rawName.toLowerCase();
  const exists = excludedFriends.some((ex) => ex.name.trim().toLowerCase() === norm);
  if (!exists) {
    const nextList = [
      ...excludedFriends,
      {
        key: null,
        name: rawName,
        addedAt: new Date().toISOString().slice(0, 10)
      }
    ];
    await saveAndSyncExcluded(nextList);
  }
  excludeNameInput.value = "";
});

clearExcludedBtn.addEventListener("click", async () => {
  await saveAndSyncExcluded([]);
});

scrollBtn.addEventListener("click", async () => {
  knownMatchKeys.clear();
  selectedMatchKeys.clear();
  switchTab("log");
  try {
    const response = await sendCommand({
      type: "SCROLL_MORE",
      settings: currentSettings
    });
    updateUI(response?.state);
  } catch (err) {
    appendLog(\`[Error] \${err.message}\`, "error");
  }
});

scanBtn.addEventListener("click", async () => {
  knownMatchKeys.clear();
  selectedMatchKeys.clear();
  try {
    const response = await sendCommand({
      type: "SCAN",
      settings: currentSettings
    });
    updateUI(response?.state);
    if ((response?.state?.matchedFriends || []).length > 0) {
      switchTab("matches");
    }
  } catch (err) {
    appendLog(\`[Error] \${err.message}\`, "error");
  }
});

startBtn.addEventListener("click", async () => {
  if (!currentSettings.dryRun && latestMatchedFriends.length > 0 && selectedMatchKeys.size === 0) {
    switchTab("matches");
    appendLog("No friends checked in Matches. Check at least one friend or click Select All.", "warn");
    return;
  }

  const selectedKeys = Array.from(selectedMatchKeys);
  const unselectedKeys = latestMatchedFriends
    .filter((f) => !selectedMatchKeys.has(f.key))
    .map((f) => f.key);

  if (!currentSettings.dryRun) {
    switchTab("log");
  }

  try {
    const response = await sendCommand({
      type: "START",
      settings: currentSettings,
      selectedKeys,
      unselectedKeys
    });
    updateUI(response?.state);
  } catch (err) {
    appendLog(\`[Error] \${err.message}\`, "error");
  }
});

stopBtn.addEventListener("click", async () => {
  try {
    const response = await sendCommand({ type: "STOP" });
    updateUI(response?.state);
  } catch (err) {
    appendLog(\`[Error] \${err.message}\`, "error");
  }
});

function handleExportLog() {
  const logsText = (latestState?.logs || []).map((l) => l.text).join("\\n");
  const historyToExport = latestState?.removedFriends || savedHistory || [];
  const excludedToExport = latestState?.excludedFriends || excludedFriends || [];

  const removedText = historyToExport
    .map((r, i) => {
      const stamp = r.date ? \`\${r.date} \${r.time || ""}\`.trim() : r.time || "";
      return \`\${i + 1}. [\${stamp}] \${r.name}\${r.key ? \` (\${r.key})\` : ""}\`;
    })
    .join("\\n");

  const excludedText = excludedToExport
    .map((e, i) => \`\${i + 1}. \${e.name}\${e.key ? \` (\${e.key})\` : ""}\`)
    .join("\\n");

  const fullText = [
    "=== EXCLUDED FRIENDS (PROTECTED) ===",
    excludedText || "(none)",
    "",
    "=== REMOVED FRIENDS HISTORY ===",
    removedText || "(none)",
    "",
    "=== SESSION LOG ===",
    logsText || "(empty)"
  ].join("\\n");

  const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = \`facebook-friend-remover-log-\${new Date().toISOString().slice(0, 10)}.txt\`;
  a.click();
  URL.revokeObjectURL(url);
}

exportLogBtn.addEventListener("click", handleExportLog);
exportRemovedBtn.addEventListener("click", handleExportLog);

clearLogBtn.addEventListener("click", async () => {
  logEl.textContent = "";
  if (activeTabId) {
    try {
      const response = await sendCommand({ type: "CLEAR_LOGS" });
      updateUI(response?.state);
    } catch {
      // Ignore if tab is not ready
    }
  }
});

document.addEventListener("DOMContentLoaded", async () => {
  switchTab(activeTab);

  const stored = await storageGet([
    SETTINGS_STORAGE_KEY,
    HISTORY_STORAGE_KEY,
    EXCLUDED_STORAGE_KEY
  ]);

  if (stored[SETTINGS_STORAGE_KEY]) {
    currentSettings = normalizeSettings(stored[SETTINGS_STORAGE_KEY]);
  }
  if (Array.isArray(stored[EXCLUDED_STORAGE_KEY])) {
    excludedFriends = stored[EXCLUDED_STORAGE_KEY];
  }
  if (Array.isArray(stored[HISTORY_STORAGE_KEY])) {
    savedHistory = stored[HISTORY_STORAGE_KEY];
  }

  applySettingsToInputs(currentSettings);
  syncSettingsUI();
  renderExcludedList(excludedFriends);
  renderRemovedFriends(savedHistory);
  renderMatchesList();

  try {
    const response = await sendCommand({
      type: "GET_STATUS",
      settings: currentSettings
    });
    updateUI(response?.state);
    if (!response?.state?.logs?.length) {
      appendLog("Ready. Scan friends, choose who to remove or exclude, then Start.");
    }
  } catch (err) {
    scrollBtn.disabled = true;
    scanBtn.disabled = true;
    startBtn.disabled = true;
    stopBtn.disabled = true;
    appendLog(err.message, "warn");
  }
});
`},{name:`content.js`,content:`(() => {
  if (window.__fbFriendRemoverLoaded) {
    return;
  }
  window.__fbFriendRemoverLoaded = true;

  const MAX_LOGS = 400;
  const MAX_HISTORY = 5000;
  const SETTINGS_STORAGE_KEY = "ffr_settings";
  const HISTORY_STORAGE_KEY = "ffr_removed_history";
  const EXCLUDED_STORAGE_KEY = "ffr_excluded_friends";
  const MUTUAL_REGEX = /mutual friends?/i;
  const HUD_ID = "facebook-friend-remover-hud";

  const DEFAULT_SETTINGS = {
    dryRun: true,
    mutualMode: "zero",
    lessThan: 5,
    pauseSeconds: 10,
    jitterSeconds: 2,
    cooldownEvery: 10,
    maxRemovals: 50,
    maxConsecutiveErrors: 3,
    skipAlreadyRemoved: true,
    skipFailedOnRetry: true,
    autoScrollOnEmpty: true,
    scrollMode: "until_matches",
    scrollTargetMatches: 50,
    scrollSteps: 10
  };

  const state = {
    isRunning: false,
    shouldStop: false,
    isScrolling: false,
    settings: { ...DEFAULT_SETTINGS },
    phase: "Idle",
    scanned: 0,
    matchedCount: 0,
    removed: 0,
    sessionRemoved: 0,
    matchedFriends: [],
    excludedFriends: [],
    removedFriends: [],
    logs: []
  };

  let removedKeys = new Set();
  let excludedKeySet = new Set();
  let excludedNameSet = new Set();
  const runUnselectedKeys = new Set();
  const sessionFailedKeys = new Set();
  let storageLoaded = false;
  let sleepResolver = null;

  function clampInt(value, min, max, fallback) {
    const n = parseInt(value, 10);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function normalizeSettings(raw = {}) {
    return {
      dryRun: typeof raw.dryRun === "boolean" ? raw.dryRun : state.settings.dryRun,
      mutualMode: raw.mutualMode === "less_than" ? "less_than" : "zero",
      lessThan: clampInt(raw.lessThan, 1, 5000, DEFAULT_SETTINGS.lessThan),
      pauseSeconds: clampInt(raw.pauseSeconds, 3, 120, DEFAULT_SETTINGS.pauseSeconds),
      jitterSeconds: clampInt(raw.jitterSeconds, 0, 30, DEFAULT_SETTINGS.jitterSeconds),
      cooldownEvery: clampInt(raw.cooldownEvery, 0, 50, DEFAULT_SETTINGS.cooldownEvery),
      maxRemovals: clampInt(raw.maxRemovals, 1, 500, DEFAULT_SETTINGS.maxRemovals),
      maxConsecutiveErrors: clampInt(
        raw.maxConsecutiveErrors,
        1,
        10,
        DEFAULT_SETTINGS.maxConsecutiveErrors
      ),
      skipAlreadyRemoved:
        typeof raw.skipAlreadyRemoved === "boolean"
          ? raw.skipAlreadyRemoved
          : DEFAULT_SETTINGS.skipAlreadyRemoved,
      skipFailedOnRetry:
        typeof raw.skipFailedOnRetry === "boolean"
          ? raw.skipFailedOnRetry
          : DEFAULT_SETTINGS.skipFailedOnRetry,
      autoScrollOnEmpty:
        typeof raw.autoScrollOnEmpty === "boolean"
          ? raw.autoScrollOnEmpty
          : DEFAULT_SETTINGS.autoScrollOnEmpty,
      scrollMode: raw.scrollMode === "fixed_steps" ? "fixed_steps" : "until_matches",
      scrollTargetMatches: clampInt(
        raw.scrollTargetMatches,
        1,
        500,
        DEFAULT_SETTINGS.scrollTargetMatches
      ),
      scrollSteps: clampInt(raw.scrollSteps, 1, 100, DEFAULT_SETTINGS.scrollSteps)
    };
  }

  function storageGet(keys) {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== "undefined" && chrome.storage?.local) {
          chrome.storage.local.get(keys, (res) => resolve(res || {}));
          return;
        }
      } catch {
        // Fallback to empty if unavailable
      }
      resolve({});
    });
  }

  function storageSet(values) {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== "undefined" && chrome.storage?.local) {
          chrome.storage.local.set(values, () => resolve());
          return;
        }
      } catch {
        // Ignore storage write errors
      }
      resolve();
    });
  }

  function rebuildExcludedSets() {
    excludedKeySet = new Set();
    excludedNameSet = new Set();
    for (const item of state.excludedFriends) {
      if (item && item.key) {
        excludedKeySet.add(item.key);
      }
      if (item && item.name) {
        const norm = item.name.trim().toLowerCase();
        if (norm) excludedNameSet.add(norm);
      }
    }
  }

  function isExcludedFriend(friend) {
    if (!friend) return false;
    if (friend.key && excludedKeySet.has(friend.key)) return true;
    const norm = (friend.name || "").trim().toLowerCase();
    return Boolean(norm && excludedNameSet.has(norm));
  }

  async function ensureStorageLoaded(force = false) {
    if (storageLoaded && !force) return;
    const data = await storageGet([
      SETTINGS_STORAGE_KEY,
      HISTORY_STORAGE_KEY,
      EXCLUDED_STORAGE_KEY
    ]);

    if (data[SETTINGS_STORAGE_KEY]) {
      state.settings = normalizeSettings(data[SETTINGS_STORAGE_KEY]);
    }

    if (Array.isArray(data[HISTORY_STORAGE_KEY])) {
      state.removedFriends = data[HISTORY_STORAGE_KEY];
      removedKeys = new Set(
        state.removedFriends.map((item) => item && item.key).filter(Boolean)
      );
    }

    if (Array.isArray(data[EXCLUDED_STORAGE_KEY])) {
      state.excludedFriends = data[EXCLUDED_STORAGE_KEY];
      rebuildExcludedSets();
    }

    storageLoaded = true;
  }

  async function saveRemovedHistory() {
    if (state.removedFriends.length > MAX_HISTORY) {
      state.removedFriends = state.removedFriends.slice(-MAX_HISTORY);
      removedKeys = new Set(
        state.removedFriends.map((item) => item && item.key).filter(Boolean)
      );
    }
    await storageSet({ [HISTORY_STORAGE_KEY]: state.removedFriends });
  }

  async function saveExcludedFriends() {
    rebuildExcludedSets();
    await storageSet({ [EXCLUDED_STORAGE_KEY]: state.excludedFriends });
  }

  function timestamp() {
    return new Date().toTimeString().slice(0, 8);
  }

  function dateStamp() {
    return new Date().toISOString().slice(0, 10);
  }

  function appendLogSilent(message, level = "info") {
    state.logs.push({
      text: \`[\${timestamp()}] \${message}\`,
      level
    });
    if (state.logs.length > MAX_LOGS) {
      state.logs.shift();
    }
  }

  function pushLog(message, level = "info") {
    appendLogSilent(message, level);
    updateHud();
    broadcastState();
  }

  function getSnapshot() {
    return {
      ...state,
      settings: { ...state.settings },
      matchedFriends: [...state.matchedFriends],
      excludedFriends: [...state.excludedFriends],
      removedFriends: [...state.removedFriends],
      logs: [...state.logs]
    };
  }

  function broadcastState() {
    try {
      chrome.runtime.sendMessage({
        type: "STATUS_UPDATE",
        state: getSnapshot()
      });
    } catch {
      // Popup may be closed; safe to ignore
    }
  }

  function ensureHud() {
    let hud = document.getElementById(HUD_ID);
    if (hud) return hud;

    hud = document.createElement("div");
    hud.id = HUD_ID;
    Object.assign(hud.style, {
      position: "fixed",
      right: "16px",
      bottom: "16px",
      zIndex: "2147483647",
      background: "#0f172a",
      color: "#f8fafc",
      border: "1px solid #334155",
      borderRadius: "10px",
      padding: "10px 14px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      fontSize: "12px",
      lineHeight: "1.4",
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.35)",
      display: "none",
      alignItems: "center",
      gap: "12px",
      maxWidth: "360px"
    });

    const textWrap = document.createElement("div");
    textWrap.id = \`\${HUD_ID}-text\`;
    textWrap.style.flex = "1";

    const stopBtn = document.createElement("button");
    stopBtn.id = \`\${HUD_ID}-stop\`;
    stopBtn.type = "button";
    stopBtn.textContent = "Stop";
    Object.assign(stopBtn.style, {
      background: "#dc2626",
      color: "#ffffff",
      border: "none",
      borderRadius: "6px",
      padding: "5px 10px",
      fontSize: "12px",
      fontWeight: "600",
      cursor: "pointer",
      flexShrink: "0"
    });
    stopBtn.addEventListener("click", () => {
      if (state.isRunning || state.isScrolling) {
        state.shouldStop = true;
        if (sleepResolver) sleepResolver();
        pushLog("Stop requested from page overlay.", "warn");
      } else {
        hud.style.display = "none";
      }
    });

    hud.appendChild(textWrap);
    hud.appendChild(stopBtn);
    document.body.appendChild(hud);
    return hud;
  }

  function updateHud() {
    const hud = document.getElementById(HUD_ID);
    if (!hud) return;

    const textEl = document.getElementById(\`\${HUD_ID}-text\`);
    const stopBtn = document.getElementById(\`\${HUD_ID}-stop\`);

    if (!state.isRunning && !state.isScrolling && state.sessionRemoved === 0) {
      hud.style.display = "none";
      return;
    }

    hud.style.display = "flex";
    if (textEl) {
      textEl.textContent = \`\${state.phase} · Session: \${state.sessionRemoved}\`;
    }
    if (stopBtn) {
      stopBtn.textContent = state.isRunning || state.isScrolling ? "Stop" : "Close";
      stopBtn.style.background = state.isRunning || state.isScrolling ? "#dc2626" : "#475569";
    }
  }

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function triggerHumanClick(el) {
    if (!el || !el.isConnected) return;
    try {
      el.focus({ preventScroll: true });
    } catch {
      // Ignore focus errors
    }
    const rect = el.getBoundingClientRect();
    const clientX = rect.left + rect.width / 2;
    const clientY = rect.top + rect.height / 2;
    const common = {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX,
      clientY,
      button: 0
    };

    try {
      el.dispatchEvent(new PointerEvent("pointerover", common));
      el.dispatchEvent(new MouseEvent("mouseover", common));
      el.dispatchEvent(new PointerEvent("pointerdown", { ...common, buttons: 1 }));
      el.dispatchEvent(new MouseEvent("mousedown", { ...common, buttons: 1 }));
      el.dispatchEvent(new PointerEvent("pointerup", common));
      el.dispatchEvent(new MouseEvent("mouseup", common));
    } catch {
      // Fallback if PointerEvent constructor fails
    }
    el.click();
  }

  function normalizeProfileUrl(href) {
    if (!href) return null;
    try {
      const url = new URL(href, window.location.origin);
      if (!url.hostname.endsWith("facebook.com")) return null;
      const path = url.pathname.replace(/\\/+$/, "");
      if (!path || path === "") return null;

      if (
        /^\\/(friends|groups|watch|marketplace|gaming|bookmarks|notifications|messages|events|pages|saved|memories|settings|help|privacy|browse|reel|stories|photo|photos|video|videos)(\\/|$)/i.test(
          path
        )
      ) {
        return null;
      }

      if (
        /^\\/[^/]+\\/(friends|mutual_friends|about|photos|videos|reels|following|followers)(\\/|$)/i.test(
          path
        )
      ) {
        return null;
      }

      if (path === "/profile.php") {
        const id = url.searchParams.get("id");
        return id ? \`/profile.php?id=\${id}\` : null;
      }

      if (/^\\/[^/]+$/.test(path)) {
        return path.toLowerCase();
      }

      return null;
    } catch {
      return null;
    }
  }

  function getUniqueProfileUrls(root) {
    const urls = new Set();
    const links = root.querySelectorAll("a[href]");
    for (const a of links) {
      const normalized = normalizeProfileUrl(a.getAttribute("href"));
      if (normalized) {
        urls.add(normalized);
      }
    }
    return urls;
  }

  function isFriendCardActionButton(btn) {
    if (!isVisible(btn)) return false;
    if (
      btn.closest(
        \`#\${HUD_ID}, [role="banner"], [role="navigation"], [role="tablist"], [role="dialog"], [role="alertdialog"], [role="menu"]\`
      )
    ) {
      return false;
    }

    const text = (btn.innerText || btn.textContent || "").trim().toLowerCase();
    const aria = (btn.getAttribute("aria-label") || "").trim().toLowerCase();
    const hasMenuPopup = btn.getAttribute("aria-haspopup") === "menu";

    if (
      /mutual|add friend|message|follow|see all|edit|privacy|find friends|friend requests|search|cancel request/i.test(
        aria
      ) ||
      /mutual|add friend|message|follow|see all|cancel request/i.test(text)
    ) {
      return false;
    }

    if (text === "friends" || aria === "friends") return true;
    if (/^(more|more options|actions|manage|friend options|options)\\b/i.test(aria)) return true;
    if (
      hasMenuPopup &&
      (text === "" || text === "..." || text === "⋯" || /more|friend|action|option/i.test(aria))
    ) {
      return true;
    }
    if (text === "" && /actions for|options for|more for/i.test(aria)) {
      return true;
    }
    return false;
  }

  function getActionButtonsInRoot(root) {
    const buttons = Array.from(root.querySelectorAll('[role="button"], button'));
    return buttons.filter(isFriendCardActionButton);
  }

  function findCardContainer(actionBtn) {
    let current = actionBtn.parentElement;
    let bestCard = null;

    for (let depth = 0; depth < 9 && current && current !== document.body; depth++) {
      if (
        current.getAttribute("role") === "main" ||
        current.querySelector('[role="tablist"]')
      ) {
        break;
      }

      const rect = current.getBoundingClientRect();
      if (rect.height > 360) {
        break;
      }

      const profileUrls = getUniqueProfileUrls(current);
      if (profileUrls.size > 1) {
        break;
      }

      if (profileUrls.size === 1 && rect.height >= 44 && rect.width >= 150) {
        bestCard = current;
      }

      current = current.parentElement;
    }

    return bestCard;
  }

  function pickPreferredActionButton(card, fallbackBtn) {
    const buttons = getActionButtonsInRoot(card);
    if (buttons.length === 0) return fallbackBtn;

    const moreBtn = buttons.find((b) => {
      const aria = (b.getAttribute("aria-label") || "").toLowerCase();
      return (
        b.getAttribute("aria-haspopup") === "menu" ||
        /more|actions|options|manage/i.test(aria)
      );
    });
    return moreBtn || buttons[0] || fallbackBtn;
  }

  function extractFriendName(card, actionBtn) {
    const links = Array.from(card.querySelectorAll("a[href]")).filter((a) =>
      Boolean(normalizeProfileUrl(a.getAttribute("href")))
    );

    for (const link of links) {
      const txt = (link.innerText || link.textContent || "").trim();
      if (!txt) continue;
      if (MUTUAL_REGEX.test(txt)) continue;
      if (/^friends$/i.test(txt)) continue;
      return txt.split("\\n")[0].trim();
    }

    const aria = (actionBtn.getAttribute("aria-label") || "").trim();
    const ariaMatch = aria.match(/(?:more options for|actions for|options for|manage)\\s+(.+)/i);
    if (ariaMatch && ariaMatch[1]) {
      return ariaMatch[1].trim();
    }

    const heading = card.querySelector('[role="heading"], h2, h3, strong');
    if (heading) {
      const txt = (heading.innerText || "").trim();
      if (txt) return txt;
    }

    const lines = (card.innerText || "")
      .split("\\n")
      .map((l) => l.trim())
      .filter((l) => l && !/^friends$/i.test(l) && !MUTUAL_REGEX.test(l));

    return lines[0] || "Unknown Friend";
  }

  function extractMutualFriendCount(cardText) {
    if (!MUTUAL_REGEX.test(cardText)) {
      return 0;
    }
    const match = cardText.match(/(\\d[\\d,]*)\\s+mutual\\s+friends?/i);
    if (match && match[1]) {
      const parsed = parseInt(match[1].replace(/,/g, ""), 10);
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
    return /\\bmutual\\s+friend\\b/i.test(cardText) ? 1 : 2;
  }

  function isCardAlreadyUnfriendedInDom(card) {
    if (!card || !card.isConnected) return true;
    if (card.dataset.fbRemoverStatus === "removed") return true;

    const btnEls = Array.from(card.querySelectorAll('[role="button"], button'));
    for (const b of btnEls) {
      const txt = (b.innerText || b.textContent || "").trim().toLowerCase();
      if (txt === "add friend" || txt === "cancel request" || txt === "follow") {
        return true;
      }
    }

    const cardText = (card.innerText || "").toLowerCase();
    if (cardText.includes("friend removed")) {
      return true;
    }
    return false;
  }

  function getCardKey(card, name) {
    const urls = getUniqueProfileUrls(card);
    if (urls.size > 0) {
      return Array.from(urls)[0];
    }
    return \`name:\${(name || "").trim().toLowerCase()}\`;
  }

  function matchesMutualFilter(mutualCount, mode, limit) {
    if (mode === "less_than") {
      return mutualCount < limit;
    }
    return mutualCount === 0;
  }

  function formatRuleLabel(mode, limit) {
    return mode === "less_than" ? \`< \${limit} mutuals\` : "0 mutuals";
  }

  function clearHighlights() {
    const highlighted = document.querySelectorAll('[data-fb-remover-highlighted="true"]');
    for (const el of highlighted) {
      el.style.border = el.dataset.fbRemoverPrevBorder || "";
      el.style.borderRadius = el.dataset.fbRemoverPrevRadius || "";
      delete el.dataset.fbRemoverHighlighted;
      delete el.dataset.fbRemoverPrevBorder;
      delete el.dataset.fbRemoverPrevRadius;
    }
  }

  function setCardBorder(card, color) {
    if (!card || !card.isConnected) return;
    if (card.dataset.fbRemoverHighlighted !== "true") {
      card.dataset.fbRemoverPrevBorder = card.style.border || "";
      card.dataset.fbRemoverPrevRadius = card.style.borderRadius || "";
      card.dataset.fbRemoverHighlighted = "true";
    }
    card.style.border = \`3px solid \${color}\`;
    card.style.borderRadius = "8px";
  }

  function scanLoadedFriends() {
    const actionButtons = getActionButtonsInRoot(document.body);
    const seenCards = new Set();
    const seenKeys = new Set();
    const friends = [];

    for (const btn of actionButtons) {
      const card = findCardContainer(btn);
      if (!card || seenCards.has(card)) continue;
      seenCards.add(card);

      if (isCardAlreadyUnfriendedInDom(card)) {
        continue;
      }

      const cardText = (card.innerText || card.textContent || "").trim();
      const mutualCount = extractMutualFriendCount(cardText);
      const preferredBtn = pickPreferredActionButton(card, btn);
      const name = extractFriendName(card, preferredBtn);
      const key = getCardKey(card, name);

      if (seenKeys.has(key)) continue;
      seenKeys.add(key);

      friends.push({
        key,
        card,
        actionBtn: preferredBtn,
        name,
        mutualCount
      });
    }

    return friends;
  }

  function rehydrateCandidate(candidate) {
    if (candidate.card?.isConnected && candidate.actionBtn?.isConnected) {
      return candidate;
    }
    const freshList = scanLoadedFriends();
    const found = freshList.find((f) => f.key === candidate.key);
    return found || null;
  }

  function detectRateLimitDialog() {
    const dialogs = Array.from(
      document.querySelectorAll('[role="dialog"], [role="alertdialog"]')
    ).filter(isVisible);

    for (const dialog of dialogs) {
      const text = (dialog.innerText || dialog.textContent || "").toLowerCase();
      if (
        /you can't use this feature|temporarily blocked|going too fast|slow down|try again later|action blocked/i.test(
          text
        )
      ) {
        return text.slice(0, 140);
      }
    }
    return null;
  }

  function waitForCondition(checkFn, timeoutMs = 5000) {
    return new Promise((resolve) => {
      const initial = checkFn();
      if (initial) {
        resolve(initial);
        return;
      }

      let settled = false;
      let observer = null;
      let pollTimer = null;
      let timeoutTimer = null;

      const finish = (result) => {
        if (settled) return;
        settled = true;
        if (observer) observer.disconnect();
        if (pollTimer) clearInterval(pollTimer);
        if (timeoutTimer) clearTimeout(timeoutTimer);
        resolve(result);
      };

      const check = () => {
        if (state.shouldStop) {
          finish(null);
          return;
        }
        const match = checkFn();
        if (match) finish(match);
      };

      observer = new MutationObserver(check);
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true
      });

      pollTimer = setInterval(check, 150);
      timeoutTimer = setTimeout(() => finish(null), timeoutMs);
    });
  }

  function interruptibleSleep(ms) {
    return new Promise((resolve) => {
      if (state.shouldStop || ms <= 0) {
        resolve();
        return;
      }
      const timer = setTimeout(() => {
        sleepResolver = null;
        resolve();
      }, ms);

      sleepResolver = () => {
        clearTimeout(timer);
        sleepResolver = null;
        resolve();
      };
    });
  }

  async function countdownSleep(totalMs, labelPrefix) {
    const endTime = Date.now() + totalMs;
    while (!state.shouldStop) {
      const remainingMs = endTime - Date.now();
      if (remainingMs <= 0) break;
      const remainingSec = Math.ceil(remainingMs / 1000);
      state.phase = \`\${labelPrefix} \${remainingSec}s\`;
      updateHud();
      await interruptibleSleep(Math.min(1000, remainingMs));
    }
  }

  function randomBetween(minMs, maxMs) {
    return Math.floor(minMs + Math.random() * (maxMs - minMs));
  }

  function hasOpenOverlay() {
    const overlays = document.querySelectorAll('[role="menu"], [role="dialog"], [role="alertdialog"]');
    for (const el of overlays) {
      if (isVisible(el) && !el.closest(\`#\${HUD_ID}\`)) {
        return true;
      }
    }
    return false;
  }

  function dismissOverlays() {
    document.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        code: "Escape",
        keyCode: 27,
        which: 27,
        bubbles: true,
        cancelable: true
      })
    );
  }

  function findUnfriendMenuItem() {
    const selectors = [
      '[role="menuitem"]',
      '[role="menuitemcheckbox"]',
      '[role="menuitemradio"]',
      '[role="menu"] [role="button"]',
      '[role="menu"] button'
    ].join(", ");

    const candidates = Array.from(document.querySelectorAll(selectors));
    for (const item of candidates) {
      if (!isVisible(item)) continue;
      if (item.closest(\`#\${HUD_ID}\`)) continue;
      const text = (item.innerText || item.textContent || "").trim();
      const aria = (item.getAttribute("aria-label") || "").trim();
      if (/^unfriend\\b/i.test(text) || /^unfriend\\b/i.test(aria) || /\\bunfriend\\b/i.test(text)) {
        return item;
      }
    }

    const dialogs = Array.from(document.querySelectorAll('[role="dialog"]')).filter(isVisible);
    for (const dialog of dialogs) {
      const buttons = Array.from(
        dialog.querySelectorAll('[role="button"], button, a[role="link"]')
      ).filter(isVisible);
      for (const btn of buttons) {
        const text = (btn.innerText || btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || "").trim();
        if (/^unfriend\\b/i.test(text) || /^unfriend\\b/i.test(aria)) {
          return btn;
        }
      }
    }

    return null;
  }

  function findConfirmButton() {
    const dialogs = Array.from(
      document.querySelectorAll('[role="dialog"], [role="alertdialog"]')
    ).filter(isVisible);

    for (const dialog of dialogs) {
      const dialogText = (dialog.innerText || dialog.textContent || "").toLowerCase();
      if (
        !dialogText.includes("unfriend") &&
        !dialogText.includes("remove") &&
        !dialogText.includes("confirm")
      ) {
        continue;
      }

      const buttons = Array.from(dialog.querySelectorAll('[role="button"], button')).filter(
        isVisible
      );

      const confirmBtn = buttons.find((btn) => {
        const text = (btn.innerText || btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || "").trim();
        return /^(confirm|yes)$/i.test(text) || /^(confirm|yes)$/i.test(aria);
      });
      if (confirmBtn) return confirmBtn;

      const unfriendBtn = buttons.find((btn) => {
        const text = (btn.innerText || btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || "").trim();
        return /^(unfriend|remove)$/i.test(text) || /^(unfriend|remove)$/i.test(aria);
      });
      if (unfriendBtn) return unfriendBtn;
    }

    return null;
  }

  async function waitForRemovalVerification(card, actionBtn) {
    const verified = await waitForCondition(() => {
      if (detectRateLimitDialog()) {
        return "RATE_LIMIT";
      }

      const openConfirm = findConfirmButton();
      if (openConfirm) return false;

      if (!card.isConnected || !actionBtn.isConnected) {
        return "REMOVED";
      }

      if (isCardAlreadyUnfriendedInDom(card)) {
        return "REMOVED";
      }

      return false;
    }, 5000);

    if (verified === "RATE_LIMIT") {
      const err = new Error("Facebook temporary action limit detected. Stopping for safety.");
      err.isRateLimit = true;
      throw err;
    }

    return verified === "REMOVED";
  }

  async function recordRemovedFriend(candidate) {
    candidate.card.dataset.fbRemoverStatus = "removed";

    if (!removedKeys.has(candidate.key)) {
      removedKeys.add(candidate.key);
      state.removedFriends.push({
        key: candidate.key,
        name: candidate.name,
        mutuals: candidate.mutualCount,
        time: timestamp(),
        date: dateStamp()
      });
      await saveRemovedHistory();
    }
  }

  async function unfriendOne(rawCandidate) {
    const entry = rehydrateCandidate(rawCandidate);
    if (!entry) {
      throw new Error(\`Friend card for \${rawCandidate.name} is no longer on page.\`);
    }

    const { card, actionBtn, name } = entry;

    if (isCardAlreadyUnfriendedInDom(card)) {
      await recordRemovedFriend(entry);
      return "ALREADY_REMOVED";
    }

    if (hasOpenOverlay()) {
      dismissOverlays();
      await interruptibleSleep(180);
    }

    setCardBorder(card, "#f59e0b");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    await interruptibleSleep(randomBetween(550, 950));
    if (state.shouldStop) return "STOPPED";

    triggerHumanClick(actionBtn);

    const menuResult = await waitForCondition(() => {
      if (detectRateLimitDialog()) return "RATE_LIMIT";
      const item = findUnfriendMenuItem();
      return item || false;
    }, 5000);

    if (state.shouldStop) {
      dismissOverlays();
      return "STOPPED";
    }
    if (menuResult === "RATE_LIMIT") {
      dismissOverlays();
      const err = new Error("Facebook rate limit dialog detected.");
      err.isRateLimit = true;
      throw err;
    }
    if (!menuResult) {
      dismissOverlays();
      if (isCardAlreadyUnfriendedInDom(card)) {
        await recordRemovedFriend(entry);
        return "ALREADY_REMOVED";
      }
      throw new Error(\`"Unfriend" menu option did not appear for \${name}.\`);
    }

    await interruptibleSleep(randomBetween(600, 1100));
    if (state.shouldStop) {
      dismissOverlays();
      return "STOPPED";
    }

    triggerHumanClick(menuResult);

    const confirmResult = await waitForCondition(() => {
      if (detectRateLimitDialog()) return "RATE_LIMIT";
      const btn = findConfirmButton();
      if (btn) return btn;
      if (!card.isConnected || isCardAlreadyUnfriendedInDom(card)) {
        return "ALREADY_DISMISSED";
      }
      return false;
    }, 5500);

    if (state.shouldStop) {
      dismissOverlays();
      return "STOPPED";
    }
    if (confirmResult === "RATE_LIMIT") {
      dismissOverlays();
      const err = new Error("Facebook rate limit dialog detected.");
      err.isRateLimit = true;
      throw err;
    }
    if (!confirmResult) {
      dismissOverlays();
      throw new Error(\`Confirmation dialog did not appear for \${name}.\`);
    }

    if (confirmResult !== "ALREADY_DISMISSED") {
      await interruptibleSleep(randomBetween(700, 1300));
      if (state.shouldStop) {
        dismissOverlays();
        return "STOPPED";
      }
      triggerHumanClick(confirmResult);
    }

    const verified = await waitForRemovalVerification(card, actionBtn);
    if (!verified) {
      const stillConfirming = findConfirmButton();
      if (stillConfirming) {
        dismissOverlays();
        throw new Error(\`Confirmation dialog did not close for \${name}.\`);
      }
    }

    await recordRemovedFriend(entry);

    if (card.isConnected) {
      setCardBorder(card, "#16a34a");
    }

    return "REMOVED";
  }

  function runScan(highlightMatches, incomingSettings = state.settings, quietLog = false) {
    clearHighlights();
    state.settings = normalizeSettings(incomingSettings);
    const { mutualMode, lessThan, skipAlreadyRemoved, skipFailedOnRetry } = state.settings;

    const allFriends = scanLoadedFriends();
    let skippedExcludedCount = 0;
    let skippedHistoryCount = 0;
    let skippedFailedCount = 0;

    const candidates = allFriends.filter((f) => {
      if (!matchesMutualFilter(f.mutualCount, mutualMode, lessThan)) {
        return false;
      }
      if (isExcludedFriend(f)) {
        skippedExcludedCount += 1;
        return false;
      }
      if (skipAlreadyRemoved && removedKeys.has(f.key)) {
        skippedHistoryCount += 1;
        return false;
      }
      if (skipFailedOnRetry && sessionFailedKeys.has(f.key)) {
        skippedFailedCount += 1;
        return false;
      }
      if (runUnselectedKeys.has(f.key)) {
        return false;
      }
      return true;
    });

    state.scanned = allFriends.length;
    state.matchedFriends = candidates.map(({ key, name, mutualCount }) => ({
      key,
      name,
      mutualCount
    }));
    state.matchedCount = candidates.length;

    const ruleText = formatRuleLabel(mutualMode, lessThan);
    const skippedNotes = [];
    if (skippedExcludedCount > 0) skippedNotes.push(\`\${skippedExcludedCount} excluded skipped\`);
    if (skippedHistoryCount > 0) skippedNotes.push(\`\${skippedHistoryCount} already removed skipped\`);
    if (skippedFailedCount > 0) skippedNotes.push(\`\${skippedFailedCount} failed earlier skipped\`);
    const skipSummary = skippedNotes.length > 0 ? \` (\${skippedNotes.join(", ")})\` : "";

    if (!quietLog) {
      appendLogSilent(
        \`Scan: \${allFriends.length} loaded, \${candidates.length} selected (\${ruleText})\${skipSummary}.\`
      );
    }

    if (allFriends.length === 0) {
      appendLogSilent(
        "No friend cards detected. Open facebook.com/<your-name>/friends and make sure cards are visible.",
        "warn"
      );
      updateHud();
      broadcastState();
      return candidates;
    }

    for (const c of candidates) {
      if (highlightMatches) {
        setCardBorder(c.card, "#ef4444");
      }
      if (!quietLog) {
        const countText = \`\${c.mutualCount} mutual\${c.mutualCount === 1 ? "" : "s"}\`;
        const reason = mutualMode === "less_than" ? \`< \${lessThan}\` : "= 0";
        appendLogSilent(
          \`✓ Selected: \${c.name} (\${countText}, \${reason})\`,
          highlightMatches ? "warn" : "info"
        );
      }
    }

    if (candidates.length === 0 && !quietLog) {
      appendLogSilent(
        \`No new matching friends (\${ruleText})\${skipSummary}. Scroll down to load more.\`,
        "warn"
      );
    }

    updateHud();
    broadcastState();
    return candidates;
  }

  async function scrollDownBatch(steps = 3) {
    for (let i = 0; i < steps; i++) {
      if (state.shouldStop) return false;
      window.scrollBy({ top: Math.round(window.innerHeight * 0.9), behavior: "smooth" });
      await interruptibleSleep(randomBetween(1300, 1900));
    }
    return !state.shouldStop;
  }

  async function autoScrollFriends(incomingSettings) {
    if (state.isRunning || state.isScrolling) return;
    await ensureStorageLoaded();
    if (incomingSettings) {
      state.settings = normalizeSettings(incomingSettings);
    }
    const s = state.settings;

    state.isScrolling = true;
    state.shouldStop = false;
    ensureHud();

    try {
      if (s.scrollMode === "fixed_steps") {
        state.phase = \`Scrolling 0/\${s.scrollSteps}\`;
        updateHud();
        pushLog(\`Scrolling down \${s.scrollSteps} time(s) to load more friends...\`);

        for (let step = 1; step <= s.scrollSteps; step++) {
          if (state.shouldStop) break;
          window.scrollBy({ top: Math.round(window.innerHeight * 0.95), behavior: "smooth" });
          await interruptibleSleep(randomBetween(1200, 1750));
          if (state.shouldStop) break;
          state.phase = \`Scrolling \${step}/\${s.scrollSteps}\`;
          runScan(s.dryRun, s, true);
        }

        if (state.shouldStop) {
          pushLog("Scroll stopped by user.", "warn");
        }
        runScan(s.dryRun, s, false);
        return;
      }

      const target = s.scrollTargetMatches;
      const MAX_SAFE_SCROLLS = 80;
      let candidates = runScan(s.dryRun, s, true);

      if (candidates.length >= target) {
        pushLog(
          \`Already found \${candidates.length} matching friend(s) (target: \${target}).\`,
          "success"
        );
        runScan(s.dryRun, s, false);
        return;
      }

      state.phase = \`Scrolling (\${candidates.length}/\${target})\`;
      updateHud();
      pushLog(\`Scrolling to find up to \${target} matching friend(s)...\`);

      let lastLoadedCount = state.scanned;
      let stallCount = 0;

      for (let step = 1; step <= MAX_SAFE_SCROLLS; step++) {
        if (state.shouldStop) break;

        window.scrollBy({ top: Math.round(window.innerHeight * 0.95), behavior: "smooth" });
        await interruptibleSleep(randomBetween(1150, 1700));
        if (state.shouldStop) break;

        candidates = runScan(s.dryRun, s, true);
        state.phase = \`Scrolling (\${candidates.length}/\${target})\`;
        updateHud();
        broadcastState();

        if (candidates.length >= target) {
          runScan(s.dryRun, s, false);
          pushLog(
            \`Scroll complete: found \${candidates.length} matching friend(s) (target: \${target}).\`,
            "success"
          );
          return;
        }

        if (state.scanned <= lastLoadedCount) {
          stallCount += 1;
          if (stallCount === 2) {
            await interruptibleSleep(1500);
            if (state.shouldStop) break;
            candidates = runScan(s.dryRun, s, true);
          }
          if (state.scanned > lastLoadedCount) {
            stallCount = 0;
            lastLoadedCount = state.scanned;
            continue;
          }
          if (stallCount >= 4) {
            runScan(s.dryRun, s, false);
            pushLog(
              \`Reached end of friends list (\${candidates.length} match(es) found).\`,
              "warn"
            );
            return;
          }
        } else {
          stallCount = 0;
          lastLoadedCount = state.scanned;
        }

        if (step === MAX_SAFE_SCROLLS) {
          runScan(s.dryRun, s, false);
          pushLog(
            \`Paused after \${MAX_SAFE_SCROLLS} scrolls (\${candidates.length}/\${target} matches). Click Load More again to keep searching.\`,
            "warn"
          );
          return;
        }
      }

      if (state.shouldStop) {
        pushLog("Scroll stopped by user.", "warn");
        runScan(s.dryRun, s, false);
      }
    } finally {
      state.isScrolling = false;
      state.shouldStop = false;
      state.phase = "Idle";
      updateHud();
      broadcastState();
    }
  }

  async function runAutomation(incomingSettings, selectedKeys = null, unselectedKeys = null) {
    if (state.isRunning || state.isScrolling) return;
    await ensureStorageLoaded(true);

    state.settings = normalizeSettings(incomingSettings);
    const s = state.settings;

    runUnselectedKeys.clear();
    if (!s.dryRun && Array.isArray(unselectedKeys)) {
      for (const k of unselectedKeys) {
        if (k) runUnselectedKeys.add(k);
      }
    }

    ensureHud();
    state.isRunning = true;
    state.shouldStop = false;
    state.sessionRemoved = 0;
    state.removed = 0;
    state.phase = s.dryRun ? "Dry Run" : "Scanning";
    updateHud();
    broadcastState();

    try {
      if (s.dryRun) {
        pushLog(
          "Dry Run is ON — highlighting selected friends only. Turn OFF Dry Run to remove friends.",
          "warn"
        );
        const found = runScan(false, s);
        const hasExplicitChoice =
          (Array.isArray(selectedKeys) && selectedKeys.length > 0) ||
          (Array.isArray(unselectedKeys) && unselectedKeys.length > 0);
        const selectedSet = hasExplicitChoice ? new Set(selectedKeys || []) : null;
        for (const c of found) {
          if (!selectedSet || selectedSet.has(c.key)) {
            setCardBorder(c.card, "#ef4444");
          }
        }
        return;
      }

      clearHighlights();

      const ruleText = formatRuleLabel(s.mutualMode, s.lessThan);
      pushLog(
        \`Starting live removal (rule: \${ruleText}, max \${s.maxRemovals}, pause \${s.pauseSeconds}–\${s.pauseSeconds + s.jitterSeconds}s, skip removed: \${s.skipAlreadyRemoved ? "on" : "off"}).\`
      );

      let consecutiveFailures = 0;
      let rateLimited = false;
      let emptyScrollRounds = 0;
      let prevLoadedCount = -1;

      while (!state.shouldStop && state.sessionRemoved < s.maxRemovals) {
        const candidates = runScan(false, s, emptyScrollRounds > 0);

        if (candidates.length === 0) {
          if (!s.autoScrollOnEmpty) {
            pushLog("No remaining matching friends visible on page.", "warn");
            break;
          }

          if (prevLoadedCount !== -1 && state.scanned <= prevLoadedCount) {
            emptyScrollRounds += 1;
          } else {
            emptyScrollRounds = 0;
          }

          if (emptyScrollRounds >= 2) {
            pushLog("No new friends loaded after scrolling. Reached end of list.", "warn");
            break;
          }

          prevLoadedCount = state.scanned;
          state.phase = "Scrolling for more";
          updateHud();
          pushLog("Auto-scrolling down to check for more matching friends...");
          await scrollDownBatch(3);
          continue;
        }

        emptyScrollRounds = 0;
        prevLoadedCount = state.scanned;

        const remainingQuota = s.maxRemovals - state.sessionRemoved;
        const batch = candidates.slice(0, remainingQuota);

        for (let i = 0; i < batch.length; i++) {
          if (state.shouldStop || state.sessionRemoved >= s.maxRemovals) {
            break;
          }

          const candidate = batch[i];
          const countText = \`\${candidate.mutualCount} mutual\${candidate.mutualCount === 1 ? "" : "s"}\`;
          const ruleNote = s.mutualMode === "less_than" ? \`< \${s.lessThan}\` : "= 0";

          state.phase = \`Removing \${state.sessionRemoved + 1}/\${s.maxRemovals}\`;
          updateHud();
          pushLog(
            \`Processing (\${state.sessionRemoved + 1}/\${s.maxRemovals}): \${candidate.name} (\${countText}, \${ruleNote})...\`
          );

          try {
            const outcome = await unfriendOne(candidate);
            if (outcome === "STOPPED" || state.shouldStop) {
              pushLog("Stopped by user.", "warn");
              break;
            }
            if (outcome === "ALREADY_REMOVED") {
              pushLog(\`Already removed earlier — skipped \${candidate.name}.\`, "warn");
              continue;
            }

            consecutiveFailures = 0;
            state.sessionRemoved += 1;
            state.removed = state.sessionRemoved;
            state.matchedFriends = state.matchedFriends.filter((f) => f.key !== candidate.key);
            state.matchedCount = state.matchedFriends.length;
            pushLog(
              \`✓ Removed: \${candidate.name} (\${countText}) — \${state.sessionRemoved}/\${s.maxRemovals}\`,
              "success"
            );
          } catch (err) {
            sessionFailedKeys.add(candidate.key);
            if (candidate.card?.isConnected) {
              setCardBorder(candidate.card, "#ef4444");
            }
            pushLog(\`Failed for \${candidate.name}: \${err.message}\`, "error");

            if (err.isRateLimit) {
              rateLimited = true;
              break;
            }

            consecutiveFailures += 1;
            if (consecutiveFailures >= s.maxConsecutiveErrors) {
              pushLog(
                \`\${s.maxConsecutiveErrors} consecutive failures detected. Halting automatically for safety.\`,
                "error"
              );
              break;
            }
          }

          const needsMore = state.sessionRemoved < s.maxRemovals && !state.shouldStop && !rateLimited && consecutiveFailures < s.maxConsecutiveErrors;
          const hasNextInBatch = i < batch.length - 1;

          if (needsMore && (hasNextInBatch || s.autoScrollOnEmpty)) {
            const isBatchCooldown =
              s.cooldownEvery > 0 &&
              state.sessionRemoved > 0 &&
              state.sessionRemoved % s.cooldownEvery === 0;
            const jitterMs = randomBetween(0, s.jitterSeconds * 1000);
            const basePauseMs = s.pauseSeconds * 1000 + jitterMs;
            const delayMs = isBatchCooldown
              ? Math.max(basePauseMs, randomBetween(25000, 35000))
              : basePauseMs;
            const totalSec = Math.round(delayMs / 1000);

            pushLog(
              isBatchCooldown
                ? \`Safety cooldown: pausing \${totalSec}s after \${state.sessionRemoved} removals...\`
                : \`Pausing \${totalSec}s before next unfriend...\`
            );

            await countdownSleep(delayMs, "Waiting");
          }
        }

        if (rateLimited || consecutiveFailures >= s.maxConsecutiveErrors || state.shouldStop) {
          break;
        }

        if (state.sessionRemoved >= s.maxRemovals) {
          pushLog(\`Max removals limit (\${s.maxRemovals}) reached. Halting safely.\`, "warn");
          break;
        }
      }

      if (
        !state.shouldStop &&
        !rateLimited &&
        consecutiveFailures < s.maxConsecutiveErrors &&
        state.sessionRemoved < s.maxRemovals
      ) {
        pushLog(\`Finished. Removed \${state.sessionRemoved} friend(s) this session.\`, "success");
      }
    } finally {
      state.isRunning = false;
      state.shouldStop = false;
      state.phase = "Idle";
      updateHud();
      broadcastState();
    }
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    (async () => {
      await ensureStorageLoaded();

      switch (message?.type) {
        case "GET_STATUS": {
          if (!state.isRunning && !state.isScrolling && message.settings) {
            state.settings = normalizeSettings(message.settings);
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "UPDATE_SETTINGS": {
          if (!state.isRunning && !state.isScrolling && message.settings) {
            state.settings = normalizeSettings(message.settings);
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "SCAN": {
          if (!state.isRunning && !state.isScrolling) {
            runUnselectedKeys.clear();
            await ensureStorageLoaded(true);
            runScan(Boolean(message.settings?.dryRun ?? state.settings.dryRun), message.settings);
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "SCROLL_MORE": {
          if (!state.isRunning && !state.isScrolling) {
            runUnselectedKeys.clear();
            await ensureStorageLoaded(true);
            autoScrollFriends(message.settings || state.settings);
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "START": {
          if (!state.isRunning && !state.isScrolling) {
            runAutomation(
              message.settings || state.settings,
              message.selectedKeys || null,
              message.unselectedKeys || null
            );
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "EXCLUDE_FRIEND": {
          const friend = message.friend;
          if (friend && (friend.key || friend.name)) {
            const normName = (friend.name || "").trim().toLowerCase();
            const exists = state.excludedFriends.some(
              (ex) =>
                (ex.key && friend.key && ex.key === friend.key) ||
                (normName && ex.name.trim().toLowerCase() === normName)
            );
            if (!exists) {
              state.excludedFriends.push({
                key: friend.key || null,
                name: friend.name || "Unknown Friend",
                mutuals: friend.mutualCount,
                addedAt: dateStamp()
              });
              await saveExcludedFriends();
            } else {
              rebuildExcludedSets();
            }

            state.matchedFriends = state.matchedFriends.filter((f) => !isExcludedFriend(f));
            state.matchedCount = state.matchedFriends.length;

            if (friend.key) {
              const all = scanLoadedFriends();
              const target = all.find((x) => x.key === friend.key);
              if (target?.card?.dataset?.fbRemoverHighlighted === "true") {
                target.card.style.border = target.card.dataset.fbRemoverPrevBorder || "";
                target.card.style.borderRadius = target.card.dataset.fbRemoverPrevRadius || "";
                delete target.card.dataset.fbRemoverHighlighted;
              }
            }
            pushLog(\`Protected (Excluded): \${friend.name || friend.key}\`, "warn");
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "SYNC_EXCLUDED": {
          if (Array.isArray(message.excludedFriends)) {
            state.excludedFriends = message.excludedFriends;
            await saveExcludedFriends();
            state.matchedFriends = state.matchedFriends.filter((f) => !isExcludedFriend(f));
            state.matchedCount = state.matchedFriends.length;
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "STOP": {
          if (state.isRunning || state.isScrolling) {
            state.shouldStop = true;
            if (sleepResolver) sleepResolver();
            pushLog("Stop requested...", "warn");
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "CLEAR_LOGS": {
          state.logs = [];
          runUnselectedKeys.clear();
          sessionFailedKeys.clear();
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "CLEAR_HISTORY": {
          state.removedFriends = [];
          removedKeys = new Set();
          sessionFailedKeys.clear();
          const marked = document.querySelectorAll('[data-fb-remover-status="removed"]');
          for (const el of marked) {
            delete el.dataset.fbRemoverStatus;
          }
          await saveRemovedHistory();
          sendResponse({ state: getSnapshot() });
          break;
        }

        default:
          sendResponse({ state: getSnapshot() });
      }
    })();

    return true;
  });
})();
`},{name:`README.md`,content:`# Facebook Friend Remover

A lightweight **Manifest V3** Chrome Extension that scans your loaded Facebook Friends list, filters friends with **0 mutual friends** or **less than N mutual friends**, and safely removes them one by one using configurable pauses, persistent history tracking, and session limits.

## Features

- **Zero Fragile Selectors**: Identifies friend cards, menus, and confirmation dialogs using semantic ARIA roles (\`role="button"\`, \`role="menuitem"\`, \`role="dialog"\`), \`aria-label\`, and relative DOM traversal instead of Facebook's obfuscated CSS classes.
- **Simple 2-Option Mutual Filter**: Choose between **0 mutual friends** or **Less than N mutuals...** (revealing an input to match any friend with fewer than \`N\` mutual friends).
- **Dry Run Mode (Default ON)**: Safely highlights matching friend cards in red and logs their names without clicking anything.
- **Interactive Friend Picker & Permanent Exclude List**: Review matched friends in the **Matches** tab with checkboxes, **Select All** / **Unselect All**, and one-click **Exclude**. Any friend excluded or added by name in the **Excluded** tab is saved in \`chrome.storage.local\` and always skipped in future scans and sessions.
- **Persistent Removed History & Idle Resume**: Saves every removed profile in \`chrome.storage.local\` so going Idle, pausing, stopping, or refreshing never retries friends you already unfriended.
- **Smart Load More (Scroll)**: By default, **Load More** scrolls automatically until it finds up to \`50\` matching friends (or reaches the end of your list). You can customize the target count or switch to a fixed number of scroll steps in **Settings**.
- **Configurable Settings Panel**: Customize **Load More Behavior**, **Pause Between Removals**, **Random Extra Delay (jitter)**, **Safety Cooldown Every N Removals**, **Max Removals per Session**, **Stop After Consecutive Errors**, **Skip Already-Removed Friends**, **Skip Failed Cards on Retry**, and **Auto-Scroll When Batch Ends**.
- **Rate-Limit & Background-Tab Protection**: Detects Facebook action-block dialogs to halt immediately and uses wall-clock timers so background tab throttling does not freeze countdowns.
- **Live Logging & Export**:
  - View the live action log and a dedicated **Removed** history tab inside the popup.
  - Export session logs and removed friend names to a \`.txt\` file with **Save Log**.
  - Includes an on-page status overlay with a **Stop** button so you can monitor progress or halt even if the popup closes.
- **Minimal Permissions**: Requests only \`activeTab\`, \`scripting\`, and \`storage\`, scoped to \`https://*.facebook.com/*\`. Runs 100% locally in your browser with no external servers or tracking.

## Project Structure

\`\`\`text
facebook-friend-remover/
├── icons/
│   ├── icon16.png   # Toolbar icon (16x16)
│   ├── icon48.png   # Extensions page & popup icon (48x48)
│   └── icon128.png  # Extension store / detail icon (128x128)
├── manifest.json    # Manifest V3 config (activeTab, scripting, storage permissions)
├── popup.html       # Extension popup layout, live runner, and Settings panel
├── popup.js         # Popup controller, persistent settings storage, and log exporter
├── content.js       # DOM scanner, duplicate-safe history guard, and paced automation
└── README.md        # Documentation
\`\`\`

## Installation (Load Unpacked in Chrome)

1. Download or clone this repository so you have the \`facebook-friend-remover\` folder on your computer.
2. Open Google Chrome and go to \`chrome://extensions\`.
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** in the top-left corner and select the \`facebook-friend-remover\` folder.

## Usage

1. Open your Facebook Friends page (for example, \`https://www.facebook.com/<your-username>/friends\` or \`https://www.facebook.com/friends/list\`).
2. Click the **Facebook Friend Remover** icon in your Chrome toolbar.
3. Click **Load More (Scroll)** or manually scroll down the page to load friend cards into the DOM.
4. Choose **0 mutual friends** or **Less than N mutuals...** (and enter \`N\`), plus your **Pause Between Removals (sec)**.
5. Click **Scan Loaded Friends** with **Dry Run** enabled to highlight matching friends in red and verify the detected list.
6. When ready to remove them, toggle **Dry Run** **OFF**, verify **Max Removals per Session**, and click **Start Unfriending**.
7. Use the **Stop** button in either the popup or the bottom-right page overlay at any time to halt immediately.

## Disclaimer

Automated interactions on third-party websites carry inherent risk of temporary rate limits or UI changes. Always test with **Dry Run** first, keep session limits conservative, and use at your own discretion.
`}],ce=[{path:`icons/icon16.png`,url:ae},{path:`icons/icon48.png`,url:ne},{path:`icons/icon128.png`,url:oe}],le=[{step:`01`,title:`Download and extract the folder`,detail:`Click Download Extension (.zip) above, then extract facebook-friend-remover.zip so you have the facebook-friend-remover folder with all code files and icons.`},{step:`02`,title:`Open Chrome Extensions`,detail:`Navigate to chrome://extensions in Google Chrome and turn on Developer mode in the top-right corner.`},{step:`03`,title:`Load the unpacked folder`,detail:`Click Load unpacked in the top-left corner and select the extracted facebook-friend-remover folder.`},{step:`04`,title:`Configure and run on Facebook`,detail:`Open your Facebook Friends page, choose 0 mutual friends or Less than N mutuals, set your pause delay, and click Scan Loaded Friends first.`}];te.createRoot(document.getElementById(`root`)).render(j.jsxDEV(function(){let[e,t]=w.useState(!1),[n,r]=w.useState(!1),[i,a]=w.useState(null),o=se.reduce((e,t)=>e+new Blob([t.content]).size,0);async function s(){t(!0),a(null);try{let e=new A.default,t=e.folder(`facebook-friend-remover`);if(!t)throw Error(`Could not create extension folder inside archive.`);for(let e of se)t.file(e.name,e.content);for(let e of ce){let n=await fetch(e.url);if(!n.ok)throw Error(`Could not load ${e.path} asset.`);let r=await n.arrayBuffer();t.file(e.path,r)}let n=await e.generateAsync({type:`blob`}),i=URL.createObjectURL(n),a=document.createElement(`a`);a.href=i,a.download=`facebook-friend-remover.zip`,document.body.appendChild(a),a.click(),a.remove(),URL.revokeObjectURL(i),r(!0),window.setTimeout(()=>r(!1),3e3)}catch(e){a(e instanceof Error?e.message:`Failed to build zip archive.`)}finally{t(!1)}}return j.jsxDEV(`div`,{className:`min-h-screen bg-slate-50 text-slate-900 flex flex-col`,children:[j.jsxDEV(`header`,{className:`bg-white border-b border-slate-200`,children:j.jsxDEV(`div`,{className:`max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8`,children:[j.jsxDEV(`span`,{className:`text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0`,children:`Facebook Friend Remover`},void 0,!1,{fileName:L,lineNumber:121,columnNumber:11},this),j.jsxDEV(`nav`,{className:`hidden md:flex items-center gap-6 text-sm font-medium text-slate-600`,children:[j.jsxDEV(`a`,{href:`#preview`,className:`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0`,children:`Popup Preview`},void 0,!1,{fileName:L,lineNumber:126,columnNumber:13},this),j.jsxDEV(`a`,{href:`#install`,className:`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0`,children:`Install Guide`},void 0,!1,{fileName:L,lineNumber:132,columnNumber:13},this)]},void 0,!0,{fileName:L,lineNumber:125,columnNumber:11},this),j.jsxDEV(`div`,{className:`shrink-0`,children:j.jsxDEV(`button`,{type:`button`,onClick:s,disabled:e,className:`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1877F2] hover:bg-[#166FE5] rounded-lg transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1877F2]`,children:[n?j.jsxDEV(D,{className:`w-4 h-4 shrink-0`},void 0,!1,{fileName:L,lineNumber:148,columnNumber:17},this):j.jsxDEV(k,{className:`w-4 h-4 shrink-0`},void 0,!1,{fileName:L,lineNumber:150,columnNumber:17},this),j.jsxDEV(`span`,{children:e?`Packaging Folder...`:n?`Downloaded .zip`:`Download Extension (.zip)`},void 0,!1,{fileName:L,lineNumber:152,columnNumber:15},this)]},void 0,!0,{fileName:L,lineNumber:141,columnNumber:13},this)},void 0,!1,{fileName:L,lineNumber:140,columnNumber:11},this)]},void 0,!0,{fileName:L,lineNumber:120,columnNumber:9},this)},void 0,!1,{fileName:L,lineNumber:119,columnNumber:7},this),j.jsxDEV(`main`,{className:`max-w-6xl w-full mx-auto px-6 py-8 flex-1 space-y-10`,children:[j.jsxDEV(`section`,{id:`preview`,className:`bg-white border border-slate-200 rounded-xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-[1fr_390px] items-center gap-8`,children:[j.jsxDEV(`div`,{className:`space-y-5`,children:[j.jsxDEV(`div`,{className:`flex items-start gap-4`,children:[j.jsxDEV(`img`,{src:oe,alt:`Facebook Friend Remover logo`,className:`w-14 h-14 rounded-xl shrink-0`},void 0,!1,{fileName:L,lineNumber:171,columnNumber:15},this),j.jsxDEV(`div`,{className:`space-y-1.5`,children:[j.jsxDEV(`div`,{className:`flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium tabular-nums`,children:[j.jsxDEV(`span`,{children:`Manifest V3`},void 0,!1,{fileName:L,lineNumber:178,columnNumber:19},this),j.jsxDEV(`span`,{"aria-hidden":`true`,children:`·`},void 0,!1,{fileName:L,lineNumber:179,columnNumber:19},this),j.jsxDEV(`span`,{children:`facebook-friend-remover/`},void 0,!1,{fileName:L,lineNumber:180,columnNumber:19},this),j.jsxDEV(`span`,{"aria-hidden":`true`,children:`·`},void 0,!1,{fileName:L,lineNumber:181,columnNumber:19},this),j.jsxDEV(`span`,{children:[(o/1024).toFixed(1),` KB code`]},void 0,!0,{fileName:L,lineNumber:182,columnNumber:19},this)]},void 0,!0,{fileName:L,lineNumber:177,columnNumber:17},this),j.jsxDEV(`h1`,{className:`text-2xl md:text-3xl font-bold tracking-tight text-slate-900 text-balance`,children:`Preview & download Facebook Friend Remover`},void 0,!1,{fileName:L,lineNumber:184,columnNumber:17},this)]},void 0,!0,{fileName:L,lineNumber:176,columnNumber:15},this)]},void 0,!0,{fileName:L,lineNumber:170,columnNumber:13},this),j.jsxDEV(`p`,{className:`text-sm md:text-base text-slate-600 leading-relaxed max-w-xl`,children:[`Test the interactive extension popup on the right before downloading. Choose between `,j.jsxDEV(`strong`,{children:`0 mutual friends`},void 0,!1,{fileName:L,lineNumber:192,columnNumber:23},this),` or`,` `,j.jsxDEV(`strong`,{children:`Less than N mutuals`},void 0,!1,{fileName:L,lineNumber:193,columnNumber:15},this),`, configure your pause delay, and preview how selected friends and removal logs appear.`]},void 0,!0,{fileName:L,lineNumber:190,columnNumber:13},this),j.jsxDEV(`ul`,{className:`space-y-2 text-sm text-slate-600`,children:[j.jsxDEV(`li`,{children:[j.jsxDEV(`strong`,{children:`Simple 2-option filter:`},void 0,!1,{fileName:L,lineNumber:199,columnNumber:17},this),` Target 0 mutual friends only, or reveal the custom threshold to match fewer than N mutuals.`]},void 0,!0,{fileName:L,lineNumber:198,columnNumber:15},this),j.jsxDEV(`li`,{children:[j.jsxDEV(`strong`,{children:`Smart resume & history protection:`},void 0,!1,{fileName:L,lineNumber:203,columnNumber:17},this),` Remembers everyone in your Removed log so restarting after Idle never repeats unfriended profiles.`]},void 0,!0,{fileName:L,lineNumber:202,columnNumber:15},this),j.jsxDEV(`li`,{children:[j.jsxDEV(`strong`,{children:`Full Settings panel:`},void 0,!1,{fileName:L,lineNumber:207,columnNumber:17},this),` Customize pause timing, random delay, safety cooldowns, consecutive error limits, and automatic scrolling.`]},void 0,!0,{fileName:L,lineNumber:206,columnNumber:15},this)]},void 0,!0,{fileName:L,lineNumber:197,columnNumber:13},this),j.jsxDEV(`div`,{className:`flex flex-wrap items-center gap-3 pt-1`,children:j.jsxDEV(`button`,{type:`button`,onClick:s,disabled:e,className:`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1877F2] hover:bg-[#166FE5] rounded-lg transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1877F2]`,children:[j.jsxDEV(O,{className:`w-4 h-4 shrink-0`},void 0,!1,{fileName:L,lineNumber:219,columnNumber:17},this),j.jsxDEV(`span`,{children:`Download Folder (.zip)`},void 0,!1,{fileName:L,lineNumber:220,columnNumber:17},this)]},void 0,!0,{fileName:L,lineNumber:213,columnNumber:15},this)},void 0,!1,{fileName:L,lineNumber:212,columnNumber:13},this),i&&j.jsxDEV(`p`,{className:`text-sm text-red-600 font-medium`,role:`alert`,children:[`Error: `,i]},void 0,!0,{fileName:L,lineNumber:225,columnNumber:15},this)]},void 0,!0,{fileName:L,lineNumber:169,columnNumber:11},this),j.jsxDEV(`div`,{className:`space-y-2`,children:[j.jsxDEV(`div`,{className:`text-xs font-medium text-slate-500 text-center`,children:`Interactive Extension Popup Preview (sample data)`},void 0,!1,{fileName:L,lineNumber:232,columnNumber:13},this),j.jsxDEV(I,{},void 0,!1,{fileName:L,lineNumber:235,columnNumber:13},this)]},void 0,!0,{fileName:L,lineNumber:231,columnNumber:11},this)]},void 0,!0,{fileName:L,lineNumber:165,columnNumber:9},this),j.jsxDEV(`section`,{id:`install`,className:`space-y-4`,children:[j.jsxDEV(`div`,{children:[j.jsxDEV(`h2`,{className:`text-lg font-bold text-slate-900`,children:`How to load the folder in Chrome`},void 0,!1,{fileName:L,lineNumber:241,columnNumber:13},this),j.jsxDEV(`p`,{className:`text-sm text-slate-600 mt-1`,children:`Chrome requires an extracted folder when loading unpacked Manifest V3 extensions.`},void 0,!1,{fileName:L,lineNumber:244,columnNumber:13},this)]},void 0,!0,{fileName:L,lineNumber:240,columnNumber:11},this),j.jsxDEV(`div`,{className:`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4`,children:le.map(e=>j.jsxDEV(`div`,{className:`bg-white border border-slate-200 rounded-xl p-5 space-y-2`,children:[j.jsxDEV(`div`,{className:`text-xs font-mono font-semibold text-[#1877F2] tabular-nums`,children:[e.step,`.`]},void 0,!0,{fileName:L,lineNumber:255,columnNumber:17},this),j.jsxDEV(`h3`,{className:`text-sm font-semibold text-slate-900`,children:e.title},void 0,!1,{fileName:L,lineNumber:258,columnNumber:17},this),j.jsxDEV(`p`,{className:`text-xs text-slate-600 leading-relaxed`,children:e.detail},void 0,!1,{fileName:L,lineNumber:261,columnNumber:17},this)]},e.step,!0,{fileName:L,lineNumber:251,columnNumber:15},this))},void 0,!1,{fileName:L,lineNumber:249,columnNumber:11},this)]},void 0,!0,{fileName:L,lineNumber:239,columnNumber:9},this)]},void 0,!0,{fileName:L,lineNumber:164,columnNumber:7},this)]},void 0,!0,{fileName:L,lineNumber:118,columnNumber:5},this)},{},void 0,!1,{fileName:`/app/applet/src/main.tsx`,lineNumber:5,columnNumber:53},void 0));