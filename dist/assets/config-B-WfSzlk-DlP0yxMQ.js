/*!
 * code-playpad — MIT © 2026 Seung Hun Lee
 * Bundles CodeMirror 6 and Lezer (MIT) © Marijn Haverbeke and others.
 * Full third-party licences: THIRD-PARTY-NOTICES.txt in this package.
 */var e="314.0.5",o=`https://cdn.jsdelivr.net/pyodide/v${e}/full/`,r=null;function p(){return o}function a(){return r}var c="https://cdn.jsdelivr.net/npm/@code-playpad/cpp-toolchain@1.0.0/dist/",d={indexURL:c,timeoutMs:12e4};function s(){return{...d}}var i={indexURL:"https://cdn.jsdelivr.net/npm/@code-playpad/csharp-toolchain@0.1.0/dist/",timeoutMs:12e4};function v(){return{...i}}var u={indexURL:"https://cdn.jsdelivr.net/npm/@code-playpad/toolchain-for-go@0.2.0/dist/",timeoutMs:12e4};function f(){return{...u}}var l=null;function m(){var n;let t=typeof document>"u"?null:((n=document.querySelector("script[nonce]"))==null?void 0:n.nonce)||null;return{runtimeURL:l,nonce:t}}export{f as _,p as a,c,s as d,v as m,a as o,m as x};
