import { g as getDefaultExportFromCjs } from './_commonjsHelpers-BFTU3MAI.js';
import { q as qodly_6fa741d64953ed9604fa__mf_v__runtimeInit__mf_v__, a as index_cjs } from './qodly_6fa741d64953ed9604fa__mf_v__runtimeInit__mf_v__-DQKBCE02.js';

// dev uses dynamic import to separate chunks
    
    const {loadShare} = index_cjs;
    const {initPromise} = qodly_6fa741d64953ed9604fa__mf_v__runtimeInit__mf_v__;
    const res = initPromise.then(_ => loadShare("react-dom", {
    customShareInfo: {shareConfig:{
      singleton: true,
      strictVersion: false,
      requiredVersion: "^17.0.2"
    }}}));
    const exportModule = await res.then(factory => factory());
    var qodly_6fa741d64953ed9604fa__loadShare__react_mf_2_dom__loadShare__ = exportModule;

const Si = /*@__PURE__*/getDefaultExportFromCjs(qodly_6fa741d64953ed9604fa__loadShare__react_mf_2_dom__loadShare__);

export { Si as S, qodly_6fa741d64953ed9604fa__loadShare__react_mf_2_dom__loadShare__ as q };
