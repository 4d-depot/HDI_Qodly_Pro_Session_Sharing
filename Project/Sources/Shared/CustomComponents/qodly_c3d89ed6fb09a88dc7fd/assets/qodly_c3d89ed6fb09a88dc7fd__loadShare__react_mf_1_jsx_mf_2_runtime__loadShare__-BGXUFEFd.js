import { q as qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__, a as index_cjs } from './qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__-CD1TtLW4.js';

// dev uses dynamic import to separate chunks
    
    const {loadShare} = index_cjs;
    const {initPromise} = qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__;
    const res = initPromise.then(_ => loadShare("react/jsx-runtime", {
    customShareInfo: {shareConfig:{
      singleton: true,
      strictVersion: false,
      requiredVersion: "^17.0.2"
    }}}));
    const exportModule = await res.then(factory => factory());
    var qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__ = exportModule;

export { qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__ as q };
