'use client';
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Button = Button;
exports.TextField = TextField;
exports.Checkbox = Checkbox;
exports.Badge = Badge;
const jsx_runtime_1 = require("react/jsx-runtime");
const sizing_js_1 = require("./sizing.js");
const react_1 = require("react");
function Button({ variant = 'primary', size, loading = false, loadingLabel, type = 'button', disabled, className, children, ref, 'aria-busy': ariaBusy, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, ...props }) {
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    const showLoadingLabel = loading && Boolean(loadingLabel);
    return (0, jsx_runtime_1.jsx)("button", { ...props, ref: ref, type: type, "data-hds-size": resolvedSize, disabled: disabled || loading, "aria-busy": loading ? true : ariaBusy, "aria-label": showLoadingLabel ? loadingLabel : ariaLabel, "aria-labelledby": showLoadingLabel ? undefined : ariaLabelledBy, className: `hds-button hds-button--${variant} hds-button--${resolvedSize}${className ? ` ${className}` : ''}`, children: showLoadingLabel ? loadingLabel : children });
}
function descriptions(custom, hintId, errorId) {
    return [custom?.trim(), hintId, errorId].filter(Boolean).join(' ') || undefined;
}
function TextField({ label, hint, error, size, inputSize, type = 'text', id, className, disabled, ref, 'aria-describedby': ariaDescribedBy, 'aria-invalid': ariaInvalid, ...props }) {
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const hintId = hint ? `${generatedId}-hint` : undefined;
    const errorId = error ? `${generatedId}-error` : undefined;
    return (0, jsx_runtime_1.jsxs)("div", { "data-hds-size": resolvedSize, className: `hds-textField${disabled ? ' hds-textField--disabled' : ''}`, children: [(0, jsx_runtime_1.jsx)("label", { className: "hds-textField__label", htmlFor: inputId, children: label }), (0, jsx_runtime_1.jsx)("input", { ...props, ref: ref, id: inputId, type: type, size: inputSize, disabled: disabled, className: `hds-textField__input${className ? ` ${className}` : ''}`, "aria-describedby": descriptions(ariaDescribedBy, hintId, errorId), "aria-invalid": error ? true : ariaInvalid }), hint && (0, jsx_runtime_1.jsx)("p", { className: "hds-textField__hint", id: hintId, children: hint }), error && (0, jsx_runtime_1.jsx)("p", { className: "hds-textField__error", id: errorId, children: error })] });
}
function Checkbox({ label, hint, error, size, inputSize, id, className, disabled, readOnly, ref, onClick, onChange, 'aria-describedby': ariaDescribedBy, 'aria-invalid': ariaInvalid, 'aria-readonly': ariaReadOnly, ...props }) {
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const hintId = hint ? `${generatedId}-hint` : undefined;
    const errorId = error ? `${generatedId}-error` : undefined;
    const handleClick = (event) => {
        // Checkbox has no native readonly behavior. Cancel its native click default,
        // including keyboard-generated clicks, while keeping it focusable and submittable.
        if (readOnly)
            event.preventDefault();
        onClick?.(event);
    };
    return (0, jsx_runtime_1.jsxs)("div", { "data-hds-size": resolvedSize, className: `hds-checkbox${disabled ? ' hds-checkbox--disabled' : ''}${readOnly ? ' hds-checkbox--readOnly' : ''}`, children: [(0, jsx_runtime_1.jsxs)("label", { className: "hds-checkbox__label", htmlFor: inputId, children: [(0, jsx_runtime_1.jsx)("input", { ...props, ref: ref, id: inputId, type: "checkbox", size: inputSize, disabled: disabled, readOnly: readOnly, "aria-readonly": readOnly ? true : ariaReadOnly, "aria-describedby": descriptions(ariaDescribedBy, hintId, errorId), "aria-invalid": error ? true : ariaInvalid, className: `hds-checkbox__input${className ? ` ${className}` : ''}`, onClick: handleClick, onChange: readOnly ? undefined : onChange }), (0, jsx_runtime_1.jsx)("span", { className: "hds-checkbox__text", children: label })] }), hint && (0, jsx_runtime_1.jsx)("p", { className: "hds-checkbox__hint", id: hintId, children: hint }), error && (0, jsx_runtime_1.jsx)("p", { className: "hds-checkbox__error", id: errorId, children: error })] });
}
function Badge({ size, tone = 'neutral', className, children, ref, ...props }) {
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)("span", { "data-hds-size": resolvedSize, ...props, ref: ref, className: `hds-badge hds-badge--${tone}${className ? ` ${className}` : ''}`, children: children });
}
