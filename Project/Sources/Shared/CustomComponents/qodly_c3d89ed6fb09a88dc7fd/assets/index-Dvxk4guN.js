import { q as qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__ } from './qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__-BGXUFEFd.js';
import { q as qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__, a as index_cjs } from './qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__-CD1TtLW4.js';
import { F, q as qodly_c3d89ed6fb09a88dc7fd__loadShare__react__loadShare__ } from './qodly_c3d89ed6fb09a88dc7fd__loadShare__react__loadShare__-DxjsxQVD.js';
import { g as getDefaultExportFromCjs } from './_commonjsHelpers-BFTU3MAI.js';

// dev uses dynamic import to separate chunks
    
    const {loadShare} = index_cjs;
    const {initPromise} = qodly_c3d89ed6fb09a88dc7fd__mf_v__runtimeInit__mf_v__;
    const res = initPromise.then(_ => loadShare("@ws-ui/webform-editor", {
    customShareInfo: {shareConfig:{
      singleton: true,
      strictVersion: false,
      requiredVersion: "^1.6.0"
    }}}));
    const exportModule = await res.then(factory => factory());
    var qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__ = exportModule;

var DefaultContext = {
  color: undefined,
  size: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var IconContext = F.createContext && F.createContext(DefaultContext);

var __assign = undefined && undefined.__assign || function () {
  __assign = Object.assign || function (t) {
    for (var s, i = 1, n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
    }
    return t;
  };
  return __assign.apply(this, arguments);
};
var __rest = undefined && undefined.__rest || function (s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function") for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
    if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
  }
  return t;
};
function Tree2Element(tree) {
  return tree && tree.map(function (node, i) {
    return F.createElement(node.tag, __assign({
      key: i
    }, node.attr), Tree2Element(node.child));
  });
}
function GenIcon(data) {
  // eslint-disable-next-line react/display-name
  return function (props) {
    return F.createElement(IconBase, __assign({
      attr: __assign({}, data.attr)
    }, props), Tree2Element(data.child));
  };
}
function IconBase(props) {
  var elem = function (conf) {
    var attr = props.attr,
      size = props.size,
      title = props.title,
      svgProps = __rest(props, ["attr", "size", "title"]);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return F.createElement("svg", __assign({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className: className,
      style: __assign(__assign({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && F.createElement("title", null, title), props.children);
  };
  return IconContext !== undefined ? F.createElement(IconContext.Consumer, null, function (conf) {
    return elem(conf);
  }) : elem(DefaultContext);
}

// THIS FILE IS AUTO GENERATED
function FaLongArrowAltLeft (props) {
  return GenIcon({"attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M134.059 296H436c6.627 0 12-5.373 12-12v-56c0-6.627-5.373-12-12-12H134.059v-46.059c0-21.382-25.851-32.09-40.971-16.971L7.029 239.029c-9.373 9.373-9.373 24.569 0 33.941l86.059 86.059c15.119 15.119 40.971 4.411 40.971-16.971V296z"}}]})(props);
}function FaLongArrowAltRight (props) {
  return GenIcon({"attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z"}}]})(props);
}function FaRegStar (props) {
  return GenIcon({"attr":{"viewBox":"0 0 576 512"},"child":[{"tag":"path","attr":{"d":"M528.1 171.5L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6zM388.6 312.3l23.7 138.4L288 385.4l-124.3 65.3 23.7-138.4-100.6-98 139-20.2 62.2-126 62.2 126 139 20.2-100.6 98z"}}]})(props);
}

const commonSettings = [
  {
    key: "general",
    label: "General",
    type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.GROUP,
    isSubgroup: true,
    components: [
      {
        key: "icon",
        label: "Icon",
        type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.ICON_PICKER,
        defaultValue: "fa-star"
      },
      {
        key: "readOnly",
        label: "Read Only",
        type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.CHECKBOX
      },
      {
        key: "emptyColor",
        label: "Empty Color",
        type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.COLOR_PICKER
      },
      {
        key: "fullColor",
        label: "Full Color",
        type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.COLOR_PICKER
      }
    ]
  },
  {
    key: "values",
    label: "Values",
    type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.GROUP,
    isSubgroup: true,
    components: [
      {
        key: "start",
        label: "Start",
        type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.NUMBER_FIELD,
        defaultValue: 0
      },
      {
        key: "stop",
        label: "Stop",
        type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.NUMBER_FIELD,
        defaultValue: 5
      },
      {
        key: "step",
        label: "Step",
        type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.NUMBER_FIELD,
        defaultValue: 5,
        min: 1,
        max: 10
      }
    ]
  },
  {
    key: "advanced",
    label: "Advanced",
    type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.GROUP,
    isSubgroup: true,
    components: [
      {
        label: "Direction",
        type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.RADIOGROUP,
        defaultValue: "ltr",
        key: "direction",
        multiple: false,
        options: [
          {
            value: "rtl",
            tooltip: "Righ to Left",
            icon: FaLongArrowAltLeft
          },
          {
            value: "ltr",
            tooltip: "Left to Right",
            icon: FaLongArrowAltRight
          }
        ]
      },
      {
        key: "halfFillMode",
        label: "Half Fill Mode",
        type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.CHECKBOX
      }
    ]
  }
];
const Settings = [
  {
    key: "properties",
    label: "Properties",
    type: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.ESetting.GROUP,
    components: commonSettings
  },
  ...qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.load(qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.DEFAULT_SETTINGS).filter("borderRadius", "borders", "background", "dimensions", "color")
];
const BasicSettings = [
  ...commonSettings,
  ...qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.load(qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.BASIC_SETTINGS).filter("borderRadius", "borders")
];

