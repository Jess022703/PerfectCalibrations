"use strict";
var __dsPreview = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // ds-raw:__ds_raw__
  var require_ds_raw = __commonJS({
    "ds-raw:__ds_raw__"(exports, module) {
      init_define_import_meta_env();
      module.exports = window.PerfectCalibrations;
    }
  });

  // shim:react-shim
  var require_react_shim = __commonJS({
    "shim:react-shim"(exports, module) {
      init_define_import_meta_env();
      var R = window.React;
      function np(p, k) {
        var o = {};
        for (var x in p) if (x !== "children") o[x] = p[x];
        if (k !== void 0) o.key = k;
        return o;
      }
      function jsx2(t, p, k) {
        var c = p && p.children;
        return c === void 0 ? R.createElement(t, np(p, k)) : R.createElement(t, np(p, k), c);
      }
      function jsxs2(t, p, k) {
        return R.createElement.apply(R, [t, np(p, k)].concat(p.children));
      }
      module.exports = R;
      module.exports.jsx = jsx2;
      module.exports.jsxs = jsxs2;
      module.exports.jsxDEV = function(t, p, k, s) {
        return (s ? jsxs2 : jsx2)(t, p, k);
      };
      module.exports.Fragment = R.Fragment;
    }
  });

  // .design-sync/previews/ServiceCard.tsx
  var ServiceCard_exports = {};
  __export(ServiceCard_exports, {
    Compact: () => Compact,
    Detailed: () => Detailed
  });
  init_define_import_meta_env();

  // ds-shim:ds
  var ds_exports = {};
  __export(ds_exports, {
    default: () => ds_default
  });
  init_define_import_meta_env();
  __reExport(ds_exports, __toESM(require_ds_raw()));
  var g = window.PerfectCalibrations;
  var ds_default = "default" in g ? g.default : g;

  // .design-sync/previews/ServiceCard.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var IconGauge = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "9", strokeWidth: 1.5 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "1.5", strokeWidth: 1.5 }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "12", y1: "3", x2: "12", y2: "5.5", strokeWidth: 2, strokeLinecap: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "3", y1: "12", x2: "5.5", y2: "12", strokeWidth: 2, strokeLinecap: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "21", y1: "12", x2: "18.5", y2: "12", strokeWidth: 2, strokeLinecap: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "5.6", y1: "5.6", x2: "7.4", y2: "7.4", strokeWidth: 2, strokeLinecap: "round" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { x1: "12", y1: "12", x2: "16", y2: "8", strokeWidth: 1.5, strokeLinecap: "round" })
  ] });
  function Compact() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      ds_exports.ServiceCard,
      {
        variant: "compact",
        icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconGauge, {}),
        title: "Instrument Calibration",
        description: "NIST-traceable calibration of pressure gauges, transmitters, RTDs, thermocouples, mA/Vdc/Vac/Hz, humidity, RPM, weight, and gas instruments — with full certification."
      }
    );
  }
  function Detailed() {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      ds_exports.ServiceCard,
      {
        variant: "detailed",
        icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconGauge, {}),
        title: "Instrument Calibration (NIST Traceable)",
        description: "We operate our own calibration equipment with traceability certification to NIST — the National Institute of Standards and Technology. We test, adjust, and certify pressure gauges, pressure transmitters, pressure switches, differential pressure transmitters, temperature instruments, RTDs, thermocouples, frequency, mA, Vdc, Vac, Hz, humidity, RPM, weight, and gas instruments."
      }
    );
  }
  return __toCommonJS(ServiceCard_exports);
})();
