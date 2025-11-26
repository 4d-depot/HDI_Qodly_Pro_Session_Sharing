import './qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__-CD1TtLW4.js';
import { q as qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__ } from './qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__-BGXUFEFd.js';
import { F } from './qodly_c3d89ed6fb09a88dc7fd__loadShare__react__loadShare__-DxjsxQVD.js';
import { M as Mi } from './qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_2_dom__loadShare__-BTIT2Z60.js';
import { q as qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__, c as components } from './index-Dvxk4guN.js';
import './_commonjsHelpers-BFTU3MAI.js';

function App() {
  return /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.WebformEditorStandalone, { userComponents: components });
}

const loadHostRuntime = async () => {
  if (typeof document === "undefined") {
    return;
  }
  if (document.getElementById("qodly-host-runtime")) {
    return;
  }
  await new Promise((resolve) => {
    const script = document.createElement("script");
    script.id = "qodly-host-runtime";
    script.src = "/$lib/dist/bundle.min.js";
    script.async = false;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => resolve(), { once: true });
    document.head.appendChild(script);
  });
};
const bootstrap = async () => {
  await loadHostRuntime();
  Mi.render(
    /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(F.StrictMode, { children: /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(App, {}) }),
    document.getElementById("root")
  );
};
void bootstrap();
