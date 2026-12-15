'use client';
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DropdownMenu = DropdownMenu;
exports.ContextMenu = ContextMenu;
exports.Dialog = Dialog;
exports.NativeDialog = NativeDialog;
exports.AlertDialog = AlertDialog;
exports.Sheet = Sheet;
exports.Popover = Popover;
exports.Tooltip = Tooltip;
exports.ToastProvider = ToastProvider;
exports.useToast = useToast;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const sizing_js_1 = require("./sizing.js");
const focus_guard_labels_js_1 = require("./focus-guard-labels.js");
const menu_1 = require("@base-ui/react/menu");
const context_menu_1 = require("@base-ui/react/context-menu");
const dialog_1 = require("@base-ui/react/dialog");
const alert_dialog_1 = require("@base-ui/react/alert-dialog");
const popover_1 = require("@base-ui/react/popover");
const tooltip_1 = require("@base-ui/react/tooltip");
const toast_1 = require("@base-ui/react/toast");
function Sized({ size, children }) {
    (0, focus_guard_labels_js_1.useHdsFocusGuardLabels)();
    const resolved = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(sizing_js_1.SizeContext.Provider, { value: resolved, children: children(resolved) });
}
function renderMenuEntries(entries, parts, size) {
    const { Item, CheckboxItem, CheckboxItemIndicator, Separator, SubmenuRoot, SubmenuTrigger, Portal, Positioner, Popup } = parts;
    return entries.map(entry => {
        if (entry.kind === 'separator')
            return (0, jsx_runtime_1.jsx)(Separator, { className: "hds-menu__separator" }, entry.id);
        if (entry.kind === 'action')
            return (0, jsx_runtime_1.jsx)(Item, { disabled: entry.disabled, onClick: entry.onSelect, className: `hds-menu__item${entry.danger ? ' hds-menu__item--danger' : ''}`, children: entry.label }, entry.id);
        if (entry.kind === 'checkbox')
            return (0, jsx_runtime_1.jsxs)(CheckboxItem, { checked: entry.checked, onCheckedChange: entry.onCheckedChange, disabled: entry.disabled, className: "hds-menu__item", children: [(0, jsx_runtime_1.jsx)("span", { className: "hds-menu__check", "aria-hidden": "true", children: (0, jsx_runtime_1.jsx)(CheckboxItemIndicator, { children: "\u2713" }) }), entry.label] }, entry.id);
        return (0, jsx_runtime_1.jsxs)(SubmenuRoot, { children: [(0, jsx_runtime_1.jsxs)(SubmenuTrigger, { disabled: entry.disabled, className: "hds-menu__item hds-menu__item--submenu", children: [entry.label, (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u203A" })] }), (0, jsx_runtime_1.jsx)(Portal, { "data-hds-focus-portal": "", children: (0, jsx_runtime_1.jsx)(Positioner, { sideOffset: 4, "data-hds-size": size, className: "hds-menu__positioner", children: (0, jsx_runtime_1.jsx)(Popup, { className: "hds-menu__popup", children: renderMenuEntries(entry.items, parts, size) }) }) })] }, entry.id);
    });
}
function DropdownMenu({ size, trigger, items, open, defaultOpen, onOpenChange }) {
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)(menu_1.Menu.Root, { open: open, defaultOpen: defaultOpen, onOpenChange: onOpenChange, children: [(0, jsx_runtime_1.jsx)(menu_1.Menu.Trigger, { render: trigger, "data-hds-focus-trigger": "" }), (0, jsx_runtime_1.jsx)(menu_1.Menu.Portal, { "data-hds-focus-portal": "", children: (0, jsx_runtime_1.jsx)(menu_1.Menu.Positioner, { sideOffset: 6, align: "start", "data-hds-size": resolved, className: "hds-menu__positioner", children: (0, jsx_runtime_1.jsx)(menu_1.Menu.Popup, { className: "hds-menu__popup", children: renderMenuEntries(items, menu_1.Menu, resolved) }) }) })] }) });
}
function ContextMenu({ size, trigger, items, open, defaultOpen, onOpenChange }) {
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)(context_menu_1.ContextMenu.Root, { open: open, defaultOpen: defaultOpen, onOpenChange: onOpenChange, children: [(0, jsx_runtime_1.jsx)(context_menu_1.ContextMenu.Trigger, { render: trigger, "data-hds-focus-trigger": "" }), (0, jsx_runtime_1.jsx)(context_menu_1.ContextMenu.Portal, { "data-hds-focus-portal": "", children: (0, jsx_runtime_1.jsx)(context_menu_1.ContextMenu.Positioner, { "data-hds-size": resolved, className: "hds-menu__positioner", children: (0, jsx_runtime_1.jsx)(context_menu_1.ContextMenu.Popup, { className: "hds-menu__popup", children: renderMenuEntries(items, context_menu_1.ContextMenu, resolved) }) }) })] }) });
}
function dialogContent({ title, description, children, footer, closeLabel = '닫기' }) {
    return (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "hds-dialog__header", children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)(dialog_1.Dialog.Title, { className: "hds-dialog__title", children: title }), description && (0, jsx_runtime_1.jsx)(dialog_1.Dialog.Description, { className: "hds-dialog__description", children: description })] }), (0, jsx_runtime_1.jsx)(dialog_1.Dialog.Close, { type: "button", className: "hds-dialog__close", "aria-label": closeLabel, children: (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u00D7" }) })] }), children && (0, jsx_runtime_1.jsx)("div", { className: "hds-dialog__body", children: children }), footer && (0, jsx_runtime_1.jsx)("div", { className: "hds-dialog__footer", children: footer })] });
}
function Dialog({ size, trigger, title, description, children, footer, closeLabel = '닫기', open, defaultOpen, onOpenChange }) {
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)(dialog_1.Dialog.Root, { open: open, defaultOpen: defaultOpen, onOpenChange: onOpenChange, children: [(0, jsx_runtime_1.jsx)(dialog_1.Dialog.Trigger, { render: trigger }), (0, jsx_runtime_1.jsxs)(dialog_1.Dialog.Portal, { "data-hds-size": resolved, className: "hds-dialog__portal", children: [(0, jsx_runtime_1.jsx)(dialog_1.Dialog.Backdrop, { className: "hds-dialog__backdrop" }), (0, jsx_runtime_1.jsx)(dialog_1.Dialog.Popup, { className: "hds-dialog__popup", children: dialogContent({ title, description, children, footer, closeLabel }) })] })] }) });
}
function nativeDialogTabStops(dialog) {
    const candidates = Array.from(dialog.querySelectorAll('a[href], button, input, select, textarea, summary, [contenteditable], [tabindex]'))
        .filter(element => (element.tabIndex >= 0 || (element.hasAttribute('contenteditable') && element.isContentEditable && !element.parentElement?.isContentEditable))
        && !element.matches(':disabled') && !element.closest('[inert], [hidden], [aria-hidden="true"]') && element.getClientRects().length > 0 && getComputedStyle(element).visibility === 'visible');
    const stops = candidates.filter(element => {
        if (!(element instanceof HTMLInputElement) || element.type !== 'radio' || !element.name)
            return true;
        const group = candidates.filter(candidate => candidate instanceof HTMLInputElement && candidate.type === 'radio' && candidate.name === element.name && candidate.form === element.form);
        return element === (group.find(candidate => candidate.checked) ?? group[0]);
    });
    return stops.map((element, index) => ({ element, index })).sort((a, b) => {
        const first = a.element.tabIndex > 0 ? a.element.tabIndex : Infinity;
        const second = b.element.tabIndex > 0 ? b.element.tabIndex : Infinity;
        return first - second || a.index - b.index;
    }).map(item => item.element);
}
/** Native modal alternative for journeys that do not need Base UI's popup composition. */
function NativeDialog({ size, trigger, title, description, children, footer, closeLabel = '닫기', open, defaultOpen = false, onOpenChange }) {
    const [localOpen, setLocalOpen] = (0, react_1.useState)(defaultOpen);
    const currentOpen = open ?? localOpen;
    const dialogRef = (0, react_1.useRef)(null);
    const controlledOpenRef = (0, react_1.useRef)(open);
    (0, react_1.useLayoutEffect)(() => { controlledOpenRef.current = open; }, [open]);
    const pendingReturnValueRef = (0, react_1.useRef)(null);
    const previousFocusRef = (0, react_1.useRef)(null);
    const titleId = (0, react_1.useId)();
    const descriptionId = (0, react_1.useId)();
    const dialogId = (0, react_1.useId)();
    const resolvedSize = (0, sizing_js_1.useHdsSize)(size);
    const changeOpen = (next, pendingReturnValue) => {
        pendingReturnValueRef.current = pendingReturnValue ?? null;
        if (open === undefined)
            setLocalOpen(next);
        onOpenChange?.(next);
    };
    (0, react_1.useLayoutEffect)(() => {
        const dialog = dialogRef.current;
        if (!dialog)
            return;
        if (currentOpen && !dialog.open) {
            if (!previousFocusRef.current?.isConnected)
                previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
            dialog.showModal();
        }
        else if (!currentOpen && dialog.open) {
            const returnValue = pendingReturnValueRef.current;
            pendingReturnValueRef.current = null;
            if (returnValue === null)
                dialog.close();
            else
                dialog.close(returnValue);
        }
    }, [currentOpen]);
    const originalTrigger = trigger.props;
    const nativeTrigger = (0, react_1.cloneElement)(trigger, {
        onClick: event => {
            originalTrigger.onClick?.(event);
            if (!event.defaultPrevented) {
                previousFocusRef.current = event.currentTarget;
                changeOpen(true);
            }
        },
        'aria-haspopup': 'dialog',
        'aria-expanded': currentOpen,
        'aria-controls': currentOpen ? dialogId : undefined,
    });
    return (0, jsx_runtime_1.jsxs)(sizing_js_1.SizeContext.Provider, { value: resolvedSize, children: [nativeTrigger, (0, jsx_runtime_1.jsxs)("dialog", { ref: dialogRef, id: dialogId, tabIndex: -1, "data-hds-size": resolvedSize, className: "hds-dialog__popup hds-nativeDialog", "aria-labelledby": titleId, "aria-describedby": description ? descriptionId : undefined, onKeyDown: event => {
                    if (event.key !== 'Tab' || event.defaultPrevented || (event.target instanceof Element && event.target.closest('dialog') !== event.currentTarget))
                        return;
                    const dialog = event.currentTarget;
                    const elements = nativeDialogTabStops(dialog);
                    const current = elements.indexOf(document.activeElement);
                    const reverse = event.shiftKey;
                    if (current < 0 || (reverse ? current === 0 : current === elements.length - 1)) {
                        event.preventDefault();
                        (elements[reverse ? elements.length - 1 : 0] ?? dialog).focus();
                        return;
                    }
                    // With Full Keyboard Access off, WebKit can skip buttons even within
                    // a modal. Focus that next tab stop before the browser moves to body.
                    // Native radio and editing navigation keep their default behavior.
                    const next = elements[current + (reverse ? -1 : 1)];
                    if (next instanceof HTMLButtonElement) {
                        event.preventDefault();
                        next.focus();
                        return;
                    }
                    const from = document.activeElement;
                    requestAnimationFrame(() => {
                        // Safari can move from an inner native select to body when full
                        // keyboard navigation is off. Leave successful middle moves native.
                        if (!dialog.open || dialog.contains(document.activeElement))
                            return;
                        const remaining = nativeDialogTabStops(dialog);
                        const index = remaining.indexOf(from);
                        (remaining[reverse ? Math.max(0, index - 1) : Math.min(remaining.length - 1, index + 1)] ?? dialog).focus();
                    });
                }, onSubmit: event => {
                    if (open === undefined || event.defaultPrevented || !(event.target instanceof HTMLFormElement) || event.target.closest('dialog') !== event.currentTarget)
                        return;
                    const submitter = event.nativeEvent.submitter;
                    const method = submitter?.getAttribute('formmethod')?.toLowerCase() ?? event.target.method;
                    if (method !== 'dialog')
                        return;
                    // Only the browser has the selected image coordinates for its native return value.
                    if (submitter instanceof HTMLInputElement && submitter.type === 'image')
                        return;
                    event.preventDefault();
                    const returnValue = submitter instanceof HTMLButtonElement || submitter instanceof HTMLInputElement ? submitter.value : '';
                    // The owner may accept this request asynchronously. Keep the submitter
                    // value until a later open/close request replaces it or the dialog closes.
                    changeOpen(false, returnValue);
                }, onCancel: event => { if (event.target !== event.currentTarget)
                    return; event.preventDefault(); changeOpen(false); }, onClose: event => {
                    // React can deliver a child's close event here, or a queued native
                    // close event after this dialog has already been opened again.
                    if (event.target !== event.currentTarget || event.currentTarget.open)
                        return;
                    if (currentOpen)
                        changeOpen(false);
                    const previous = previousFocusRef.current;
                    requestAnimationFrame(() => {
                        const dialog = dialogRef.current;
                        // A native close can happen directly, including from dialog.close() or
                        // an image submitter. Restore the modal if its owner keeps it open.
                        if (controlledOpenRef.current === true && dialog?.isConnected && !dialog.open) {
                            dialog.showModal();
                            return;
                        }
                        if (previous?.isConnected && !dialog?.open && (document.activeElement === document.body || dialog?.contains(document.activeElement) || previous.closest('dialog') === document.activeElement))
                            previous.focus();
                    });
                }, onClick: event => {
                    const bounds = event.currentTarget.getBoundingClientRect();
                    if (event.target === event.currentTarget && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom))
                        changeOpen(false);
                }, children: [(0, jsx_runtime_1.jsxs)("header", { className: "hds-dialog__header", children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h2", { id: titleId, className: "hds-dialog__title", children: title }), description && (0, jsx_runtime_1.jsx)("p", { id: descriptionId, className: "hds-dialog__description", children: description })] }), (0, jsx_runtime_1.jsx)("button", { type: "button", className: "hds-dialog__close", "aria-label": closeLabel, onClick: () => changeOpen(false), children: (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u00D7" }) })] }), children && (0, jsx_runtime_1.jsx)("div", { className: "hds-dialog__body", children: children }), footer && (0, jsx_runtime_1.jsx)("div", { className: "hds-dialog__footer", children: footer })] })] });
}
function AlertDialog({ size, trigger, title, description, children, confirmLabel, cancelLabel, onConfirm, onError, pending = false, confirmDisabled = false, open, defaultOpen = false, onOpenChange }) {
    const [localOpen, setLocalOpen] = (0, react_1.useState)(defaultOpen);
    const [confirming, setConfirming] = (0, react_1.useState)(false);
    const confirmingRef = (0, react_1.useRef)(false);
    const busy = pending || confirming;
    const currentOpen = open ?? localOpen;
    const changeOpen = (next) => {
        if (busy && !next)
            return;
        if (open === undefined)
            setLocalOpen(next);
        onOpenChange?.(next);
    };
    const confirm = async () => {
        if (busy || confirmingRef.current || confirmDisabled)
            return;
        confirmingRef.current = true;
        setConfirming(true);
        try {
            await onConfirm();
            if (open === undefined)
                setLocalOpen(false);
            onOpenChange?.(false);
        }
        catch (error) {
            onError?.(error);
        }
        finally {
            confirmingRef.current = false;
            setConfirming(false);
        }
    };
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)(alert_dialog_1.AlertDialog.Root, { open: currentOpen, onOpenChange: changeOpen, children: [(0, jsx_runtime_1.jsx)(alert_dialog_1.AlertDialog.Trigger, { render: trigger }), (0, jsx_runtime_1.jsxs)(alert_dialog_1.AlertDialog.Portal, { "data-hds-size": resolved, className: "hds-dialog__portal", children: [(0, jsx_runtime_1.jsx)(alert_dialog_1.AlertDialog.Backdrop, { className: "hds-dialog__backdrop" }), (0, jsx_runtime_1.jsxs)(alert_dialog_1.AlertDialog.Popup, { className: "hds-dialog__popup hds-alertDialog__popup", "aria-busy": busy || undefined, children: [(0, jsx_runtime_1.jsx)(alert_dialog_1.AlertDialog.Title, { className: "hds-dialog__title", children: title }), description && (0, jsx_runtime_1.jsx)(alert_dialog_1.AlertDialog.Description, { className: "hds-dialog__description", children: description }), children && (0, jsx_runtime_1.jsx)("div", { className: "hds-dialog__body", children: children }), (0, jsx_runtime_1.jsxs)("div", { className: "hds-dialog__footer", children: [(0, jsx_runtime_1.jsx)(alert_dialog_1.AlertDialog.Close, { type: "button", disabled: busy, className: "hds-overlayButton", children: cancelLabel }), (0, jsx_runtime_1.jsx)("button", { type: "button", disabled: busy || confirmDisabled, onClick: confirm, className: "hds-overlayButton hds-overlayButton--danger", children: confirmLabel })] })] })] })] }) });
}
function Sheet({ trigger, title, description, children, footer, closeLabel = '닫기', side = 'right', size, open, defaultOpen, onOpenChange }) {
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)(dialog_1.Dialog.Root, { open: open, defaultOpen: defaultOpen, onOpenChange: onOpenChange, children: [(0, jsx_runtime_1.jsx)(dialog_1.Dialog.Trigger, { render: trigger }), (0, jsx_runtime_1.jsxs)(dialog_1.Dialog.Portal, { "data-hds-size": resolved, className: "hds-dialog__portal", children: [(0, jsx_runtime_1.jsx)(dialog_1.Dialog.Backdrop, { className: "hds-dialog__backdrop" }), (0, jsx_runtime_1.jsx)(dialog_1.Dialog.Popup, { className: `hds-dialog__popup hds-sheet__popup hds-sheet__popup--${side} hds-sheet__popup--${resolved}`, children: dialogContent({ title, description, children, footer, closeLabel }) })] })] }) });
}
function Popover({ size, trigger, title, description, children, closeLabel = '닫기', open, defaultOpen, onOpenChange }) {
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)(popover_1.Popover.Root, { open: open, defaultOpen: defaultOpen, onOpenChange: onOpenChange, children: [(0, jsx_runtime_1.jsx)(popover_1.Popover.Trigger, { render: trigger, "data-hds-focus-trigger": "" }), (0, jsx_runtime_1.jsx)(popover_1.Popover.Portal, { "data-hds-focus-portal": "", children: (0, jsx_runtime_1.jsx)(popover_1.Popover.Positioner, { sideOffset: 8, align: "start", "data-hds-size": resolved, className: "hds-popover__positioner", children: (0, jsx_runtime_1.jsxs)(popover_1.Popover.Popup, { className: "hds-popover__popup", children: [(0, jsx_runtime_1.jsxs)("div", { className: "hds-popover__header", children: [(0, jsx_runtime_1.jsx)(popover_1.Popover.Title, { className: "hds-dialog__title", children: title }), (0, jsx_runtime_1.jsx)(popover_1.Popover.Close, { type: "button", className: "hds-dialog__close", "aria-label": closeLabel, children: (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u00D7" }) })] }), description && (0, jsx_runtime_1.jsx)(popover_1.Popover.Description, { className: "hds-dialog__description", children: description }), children && (0, jsx_runtime_1.jsx)("div", { className: "hds-popover__body", children: children })] }) }) })] }) });
}
function Tooltip({ size, trigger, content, delay }) {
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)(tooltip_1.Tooltip.Provider, { children: (0, jsx_runtime_1.jsxs)(tooltip_1.Tooltip.Root, { children: [(0, jsx_runtime_1.jsx)(tooltip_1.Tooltip.Trigger, { render: trigger, delay: delay }), (0, jsx_runtime_1.jsx)(tooltip_1.Tooltip.Portal, { children: (0, jsx_runtime_1.jsx)(tooltip_1.Tooltip.Positioner, { sideOffset: 6, "data-hds-size": resolved, className: "hds-tooltip__positioner", children: (0, jsx_runtime_1.jsx)(tooltip_1.Tooltip.Popup, { className: "hds-tooltip__popup", children: content }) }) })] }) }) });
}
function ToastList({ closeLabel }) {
    const { toasts } = toast_1.Toast.useToastManager();
    return toasts.map(toast => (0, jsx_runtime_1.jsx)(toast_1.Toast.Root, { toast: toast, className: "hds-toast", swipeDirection: "right", children: (0, jsx_runtime_1.jsxs)(toast_1.Toast.Content, { className: "hds-toast__content", children: [(0, jsx_runtime_1.jsxs)("div", { className: "hds-toast__text", children: [(0, jsx_runtime_1.jsx)(toast_1.Toast.Title, { className: "hds-toast__title" }), (0, jsx_runtime_1.jsx)(toast_1.Toast.Description, { className: "hds-toast__description" })] }), (0, jsx_runtime_1.jsx)(toast_1.Toast.Close, { type: "button", className: "hds-toast__close", "aria-label": closeLabel, "aria-hidden": false, children: (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u00D7" }) })] }) }, toast.id));
}
function ToastProvider({ size, children, viewportLabel = '알림', closeLabel = '알림 닫기', timeout = 5000, limit = 3 }) {
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)(toast_1.Toast.Provider, { timeout: timeout, limit: limit, children: [children, (0, jsx_runtime_1.jsx)(toast_1.Toast.Portal, { children: (0, jsx_runtime_1.jsx)(toast_1.Toast.Viewport, { "data-hds-size": resolved, className: "hds-toast__viewport", "aria-label": viewportLabel, children: (0, jsx_runtime_1.jsx)(ToastList, { closeLabel: closeLabel }) }) })] }) });
}
function useToast() {
    const manager = toast_1.Toast.useToastManager();
    return {
        add: message => manager.add({ title: message.title, description: message.description, type: message.tone, timeout: message.timeout }),
        close: id => manager.close(id),
    };
}
