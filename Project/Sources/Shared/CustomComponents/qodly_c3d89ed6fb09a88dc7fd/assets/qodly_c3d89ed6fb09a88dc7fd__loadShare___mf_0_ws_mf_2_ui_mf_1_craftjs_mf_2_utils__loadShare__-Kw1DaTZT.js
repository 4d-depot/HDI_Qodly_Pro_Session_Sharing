import { q as qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__, a as index_cjs } from './qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__-CD1TtLW4.js';

// dev uses dynamic import to separate chunks
    
    const {loadShare} = index_cjs;
    const {initPromise} = qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__;
    const res = initPromise.then(_ => loadShare("@ws-ui/craftjs-utils", {
    customShareInfo: {shareConfig:{
      singleton: true,
      strictVersion: false,
      requiredVersion: "^0.2.3"
    }}}));
    const exportModule = await res.then(factory => factory());
    var qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_craftjs_mf_2_utils__loadShare__ = exportModule;

export { qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_craftjs_mf_2_utils__loadShare__ as q };
