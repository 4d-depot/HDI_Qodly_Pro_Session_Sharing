import { g as getDefaultExportFromCjs } from './_commonjsHelpers-BFTU3MAI.js';
import { q as qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__, a as index_cjs } from './qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__-CD1TtLW4.js';

// dev uses dynamic import to separate chunks
    
    const {loadShare} = index_cjs;
    const {initPromise} = qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__;
    const res = initPromise.then(_ => loadShare("react-dom", {
    customShareInfo: {shareConfig:{
      singleton: true,
      strictVersion: false,
      requiredVersion: "^17.0.2"
    }}}));
    const exportModule = await res.then(factory => factory());
    var qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_2_dom__loadShare__ = exportModule;

const Mi = /*@__PURE__*/getDefaultExportFromCjs(qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_2_dom__loadShare__);

export { Mi as M, qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_2_dom__loadShare__ as q };