const config = {
  craft: {
    displayName: "Rating",
    kind: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.EComponentKind.BASIC,
    props: {
      name: "",
      classNames: [],
      events: []
    },
    related: {
      settings: qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.Settings(Settings, BasicSettings)
    }
  },
  info: {
    displayName: "Rating",
    exposed: true,
    icon: FaRegStar,
    events: [
      {
        label: "On Change",
        value: "onchange"
      },
      {
        label: "On Click",
        value: "onclick"
      },
      {
        label: "On Blur",
        value: "onblur"
      },
      {
        label: "On Focus",
        value: "onfocus"
      },
      {
        label: "On MouseEnter",
        value: "onmouseenter"
      },
      {
        label: "On MouseLeave",
        value: "onmouseleave"
      },
      {
        label: "On KeyDown",
        value: "onkeydown"
      },
      {
        label: "On KeyUp",
        value: "onkeyup"
      }
    ],
    datasources: {
      accept: ["number"]
    }
  },
  defaultProps: {
    icon: "fa-star",
    direction: "ltr",
    fullColor: "rgb(255, 215, 0)",
    emptyColor: "rgb(243, 243, 243)"
  }
};

var classnames = {exports: {}};

/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/

(function (module) {
	/* global define */

	(function () {

		var hasOwn = {}.hasOwnProperty;

		function classNames () {
			var classes = '';

			for (var i = 0; i < arguments.length; i++) {
				var arg = arguments[i];
				if (arg) {
					classes = appendClass(classes, parseValue(arg));
				}
			}

			return classes;
		}

		function parseValue (arg) {
			if (typeof arg === 'string' || typeof arg === 'number') {
				return arg;
			}

			if (typeof arg !== 'object') {
				return '';
			}

			if (Array.isArray(arg)) {
				return classNames.apply(null, arg);
			}

			if (arg.toString !== Object.prototype.toString && !arg.toString.toString().includes('[native code]')) {
				return arg.toString();
			}

			var classes = '';

			for (var key in arg) {
				if (hasOwn.call(arg, key) && arg[key]) {
					classes = appendClass(classes, key);
				}
			}

			return classes;
		}

		function appendClass (value, newClass) {
			if (!newClass) {
				return value;
			}
		
			if (value) {
				return value + ' ' + newClass;
			}
		
			return value + newClass;
		}

		if (module.exports) {
			classNames.default = classNames;
			module.exports = classNames;
		} else {
			window.classNames = classNames;
		}
	}()); 
} (classnames));

var classnamesExports = classnames.exports;
const cn = /*@__PURE__*/getDefaultExportFromCjs(classnamesExports);

const Rating$2 = ({
  icon,
  style,
  className,
  step = 5,
  classNames = [],
  fullColor = "rgb(255, 215, 0)"
}) => {
  const {
    connectors: { connect }
  } = qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.useEnhancedNode();
  return /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx("div", { ref: connect, style, children: [...Array(step)].map((_star, index) => {
    return /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(
      "span",
      {
        style: { color: fullColor },
        className: cn(
          "fa fd-component",
          "fd-icon",
          icon,
          classNames,
          className
        )
      },
      index
    );
  }) });
};

const SimpleRating = ({
  hover,
  className,
  value,
  step,
  stepper,
  onMouseLeaveCallBack,
  onMouseEnterCallBack,
  onClickCallback,
  icon,
  classNames = [],
  direction = "ltr",
  style,
  fullColor,
  emptyColor
}) => {
  return /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx("div", { style, className: cn("inline-flex"), dir: direction, children: [...Array(step)].map((_star, index) => {
    const currentRating = index * stepper;
    return /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsxs("label", { children: [
      /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(
        "input",
        {
          className: "hidden",
          type: "radio",
          name: "rating",
          value,
          onClick: () => onClickCallback(currentRating + stepper)
        }
      ),
      /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(
        "span",
        {
          style: {
            color: (hover || value) >= index * stepper + 1 ? fullColor : emptyColor
          },
          onMouseEnter: () => onMouseEnterCallBack(currentRating),
          onMouseLeave: onMouseLeaveCallBack,
          className: cn(
            "fa fd-component",
            "fd-icon",
            "rating",
            icon,
            classNames,
            className
          )
        }
      )
    ] }, index);
  }) });
};

