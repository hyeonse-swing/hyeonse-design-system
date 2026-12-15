'use client';
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tabs = Tabs;
exports.TabsList = TabsList;
exports.TabsTab = TabsTab;
exports.TabsPanel = TabsPanel;
exports.Accordion = Accordion;
exports.AccordionItem = AccordionItem;
exports.AccordionHeader = AccordionHeader;
exports.AccordionTrigger = AccordionTrigger;
exports.AccordionPanel = AccordionPanel;
exports.Collapsible = Collapsible;
exports.CollapsibleTrigger = CollapsibleTrigger;
exports.CollapsiblePanel = CollapsiblePanel;
exports.Breadcrumb = Breadcrumb;
exports.Pagination = Pagination;
exports.Stepper = Stepper;
exports.SegmentedControl = SegmentedControl;
exports.Toggle = Toggle;
exports.Card = Card;
exports.Table = Table;
exports.TableHeader = TableHeader;
exports.TableBody = TableBody;
exports.TableRow = TableRow;
exports.TableHead = TableHead;
exports.TableCell = TableCell;
exports.TableCaption = TableCaption;
exports.DataTable = DataTable;
exports.Alert = Alert;
exports.Avatar = Avatar;
exports.Separator = Separator;
exports.Skeleton = Skeleton;
exports.Spinner = Spinner;
exports.Progress = Progress;
exports.EmptyState = EmptyState;
exports.AspectRatio = AspectRatio;
exports.ScrollArea = ScrollArea;
exports.Label = Label;
exports.VisuallyHidden = VisuallyHidden;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const sizing_js_1 = require("./sizing.js");
const react_2 = require("@base-ui/react");
const cn = (base, extra) => `${base}${extra ? ` ${extra}` : ''}`;
function Sized({ size, children }) {
    const resolved = (0, sizing_js_1.useHdsSize)(size);
    return (0, jsx_runtime_1.jsx)(sizing_js_1.SizeContext.Provider, { value: resolved, children: children(resolved) });
}
function Tabs({ size, className, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)(react_2.Tabs.Root, { ...props, "data-hds-size": resolved, className: cn('hds-tabs', className) }) }); }
function TabsList({ className, ...props }) { return (0, jsx_runtime_1.jsx)(react_2.Tabs.List, { ...props, className: cn('hds-tabs__list', className) }); }
function TabsTab({ className, ...props }) { return (0, jsx_runtime_1.jsx)(react_2.Tabs.Tab, { ...props, className: cn('hds-tabs__tab', className) }); }
function TabsPanel({ className, ...props }) { return (0, jsx_runtime_1.jsx)(react_2.Tabs.Panel, { ...props, className: cn('hds-tabs__panel', className) }); }
function Accordion({ size, className, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)(react_2.Accordion.Root, { ...props, "data-hds-size": resolved, className: cn('hds-accordion', className) }) }); }
function AccordionItem({ className, ...props }) { return (0, jsx_runtime_1.jsx)(react_2.Accordion.Item, { ...props, className: cn('hds-accordion__item', className) }); }
function AccordionHeader({ className, ...props }) { return (0, jsx_runtime_1.jsx)(react_2.Accordion.Header, { ...props, className: cn('hds-accordion__header', className) }); }
function AccordionTrigger({ className, ...props }) { return (0, jsx_runtime_1.jsx)(react_2.Accordion.Trigger, { ...props, className: cn('hds-accordion__trigger', className) }); }
function AccordionPanel({ className, ...props }) { return (0, jsx_runtime_1.jsx)(react_2.Accordion.Panel, { ...props, className: cn('hds-accordion__panel', className) }); }
function Collapsible({ size, className, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)(react_2.Collapsible.Root, { ...props, "data-hds-size": resolved, className: cn('hds-collapsible', className) }) }); }
function CollapsibleTrigger({ className, ...props }) { return (0, jsx_runtime_1.jsx)(react_2.Collapsible.Trigger, { ...props, className: cn('hds-collapsible__trigger', className) }); }
function CollapsiblePanel({ className, ...props }) { return (0, jsx_runtime_1.jsx)(react_2.Collapsible.Panel, { ...props, className: cn('hds-collapsible__panel', className) }); }
function Breadcrumb({ size, items, separator = '/', className, 'aria-label': ariaLabel = '경로', ref, ...props }) {
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("nav", { ...props, ref: ref, "aria-label": ariaLabel, "data-hds-size": resolved, className: cn('hds-breadcrumb', className), children: (0, jsx_runtime_1.jsx)("ol", { children: items.map((item, index) => (0, jsx_runtime_1.jsxs)("li", { children: [index > 0 && (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", className: "hds-breadcrumb__separator", children: separator }), index === items.length - 1 ? (0, jsx_runtime_1.jsx)("span", { "aria-current": "page", children: item.label }) : item.href ? (0, jsx_runtime_1.jsx)("a", { href: item.href, children: item.label }) : (0, jsx_runtime_1.jsx)("span", { children: item.label })] }, index)) }) }) });
}
function Pagination({ size, page, pageCount, onPageChange, locale = 'ko', siblingCount = 1, className, 'aria-label': ariaLabel, ref, ...props }) {
    if (!Number.isSafeInteger(pageCount) || pageCount < 1 || !Number.isSafeInteger(page) || page < 1 || page > pageCount || !Number.isSafeInteger(siblingCount) || siblingCount < 0)
        throw new RangeError('Pagination requires a valid page, pageCount, and siblingCount.');
    const words = locale === 'ko' ? { nav: '페이지 이동', prev: '이전 페이지', next: '다음 페이지', page: '페이지' } : { nav: 'Pagination', prev: 'Previous page', next: 'Next page', page: 'Page' };
    const visible = new Set([1, pageCount]);
    for (let n = Math.max(1, page - siblingCount); n <= Math.min(pageCount, page + siblingCount); n++)
        visible.add(n);
    const numbers = [...visible].sort((a, b) => a - b);
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)("nav", { ...props, ref: ref, "aria-label": ariaLabel ?? words.nav, "data-hds-size": resolved, className: cn('hds-pagination', className), children: [(0, jsx_runtime_1.jsx)("button", { type: "button", disabled: page === 1, onClick: () => onPageChange(page - 1), "aria-label": words.prev, children: (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u2039" }) }), numbers.flatMap((n, i) => [i && n - numbers[i - 1] > 1 ? (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u2026" }, `gap-${n}`) : null, (0, jsx_runtime_1.jsx)("button", { type: "button", "aria-label": `${words.page} ${n}`, "aria-current": n === page ? 'page' : undefined, onClick: () => onPageChange(n), children: n }, n)]), (0, jsx_runtime_1.jsx)("button", { type: "button", disabled: page === pageCount, onClick: () => onPageChange(page + 1), "aria-label": words.next, children: (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: "\u203A" }) })] }) });
}
function Stepper({ size, steps, currentStep, className, ref, ...props }) {
    if (!Number.isSafeInteger(currentStep) || currentStep < 1 || currentStep > steps.length)
        throw new RangeError('Stepper requires a current step within steps.');
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("ol", { ...props, ref: ref, "data-hds-size": resolved, className: cn('hds-stepper', className), children: steps.map((step, i) => (0, jsx_runtime_1.jsxs)("li", { "data-status": i + 1 < currentStep ? 'complete' : i + 1 === currentStep ? 'current' : 'upcoming', "aria-current": i + 1 === currentStep ? 'step' : undefined, children: [(0, jsx_runtime_1.jsx)("span", { className: "hds-stepper__number", "aria-hidden": "true", children: i + 1 }), (0, jsx_runtime_1.jsxs)("span", { children: [step.label, step.description && (0, jsx_runtime_1.jsx)("small", { children: step.description })] })] }, i)) }) });
}
function SegmentedControl({ size, className, multiple = false, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)(react_2.ToggleGroup, { ...props, multiple: multiple, "data-hds-size": resolved, className: cn('hds-segmented', className) }) }); }
function Toggle({ size, className, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)(react_2.Toggle, { ...props, "data-hds-size": resolved, className: cn('hds-toggle', className) }) }); }
function Card({ size, title, description, footer, children, className, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)("article", { ...props, ref: ref, "data-hds-size": resolved, className: cn('hds-card', className), children: [title && (0, jsx_runtime_1.jsx)("h3", { children: title }), description && (0, jsx_runtime_1.jsx)("p", { children: description }), children, footer && (0, jsx_runtime_1.jsx)("footer", { children: footer })] }) }); }
function Table({ size, containerClassName, scrollLabel = '표 스크롤 영역', className, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("div", { "data-hds-size": resolved, className: cn('hds-tableScroll', containerClassName), tabIndex: 0, role: "region", "aria-label": scrollLabel, children: (0, jsx_runtime_1.jsx)("table", { ...props, ref: ref, className: cn('hds-table', className) }) }) }); }
function TableHeader({ className, ...props }) { return (0, jsx_runtime_1.jsx)("thead", { ...props, className: cn('hds-table__header', className) }); }
function TableBody({ className, ...props }) { return (0, jsx_runtime_1.jsx)("tbody", { ...props, className: cn('hds-table__body', className) }); }
function TableRow({ className, ...props }) { return (0, jsx_runtime_1.jsx)("tr", { ...props, className: cn('hds-table__row', className) }); }
function TableHead({ className, scope = 'col', ...props }) { return (0, jsx_runtime_1.jsx)("th", { ...props, scope: scope, className: cn('hds-table__head', className) }); }
function TableCell({ className, ...props }) { return (0, jsx_runtime_1.jsx)("td", { ...props, className: cn('hds-table__cell', className) }); }
function TableCaption({ className, ...props }) { return (0, jsx_runtime_1.jsx)("caption", { ...props, className: cn('hds-table__caption', className) }); }
function DataTable({ caption, columns, rows, getRowId, getRowLabel, sort, onSortChange, selectedRowId, onSelectedRowIdChange, page, pageCount, onPageChange, pageSize, totalRows, state = 'ready', emptyMessage, errorMessage, locale = 'ko', size, className, }) {
    const scrollRef = (0, react_1.useRef)(null);
    const restoreFocus = (0, react_1.useRef)(false);
    (0, react_1.useEffect)(() => {
        if (restoreFocus.current) {
            scrollRef.current?.focus();
            restoreFocus.current = false;
        }
    }, [page]);
    if (!caption.trim() || !columns.length || columns.some(column => !column.id || !column.header.trim()) ||
        new Set(columns.map(column => column.id)).size !== columns.length ||
        !Number.isSafeInteger(pageSize) || pageSize < 1 ||
        !Number.isSafeInteger(totalRows) || totalRows < 0 ||
        !Number.isSafeInteger(pageCount) || pageCount < 1 ||
        !Number.isSafeInteger(page) || page < 1 || page > pageCount ||
        rows.length > pageSize || new Set(rows.map(getRowId)).size !== rows.length ||
        (sort && !columns.some(column => column.id === sort.columnId && column.sortable))) {
        throw new RangeError('DataTable requires stable columns and row IDs, a valid page, and a sortable sort column.');
    }
    const words = locale === 'ko'
        ? { select: '선택', sortAscending: '오름차순 정렬', sortDescending: '내림차순 정렬',
            selectedElsewhere: '선택한 행이 현재 페이지에 없습니다.', clear: '선택 해제',
            loading: '목록을 불러오는 중입니다.', error: '목록을 불러오지 못했습니다.',
            empty: '표시할 항목이 없습니다.', range: (from, to) => `전체 ${totalRows}건 중 ${from}–${to}건 · ${page}/${pageCount}페이지` }
        : { select: 'Select', sortAscending: 'Sort ascending', sortDescending: 'Sort descending',
            selectedElsewhere: 'The selected row is outside this page.', clear: 'Clear selection',
            loading: 'Loading rows.', error: 'Could not load rows.',
            empty: 'No rows to display.', range: (from, to) => `Rows ${from}–${to} of ${totalRows} · page ${page} of ${pageCount}` };
    const visibleRows = state === 'ready' ? rows : [];
    const from = visibleRows.length ? (page - 1) * pageSize + 1 : 0;
    const to = visibleRows.length ? from + visibleRows.length - 1 : 0;
    const offPage = state === 'ready' && selectedRowId !== null && !visibleRows.some(row => getRowId(row) === selectedRowId);
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)("div", { "data-hds-size": resolved, className: cn('hds-dataTable', className), children: [(0, jsx_runtime_1.jsx)("div", { ref: scrollRef, className: "hds-tableScroll", tabIndex: 0, role: "region", "aria-label": caption, children: (0, jsx_runtime_1.jsxs)("table", { className: "hds-table hds-dataTable__table", children: [(0, jsx_runtime_1.jsx)("caption", { className: "hds-table__caption", children: caption }), (0, jsx_runtime_1.jsx)("thead", { className: "hds-table__header", children: (0, jsx_runtime_1.jsxs)("tr", { className: "hds-table__row", children: [(0, jsx_runtime_1.jsx)("th", { className: "hds-table__head hds-dataTable__selection", scope: "col", children: words.select }), columns.map(column => {
                                            const direction = sort?.columnId === column.id ? sort.direction : undefined;
                                            const next = direction === 'asc' ? 'desc' : 'asc';
                                            return (0, jsx_runtime_1.jsx)("th", { className: "hds-table__head", scope: "col", "aria-sort": direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : undefined, children: column.sortable ? (0, jsx_runtime_1.jsxs)("button", { type: "button", className: "hds-dataTable__sort", onClick: () => onSortChange({ columnId: column.id, direction: next }), "aria-label": `${column.header}: ${next === 'asc' ? words.sortAscending : words.sortDescending}`, children: [(0, jsx_runtime_1.jsx)("span", { children: column.header }), (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", className: "hds-dataTable__sortIndicator", "data-direction": direction ?? 'none' })] }) : column.header }, column.id);
                                        })] }) }), (0, jsx_runtime_1.jsxs)("tbody", { className: "hds-table__body", children: [visibleRows.map(row => {
                                        const rowId = getRowId(row);
                                        const rowLabel = getRowLabel?.(row) || rowId;
                                        return (0, jsx_runtime_1.jsxs)("tr", { className: "hds-table__row", "data-selected": selectedRowId === rowId || undefined, children: [(0, jsx_runtime_1.jsx)("td", { className: "hds-table__cell hds-dataTable__selection", children: (0, jsx_runtime_1.jsx)("label", { className: "hds-dataTable__pick", children: (0, jsx_runtime_1.jsx)("input", { type: "checkbox", checked: selectedRowId === rowId, "aria-label": `${words.select} ${rowLabel} (${rowId})`, onChange: () => onSelectedRowIdChange(selectedRowId === rowId ? null : rowId) }) }) }), columns.map(column => (0, jsx_runtime_1.jsx)("td", { className: "hds-table__cell", children: column.cell(row) }, column.id))] }, rowId);
                                    }), !visibleRows.length && (0, jsx_runtime_1.jsx)("tr", { className: "hds-table__row", children: (0, jsx_runtime_1.jsx)("td", { className: "hds-table__cell hds-dataTable__empty", colSpan: columns.length + 1, children: state === 'loading' ? words.loading : state === 'error' ? errorMessage || words.error : emptyMessage || words.empty }) })] })] }) }), (0, jsx_runtime_1.jsxs)("div", { className: "hds-dataTable__footer", children: [(0, jsx_runtime_1.jsxs)("div", { role: "status", "aria-live": "polite", className: "hds-dataTable__status", children: [words.range(from, to), offPage && (0, jsx_runtime_1.jsxs)("span", { children: [" ", words.selectedElsewhere, " ", (0, jsx_runtime_1.jsx)("button", { type: "button", onClick: () => onSelectedRowIdChange(null), children: words.clear })] })] }), (0, jsx_runtime_1.jsx)(Pagination, { page: page, pageCount: pageCount, onPageChange: next => { restoreFocus.current = true; onPageChange(next); }, locale: locale, size: resolved, "aria-label": `${caption} · ${locale === 'ko' ? '페이지 이동' : 'pagination'}` })] })] }) });
}
function Alert({ size, tone = 'info', title, children, className, role, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)("div", { ...props, ref: ref, role: role ?? (tone === 'danger' ? 'alert' : 'status'), "data-hds-size": resolved, className: cn(`hds-alert hds-alert--${tone}`, className), children: [title && (0, jsx_runtime_1.jsx)("strong", { children: title }), children] }) }); }
function AvatarContent({ src, alt, fallback }) {
    const [failed, setFailed] = (0, react_1.useState)(false);
    return src && !failed ? (0, jsx_runtime_1.jsx)("img", { src: src, alt: alt, onError: () => setFailed(true) }) : (0, jsx_runtime_1.jsx)("span", { role: "img", "aria-label": alt, children: fallback });
}
function Avatar({ src, alt, fallback, size, className, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("span", { ...props, ref: ref, "data-hds-size": resolved, className: cn(`hds-avatar hds-avatar--${resolved}`, className), children: (0, jsx_runtime_1.jsx)(AvatarContent, { src: src, alt: alt, fallback: fallback }, src) }) }); }
function Separator({ size, decorative = true, className, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("hr", { ...props, ref: ref, "aria-hidden": decorative || undefined, "data-hds-size": resolved, className: cn('hds-separator', className) }) }); }
function Skeleton({ size, width, height, style, className, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("span", { ...props, ref: ref, "aria-hidden": "true", "data-hds-size": resolved, className: cn('hds-skeleton', className), style: { ...style, width, height } }) }); }
function Spinner({ size, label = '불러오는 중', className, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("span", { ...props, ref: ref, role: "status", "aria-label": label, "data-hds-size": resolved, className: cn('hds-spinner', className) }) }); }
function Progress({ size, value, max = 100, label, className, ref, ...props }) {
    if (!Number.isFinite(max) || max <= 0 || (value !== undefined && !Number.isFinite(value)))
        throw new RangeError('Progress requires a positive finite max and finite value.');
    const actual = value === undefined ? undefined : Math.max(0, Math.min(max, value));
    return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("div", { ...props, ref: ref, role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": actual, "data-hds-size": resolved, className: cn('hds-progress', className), children: (0, jsx_runtime_1.jsx)("span", { style: { width: actual === undefined ? undefined : `${actual / max * 100}%` } }) }) });
}
function EmptyState({ size, title, description, action, className, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)("div", { ...props, ref: ref, "data-hds-size": resolved, className: cn('hds-emptyState', className), children: [(0, jsx_runtime_1.jsx)("h3", { children: title }), description && (0, jsx_runtime_1.jsx)("p", { children: description }), action] }) }); }
function AspectRatio({ size, ratio = 16 / 9, style, className, ref, ...props }) { if (!Number.isFinite(ratio) || ratio <= 0)
    throw new RangeError('AspectRatio requires a positive finite ratio.'); return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("div", { ...props, ref: ref, "data-hds-size": resolved, className: cn('hds-aspectRatio', className), style: { aspectRatio: String(ratio), ...style } }) }); }
function ScrollArea({ size, maxHeight, label, style, className, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsx)("div", { ...props, ref: ref, tabIndex: 0, role: "region", "aria-label": label, "data-hds-size": resolved, className: cn('hds-scrollArea', className), style: { maxHeight, ...style } }) }); }
function Label({ size, required, children, className, ref, ...props }) { return (0, jsx_runtime_1.jsx)(Sized, { size: size, children: resolved => (0, jsx_runtime_1.jsxs)("label", { ...props, ref: ref, "data-hds-size": resolved, className: cn('hds-label', className), children: [children, required && (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: " *" })] }) }); }
function VisuallyHidden({ className, ref, ...props }) { return (0, jsx_runtime_1.jsx)("span", { ...props, ref: ref, className: cn('hds-visuallyHidden', className) }); }
