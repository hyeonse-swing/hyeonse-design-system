'use client';
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Input = Input;
exports.Textarea = Textarea;
exports.Select = Select;
exports.NativeSelect = NativeSelect;
exports.Combobox = Combobox;
exports.MultiSelect = MultiSelect;
exports.Switch = Switch;
exports.RadioGroup = RadioGroup;
exports.Slider = Slider;
exports.NumberField = NumberField;
exports.DateField = DateField;
exports.FileInput = FileInput;
exports.PasswordField = PasswordField;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const select_1 = require("@base-ui/react/select");
const combobox_1 = require("@base-ui/react/combobox");
const switch_1 = require("@base-ui/react/switch");
const radio_group_1 = require("@base-ui/react/radio-group");
const radio_1 = require("@base-ui/react/radio");
const number_field_1 = require("@base-ui/react/number-field");
const sizing_js_1 = require("./sizing.js");
const focus_guard_labels_js_1 = require("./focus-guard-labels.js");
function ids(id, hint, error) {
    return { hintId: hint ? `${id}-hint` : undefined, errorId: error ? `${id}-error` : undefined };
}
function description({ hintId, errorId, describedBy }) {
    return [describedBy?.trim(), hintId, errorId].filter(Boolean).join(' ') || undefined;
}
function assignInputRef(ref, node) {
    if (typeof ref === 'function')
        return ref(node);
    if (ref)
        ref.current = node;
}
function useFormReset(reset, formId, forwardedRef) {
    const [input, setInput] = (0, react_1.useState)(null);
    const resetRef = (0, react_1.useRef)(reset);
    resetRef.current = reset;
    const inputRef = (0, react_1.useCallback)((node) => {
        setInput(node);
        const cleanup = assignInputRef(forwardedRef, node);
        if (node)
            return () => {
                setInput(current => current === node ? null : current);
                if (typeof cleanup === 'function')
                    cleanup();
                else
                    assignInputRef(forwardedRef, null);
            };
    }, [forwardedRef]);
    (0, react_1.useEffect)(() => {
        // The hidden native input knows its owner, including a form="id" outside the tree.
        const owner = input?.form;
        if (!owner)
            return;
        let active = true;
        const onReset = (event) => {
            // reset is cancelable. Observe defaultPrevented after all form handlers run.
            queueMicrotask(() => {
                if (active && !event.defaultPrevented)
                    resetRef.current();
            });
        };
        owner.addEventListener('reset', onReset);
        return () => { active = false; owner.removeEventListener('reset', onReset); };
    }, [input, formId]);
    return { input, inputRef };
}
function copyInitial(value) {
    return Array.isArray(value) ? [...value] : value;
}
function useResettableValue(value, defaultValue, form, forwardedRef, afterReset) {
    const initial = (0, react_1.useRef)(copyInitial(defaultValue));
    const [local, setLocal] = (0, react_1.useState)(() => copyInitial(initial.current));
    const [, refresh] = (0, react_1.useReducer)((count) => count + 1, 0);
    const controlled = value !== undefined;
    const { input, inputRef } = useFormReset(() => {
        if (!controlled)
            setLocal(copyInitial(initial.current));
        afterReset?.();
        // Native reset also mutates Base UI's hidden input. Re-render controlled fields
        // so React reapplies the caller-owned value after the browser's default action.
        refresh();
    }, form, forwardedRef);
    return {
        current: controlled ? value : local,
        change(next) { if (!controlled)
            setLocal(next); },
        input,
        inputRef,
    };
}
function FieldShell({ label, hint, error, id, hintId, errorId, disabled, children, labelNode, className, size }) {
    return (0, jsx_runtime_1.jsxs)("div", { "data-hds-size": size, className: `hds-field${disabled ? ' hds-field--disabled' : ''}${className ? ` ${className}` : ''}`, children: [labelNode === undefined ? (0, jsx_runtime_1.jsx)("label", { className: "hds-field__label", htmlFor: id, children: label }) : labelNode, children, hint && (0, jsx_runtime_1.jsx)("p", { className: "hds-field__hint", id: hintId, children: hint }), error && (0, jsx_runtime_1.jsx)("p", { className: "hds-field__error", id: errorId, children: error })] });
}
function Input({ type = 'text', size, inputSize, className, ref, ...props }) {
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)("input", { ...props, ref: ref, type: type, size: inputSize, "data-hds-size": resolvedSize, className: `hds-field__control${className ? ` ${className}` : ''}` });
}
function Textarea({ label, hint, error, size, id, className, disabled, ref, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }) {
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, children: (0, jsx_runtime_1.jsx)("textarea", { ...props, ref: ref, id: inputId, disabled: disabled, className: `hds-field__control hds-field__textarea${className ? ` ${className}` : ''}`, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid }) });
}
function FieldChevron() {
    return (0, jsx_runtime_1.jsx)("svg", { viewBox: "0 0 20 20", fill: "none", "aria-hidden": "true", children: (0, jsx_runtime_1.jsx)("path", { d: "m5 7.5 5 5 5-5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
function optionLabel(options, value) {
    return value == null ? '' : options.find(option => option.value === value)?.label ?? value;
}
function Select({ label, hint, error, size, options, name, form, id, required, disabled, readOnly, value, defaultValue, onValueChange, placeholder = '선택하세요', className, ref, 'aria-describedby': describedBy, 'aria-invalid': invalid }) {
    (0, focus_guard_labels_js_1.useHdsFocusGuardLabels)();
    const generatedId = (0, react_1.useId)();
    const triggerId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const selected = useResettableValue(value, defaultValue ?? null, form);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: triggerId, labelNode: null, children: (0, jsx_runtime_1.jsxs)(select_1.Select.Root, { id: triggerId, items: options, name: name, form: form, required: required, disabled: disabled, readOnly: readOnly, value: selected.current, inputRef: selected.inputRef, onValueChange: next => { onValueChange?.(next); selected.change(next); }, children: [(0, jsx_runtime_1.jsx)(select_1.Select.Label, { className: "hds-field__label", children: label }), (0, jsx_runtime_1.jsxs)(select_1.Select.Trigger, { ref: ref, id: triggerId, className: `hds-field__control hds-field__trigger${className ? ` ${className}` : ''}`, "aria-label": label, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid, children: [(0, jsx_runtime_1.jsx)(select_1.Select.Value, { placeholder: placeholder }), (0, jsx_runtime_1.jsx)(select_1.Select.Icon, { className: "hds-field__chevron", "aria-hidden": "true", children: (0, jsx_runtime_1.jsx)(FieldChevron, {}) })] }), (0, jsx_runtime_1.jsx)(select_1.Select.Portal, { children: (0, jsx_runtime_1.jsx)(select_1.Select.Positioner, { sideOffset: 4, alignItemWithTrigger: false, "data-hds-size": resolvedSize, className: "hds-field__positioner", children: (0, jsx_runtime_1.jsx)(select_1.Select.Popup, { className: "hds-field__popup", children: (0, jsx_runtime_1.jsx)(select_1.Select.List, { className: "hds-field__list", children: options.map(option => (0, jsx_runtime_1.jsxs)(select_1.Select.Item, { value: option.value, label: option.label, disabled: option.disabled, className: "hds-field__option", children: [(0, jsx_runtime_1.jsx)(select_1.Select.ItemText, { children: option.label }), (0, jsx_runtime_1.jsx)(select_1.Select.ItemIndicator, { "aria-hidden": "true", children: "\u2713" })] }, option.value)) }) }) }) })] }) });
}
function NativeSelect({ label, hint, error, size, options, name, form, id, required, disabled, value, defaultValue, onValueChange, placeholder = '선택하세요', className, ref, 'aria-describedby': describedBy, 'aria-invalid': invalid }) {
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    const selectRef = (0, react_1.useRef)(null);
    const setRef = (0, react_1.useCallback)((node) => {
        selectRef.current = node;
        if (typeof ref === 'function') {
            const cleanup = ref(node);
            if (typeof cleanup === 'function')
                return () => {
                    selectRef.current = null;
                    cleanup();
                };
        }
        else if (ref) {
            ref.current = node;
        }
    }, [ref]);
    (0, react_1.useLayoutEffect)(() => {
        const select = selectRef.current;
        if (!select || value === undefined)
            return;
        // A native form reset restores each option's defaultSelected flag before
        // returning to the caller. Keep that default aligned with the controlled
        // value so synchronous FormData reads see the same value as React.
        for (const option of Array.from(select.options))
            option.defaultSelected = option.value === (value ?? '');
    }, [value, options]);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, children: (0, jsx_runtime_1.jsxs)("div", { className: "hds-field__nativeSelectWrap", children: [(0, jsx_runtime_1.jsxs)("select", { ref: setRef, id: inputId, name: name, form: form, required: required, disabled: disabled, value: value === undefined ? undefined : value ?? '', defaultValue: value === undefined ? defaultValue ?? '' : undefined, onChange: event => onValueChange?.(event.currentTarget.value || null), "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid, className: `hds-field__control hds-field__nativeSelect${className ? ` ${className}` : ''}`, children: [(0, jsx_runtime_1.jsx)("option", { value: "", disabled: required, children: placeholder }), options.map(option => (0, jsx_runtime_1.jsx)("option", { value: option.value, disabled: option.disabled, children: option.label }, option.value))] }), (0, jsx_runtime_1.jsx)("span", { className: "hds-field__chevron hds-field__nativeSelectIcon", "aria-hidden": "true", children: (0, jsx_runtime_1.jsx)(FieldChevron, {}) })] }) });
}
function Combobox({ label, hint, error, size, options, name, form, id, required, disabled, readOnly, value, defaultValue, onValueChange, placeholder = '검색해서 선택하세요', emptyText = '일치하는 항목이 없어요.', openLabel = '목록 열기', inputValue, defaultInputValue, onInputValueChange, className, ref, 'aria-describedby': describedBy, 'aria-invalid': invalid }) {
    (0, focus_guard_labels_js_1.useHdsFocusGuardLabels)();
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const items = combobox_1.Combobox.createItems(options, { getValue: option => option.value, getLabel: option => option.label });
    const initialSelection = (0, react_1.useRef)(defaultValue ?? null);
    const [query, setQuery] = (0, react_1.useState)(() => defaultInputValue ?? optionLabel(options, value !== undefined ? value : initialSelection.current));
    const selected = useResettableValue(value, defaultValue ?? null, form, undefined, () => {
        if (inputValue === undefined)
            setQuery(defaultInputValue ?? optionLabel(options, value !== undefined ? value : initialSelection.current));
    });
    const controlledLabel = value !== undefined ? optionLabel(options, value) : '';
    (0, react_1.useEffect)(() => {
        if (value !== undefined && inputValue === undefined && defaultInputValue === undefined)
            setQuery(controlledLabel);
    }, [value, inputValue, defaultInputValue, controlledLabel]);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, children: (0, jsx_runtime_1.jsxs)(combobox_1.Combobox.Root, { items: items, name: name, form: form, required: required, disabled: disabled, readOnly: readOnly, value: selected.current, inputRef: selected.inputRef, onValueChange: next => { onValueChange?.(next); selected.change(next); }, inputValue: inputValue !== undefined ? inputValue : query, onInputValueChange: next => { onInputValueChange?.(next); if (inputValue === undefined)
                setQuery(next); }, children: [(0, jsx_runtime_1.jsxs)(combobox_1.Combobox.InputGroup, { className: "hds-field__inputGroup", children: [(0, jsx_runtime_1.jsx)(combobox_1.Combobox.Input, { ref: ref, id: inputId, placeholder: placeholder, className: `hds-field__control hds-field__comboInput${className ? ` ${className}` : ''}`, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid }), (0, jsx_runtime_1.jsx)(combobox_1.Combobox.Trigger, { className: "hds-field__iconButton", "aria-label": openLabel, disabled: disabled || readOnly, children: (0, jsx_runtime_1.jsx)(FieldChevron, {}) })] }), (0, jsx_runtime_1.jsx)(combobox_1.Combobox.Portal, { children: (0, jsx_runtime_1.jsx)(combobox_1.Combobox.Positioner, { sideOffset: 4, "data-hds-size": resolvedSize, className: "hds-field__positioner", children: (0, jsx_runtime_1.jsxs)(combobox_1.Combobox.Popup, { className: "hds-field__popup", children: [(0, jsx_runtime_1.jsx)(combobox_1.Combobox.Empty, { className: "hds-field__empty", children: emptyText }), (0, jsx_runtime_1.jsx)(combobox_1.Combobox.List, { className: "hds-field__list", children: (option) => (0, jsx_runtime_1.jsxs)(combobox_1.Combobox.Item, { value: option.value, disabled: option.disabled, className: "hds-field__option", children: [(0, jsx_runtime_1.jsx)("span", { children: option.label }), (0, jsx_runtime_1.jsx)(combobox_1.Combobox.ItemIndicator, { "aria-hidden": "true", children: "\u2713" })] }, option.value) })] }) }) })] }) });
}
function MultiSelect({ label, hint, error, size, options, name, form, id, required, disabled, readOnly, value, defaultValue, onValueChange, placeholder = '검색해서 선택하세요', emptyText = '일치하는 항목이 없어요.', openLabel = '목록 열기', selectedLabel = '선택한 항목', removeLabel = item => `${item} 제거`, chipDescription = 'Backspace 또는 Delete 키로 제거', inputDescription = count => `${count}개 선택됨. 입력 시작점에서 왼쪽 화살표 키를 누르면 선택 항목으로 이동합니다.`, inputValue, defaultInputValue, onInputValueChange, className, ref, 'aria-describedby': describedBy, 'aria-invalid': invalid }) {
    (0, focus_guard_labels_js_1.useHdsFocusGuardLabels)();
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const items = combobox_1.Combobox.createItems(options, { getValue: option => option.value, getLabel: option => option.label });
    const [query, setQuery] = (0, react_1.useState)(defaultInputValue ?? '');
    const selected = useResettableValue(value, defaultValue ?? [], form, undefined, () => {
        if (inputValue === undefined)
            setQuery(defaultInputValue ?? '');
    });
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, children: (0, jsx_runtime_1.jsxs)(combobox_1.Combobox.Root, { items: items, multiple: true, name: name, form: form, required: required, disabled: disabled, readOnly: readOnly, value: selected.current, inputRef: selected.inputRef, onValueChange: next => { onValueChange?.(next); selected.change(next); }, inputValue: inputValue !== undefined ? inputValue : query, onInputValueChange: next => { onInputValueChange?.(next); if (inputValue === undefined)
                setQuery(next); }, children: [(0, jsx_runtime_1.jsxs)(combobox_1.Combobox.InputGroup, { className: `hds-field__inputGroup hds-field__multiGroup${className ? ` ${className}` : ''}`, children: [(0, jsx_runtime_1.jsx)(combobox_1.Combobox.Value, { children: (selected) => (0, jsx_runtime_1.jsxs)(combobox_1.Combobox.Chips, { className: "hds-field__chips", "aria-label": selected.length ? selectedLabel : undefined, children: [selected.map(item => { const itemLabel = options.find(option => option.value === item)?.label ?? item; return (0, jsx_runtime_1.jsxs)(combobox_1.Combobox.Chip, { role: "group", className: "hds-field__chip", "aria-label": itemLabel, "aria-description": chipDescription, children: [itemLabel, (0, jsx_runtime_1.jsx)(combobox_1.Combobox.ChipRemove, { className: "hds-field__chipRemove", "aria-label": removeLabel(itemLabel), disabled: disabled || readOnly, children: (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u00D7" }) })] }, item); }), (0, jsx_runtime_1.jsx)(combobox_1.Combobox.Input, { ref: ref, id: inputId, placeholder: selected.length ? '' : placeholder, className: "hds-field__comboInput hds-field__multiInput", "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid, "aria-description": selected.length ? inputDescription(selected.length) : undefined })] }) }), (0, jsx_runtime_1.jsx)(combobox_1.Combobox.Trigger, { className: "hds-field__iconButton", "aria-label": openLabel, disabled: disabled || readOnly, children: (0, jsx_runtime_1.jsx)(FieldChevron, {}) })] }), (0, jsx_runtime_1.jsx)(combobox_1.Combobox.Portal, { children: (0, jsx_runtime_1.jsx)(combobox_1.Combobox.Positioner, { sideOffset: 4, "data-hds-size": resolvedSize, className: "hds-field__positioner", children: (0, jsx_runtime_1.jsxs)(combobox_1.Combobox.Popup, { className: "hds-field__popup", children: [(0, jsx_runtime_1.jsx)(combobox_1.Combobox.Empty, { className: "hds-field__empty", children: emptyText }), (0, jsx_runtime_1.jsx)(combobox_1.Combobox.List, { className: "hds-field__list", children: (option) => (0, jsx_runtime_1.jsxs)(combobox_1.Combobox.Item, { value: option.value, disabled: option.disabled, className: "hds-field__option", children: [(0, jsx_runtime_1.jsx)("span", { children: option.label }), (0, jsx_runtime_1.jsx)(combobox_1.Combobox.ItemIndicator, { "aria-hidden": "true", children: "\u2713" })] }, option.value) })] }) }) })] }) });
}
function Switch({ label, hint, error, size, id, name, form, value, uncheckedValue, required, disabled, readOnly, checked, defaultChecked, onCheckedChange, ref, className, 'aria-describedby': describedBy, 'aria-invalid': invalid }) {
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const selection = useResettableValue(checked, defaultChecked ?? false, form, ref);
    (0, react_1.useLayoutEffect)(() => {
        if (selection.input && checked !== undefined)
            selection.input.defaultChecked = checked;
    }, [selection.input, checked]);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, labelNode: (0, jsx_runtime_1.jsx)("span", { className: "hds-field__label", children: label }), children: (0, jsx_runtime_1.jsx)(switch_1.Switch.Root, { id: inputId, inputRef: selection.inputRef, name: name, form: form, value: value, uncheckedValue: uncheckedValue, required: required, disabled: disabled, readOnly: readOnly, checked: selection.current, onCheckedChange: next => { onCheckedChange?.(next); selection.change(next); }, className: `hds-field__switch${className ? ` ${className}` : ''}`, "aria-label": label, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid, children: (0, jsx_runtime_1.jsx)(switch_1.Switch.Thumb, { className: "hds-field__switchThumb" }) }) });
}
function RadioGroup({ label, hint, error, size, options, name, form, required, disabled, readOnly, value, defaultValue, onValueChange, ref, className, 'aria-describedby': describedBy, 'aria-invalid': invalid }) {
    const generatedId = (0, react_1.useId)();
    const { hintId, errorId } = ids(generatedId, hint, error);
    const selection = useResettableValue(value, defaultValue ?? null, form, ref);
    (0, react_1.useLayoutEffect)(() => {
        if (!selection.input || value === undefined)
            return;
        // The browser resets Base UI's native radio inputs from defaultChecked.
        // Keep each default aligned with the caller-owned selection.
        const group = selection.input.closest('[role="radiogroup"]');
        for (const input of Array.from(group?.querySelectorAll('input[type="radio"]') ?? [])) {
            input.defaultChecked = input.value === value;
        }
    }, [selection.input, value, options]);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: generatedId, labelNode: (0, jsx_runtime_1.jsx)("span", { className: "hds-field__label", id: `${generatedId}-label`, children: label }), children: (0, jsx_runtime_1.jsx)(radio_group_1.RadioGroup, { value: selection.current, onValueChange: next => { if (next !== null)
                onValueChange?.(next); selection.change(next); }, name: name, form: form, required: required, disabled: disabled, readOnly: readOnly, inputRef: selection.inputRef, className: `hds-field__radioGroup${className ? ` ${className}` : ''}`, "aria-labelledby": `${generatedId}-label`, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid, children: options.map(option => (0, jsx_runtime_1.jsxs)("label", { className: "hds-field__radioOption", children: [(0, jsx_runtime_1.jsx)(radio_1.Radio.Root, { value: option.value, disabled: option.disabled, className: "hds-field__radio", children: (0, jsx_runtime_1.jsx)(radio_1.Radio.Indicator, { className: "hds-field__radioIndicator" }) }), (0, jsx_runtime_1.jsx)("span", { children: option.label })] }, option.value)) }) });
}
function Slider({ label, hint, error, size, inputSize, id, disabled, className, ref, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }) {
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, children: (0, jsx_runtime_1.jsx)("input", { ...props, size: inputSize, ref: ref, id: inputId, type: "range", disabled: disabled, className: `hds-field__slider${className ? ` ${className}` : ''}`, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid }) });
}
function NumberField({ label, hint, error, size, id, name, form, required, disabled, readOnly, value, defaultValue, onValueChange, min, max, step, locale, placeholder, incrementLabel = '값 증가', decrementLabel = '값 감소', ref, className, 'aria-describedby': describedBy, 'aria-invalid': invalid }) {
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const rootRef = (0, react_1.useRef)(null);
    const visibleRef = (0, react_1.useRef)(null);
    const focusTarget = (0, react_1.useRef)(null);
    const [resetKey, bumpResetKey] = (0, react_1.useReducer)((count) => count + 1, 0);
    const visibleInputRef = (0, react_1.useCallback)((node) => {
        visibleRef.current = node;
        const cleanup = assignInputRef(ref, node);
        if (node)
            return () => {
                if (visibleRef.current === node)
                    visibleRef.current = null;
                if (typeof cleanup === 'function')
                    cleanup();
                else
                    assignInputRef(ref, null);
            };
    }, [ref]);
    const number = useResettableValue(value, defaultValue ?? null, form, undefined, () => {
        const root = rootRef.current;
        const active = root?.ownerDocument.activeElement;
        focusTarget.current = active === visibleRef.current ? -1 : active && root?.contains(active)
            ? Array.from(root.querySelectorAll('button')).indexOf(active)
            : null;
        // Base UI 1.9 keeps a separate editable string buffer. It has no reset API;
        // a new root reconstructs that buffer from the accepted reset value.
        bumpResetKey();
    });
    (0, react_1.useLayoutEffect)(() => {
        if (focusTarget.current === null)
            return;
        const target = focusTarget.current === -1 ? visibleRef.current : rootRef.current?.querySelectorAll('button')[focusTarget.current];
        focusTarget.current = null;
        target?.focus();
    }, [resetKey]);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, children: (0, jsx_runtime_1.jsx)(number_field_1.NumberField.Root, { ref: rootRef, id: inputId, name: name, form: form, required: required, disabled: disabled, readOnly: readOnly, value: number.current, inputRef: number.inputRef, onValueChange: next => { onValueChange?.(next); number.change(next); }, min: min, max: max, step: step, locale: locale, children: (0, jsx_runtime_1.jsxs)(number_field_1.NumberField.Group, { className: "hds-field__numberGroup", children: [(0, jsx_runtime_1.jsx)(number_field_1.NumberField.Input, { ref: visibleInputRef, id: inputId, placeholder: placeholder, className: `hds-field__control hds-field__numberInput${className ? ` ${className}` : ''}`, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid }), (0, jsx_runtime_1.jsx)(number_field_1.NumberField.Decrement, { className: "hds-field__stepper", "aria-label": decrementLabel, children: (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u2212" }) }), (0, jsx_runtime_1.jsx)(number_field_1.NumberField.Increment, { className: "hds-field__stepper", "aria-label": incrementLabel, children: (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "+" }) })] }) }, resetKey) });
}
function DateField({ label, hint, error, size, inputSize, id, disabled, className, ref, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }) {
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, children: (0, jsx_runtime_1.jsx)("input", { ...props, size: inputSize, ref: ref, id: inputId, type: "date", disabled: disabled, className: `hds-field__control${className ? ` ${className}` : ''}`, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid }) });
}
function FileInput({ label, hint, error, size, inputSize, id, disabled, className, ref, 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }) {
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, children: (0, jsx_runtime_1.jsx)("input", { ...props, size: inputSize, ref: ref, id: inputId, type: "file", disabled: disabled, className: `hds-field__control hds-field__file${className ? ` ${className}` : ''}`, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid }) });
}
function PasswordField({ label, hint, error, size, inputSize, id, disabled, className, ref, showLabel = '비밀번호 표시', hideLabel = '비밀번호 숨기기', 'aria-describedby': describedBy, 'aria-invalid': invalid, ...props }) {
    const generatedId = (0, react_1.useId)();
    const inputId = id ?? generatedId;
    const { hintId, errorId } = ids(generatedId, hint, error);
    const [visible, setVisible] = (0, react_1.useState)(false);
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(FieldShell, { label, hint, error, hintId, errorId, disabled, size: resolvedSize, id: inputId, children: (0, jsx_runtime_1.jsxs)("div", { className: "hds-field__passwordGroup", children: [(0, jsx_runtime_1.jsx)("input", { ...props, size: inputSize, ref: ref, id: inputId, type: visible ? 'text' : 'password', disabled: disabled, className: `hds-field__control hds-field__passwordInput${className ? ` ${className}` : ''}`, "aria-describedby": description({ hintId, errorId, describedBy }), "aria-invalid": error ? true : invalid }), (0, jsx_runtime_1.jsx)("button", { type: "button", className: "hds-field__passwordToggle", disabled: disabled, "aria-label": visible ? hideLabel : showLabel, "aria-pressed": visible, onClick: () => setVisible(previous => !previous), children: visible ? hideLabel : showLabel })] }) });
}