const FractionRating = ({
  className,
  onClickCallback,
  onMouseEvent,
  max = 5,
  readOnly,
  step,
  value,
  hover,
  stepper,
  classNames = [],
  icon,
  direction = "ltr",
  style,
  fullColor,
  emptyColor
}) => {
  const calculateDisplayValue = (index, event) => {
    const percentage = calculateHoverPercentage(event);
    const fraction = Math.ceil(percentage % 1 * stepper) / stepper;
    const precision = 10 ** 3;
    const displayValue = (index + (Math.floor(percentage) + Math.floor(fraction * precision) / precision)) * stepper;
    return displayValue > 0 ? displayValue > max ? max : displayValue : 1 / stepper;
  };
  const calculateHoverPercentage = (event) => {
    const clientX = event.clientX;
    const targetRect = event.currentTarget.getBoundingClientRect();
    const delta = direction === "rtl" ? targetRect.right - clientX : clientX - targetRect.left;
    return delta < 0 ? 0 : delta / targetRect.width;
  };
  const ratingParentStyle = {
    cursor: readOnly ? "default" : "pointer",
    display: "flex",
    position: "relative"
  };
  return /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx("div", { style, className: cn("inline-flex"), dir: direction, children: [...Array(step)].map((_star, index) => {
    return /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsxs(
      "label",
      {
        style: ratingParentStyle,
        onClick: (event) => {
          const result = calculateDisplayValue(index, event);
          onClickCallback(result);
        },
        onMouseMove: (event) => {
          const result = calculateDisplayValue(index, event);
          onMouseEvent(result);
        },
        onMouseLeave: () => {
          onMouseEvent(void 0);
        },
        children: [
          /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(
            "span",
            {
              style: { color: emptyColor },
              className: cn(
                "fa fd-component",
                "fd-icon",
                {
                  invisible: (hover || value) >= (index + 1) * stepper
                },
                icon,
                classNames,
                className
              )
            }
          ),
          /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(
            "span",
            {
              style: {
                color: fullColor,
                width: (hover || value) >= (index + 1) * stepper ? "100%" : (index + 1) * stepper - (hover || value) < stepper ? readOnly ? `${value / stepper % 1 * 100}%` : "50%" : "0%"
              },
              className: cn(
                "fa fd-component",
                "fd-icon",
                "rating",
                "overflow-hidden",
                "absolute",
                icon,
                classNames,
                className
              )
            }
          )
        ]
      },
      index
    );
  }) });
};

const Rating$1 = ({
  icon,
  direction,
  style,
  className,
  classNames = [],
  start,
  stop,
  step = 5,
  readOnly,
  halfFillMode,
  fullColor = "rgb(255, 215, 0)",
  emptyColor = "rgb(243, 243, 243)"
}) => {
  const { connect, emit } = qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.useRenderer();
  const [value, setValue] = qodly_c3d89ed6fb09a88dc7fd__loadShare__react__loadShare__.useState(() => 0);
  const [hover, setHover] = qodly_c3d89ed6fb09a88dc7fd__loadShare__react__loadShare__.useState(() => void 0);
  const stepper = ((start || 0) + (stop || 5)) / (step || 1);
  const {
    sources: { datasource: ds }
  } = qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.useSources();
  qodly_c3d89ed6fb09a88dc7fd__loadShare__react__loadShare__.useEffect(() => {
    if (!ds) return;
    const listener = async () => {
      const v = await ds.getValue();
      setValue(v || 0);
    };
    listener();
    ds.addListener("changed", listener);
    return () => {
      ds.removeListener("changed", listener);
    };
  }, [ds]);
  return /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx("div", { ref: connect, children: !halfFillMode ? /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(
    SimpleRating,
    {
      fullColor,
      emptyColor,
      style,
      onMouseEnterCallBack: (value2) => {
        !readOnly && setHover(value2 + 1);
      },
      onMouseLeaveCallBack: () => !readOnly && setHover(void 0),
      onClickCallback: (value2) => {
        !readOnly && ds.setValue(null, value2);
      },
      hover,
      value,
      step,
      stepper,
      classNames,
      className,
      icon,
      direction
    }
  ) : /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(
    FractionRating,
    {
      fullColor,
      emptyColor,
      style,
      onClickCallback: (value2) => {
        if (!readOnly) {
          ds.setValue(null, value2);
          emit("onchange");
        }
      },
      onMouseEvent: (value2) => {
        !readOnly && setHover(value2);
      },
      readOnly,
      hover,
      value,
      step,
      stepper,
      classNames,
      className,
      icon,
      min: start,
      max: stop,
      direction
    }
  ) });
};

const Rating = (props) => {
  const { enabled } = qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__.useEnhancedEditor((state) => ({
    enabled: state.options.enabled
  }));
  return enabled ? /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(Rating$2, { ...props }) : /* @__PURE__ */ qodly_c3d89ed6fb09a88dc7fd__loadShare__react_mf_1_jsx_mf_2_runtime__loadShare__.jsx(Rating$1, { ...props });
};
Rating.craft = config.craft;
Rating.info = config.info;
Rating.defaultProps = config.defaultProps;

const components = {
  // components
  Rating
};

const index = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: components
}, Symbol.toStringTag, { value: 'Module' }));

export { components as c, index as i, qodly_c3d89ed6fb09a88dc7fd__loadShare___mf_0_ws_mf_2_ui_mf_1_webform_mf_2_editor__loadShare__ as q };
