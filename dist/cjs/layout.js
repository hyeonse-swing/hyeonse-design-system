'use client';
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SizeProvider = SizeProvider;
exports.Stack = Stack;
exports.Inline = Inline;
exports.Grid = Grid;
exports.Container = Container;
const jsx_runtime_1 = require("react/jsx-runtime");
const sizing_js_1 = require("./sizing.js");
/** Shares size through React portals without adding an element to the page. */
function SizeProvider({ size, children }) {
    return (0, jsx_runtime_1.jsx)(sizing_js_1.SizeContext.Provider, { value: size, children: children });
}
function Stack({ size, gap, align = 'stretch', className, style, children, ...props }) {
    const resolved = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(sizing_js_1.SizeContext.Provider, { value: resolved, children: (0, jsx_runtime_1.jsx)("div", { ...props, "data-hds-size": resolved, "data-hds-gap": gap, "data-align": align, className: `hds-stack${className ? ` ${className}` : ''}`, style: style, children: children }) });
}
function Inline({ size, gap, align = 'center', justify = 'start', wrap = true, className, children, ...props }) {
    const resolved = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(sizing_js_1.SizeContext.Provider, { value: resolved, children: (0, jsx_runtime_1.jsx)("div", { ...props, "data-hds-size": resolved, "data-hds-gap": gap, "data-align": align, "data-justify": justify, "data-wrap": wrap, className: `hds-inline${className ? ` ${className}` : ''}`, children: children }) });
}
/** Columns collapse with available width; minItemWidth controls the preferred item width. */
function Grid({ size, gap, columns = 2, minItemWidth = '14rem', style, className, children, ...props }) {
    const resolved = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(sizing_js_1.SizeContext.Provider, { value: resolved, children: (0, jsx_runtime_1.jsx)("div", { ...props, "data-hds-size": resolved, "data-hds-gap": gap, className: `hds-grid${className ? ` ${className}` : ''}`, style: { '--hds-grid-columns': columns, '--hds-grid-min': minItemWidth, ...style }, children: children }) });
}
/** A centered, fluid container capped by its size with scaled horizontal padding. */
function Container({ size, fluid = false, className, children, ...props }) {
    const resolved = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(sizing_js_1.SizeContext.Provider, { value: resolved, children: (0, jsx_runtime_1.jsx)("div", { ...props, "data-hds-size": resolved, "data-fluid": fluid, className: `hds-container${className ? ` ${className}` : ''}`, children: children }) });
}
