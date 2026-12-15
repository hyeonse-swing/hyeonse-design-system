'use client';
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PreferencesProvider = PreferencesProvider;
exports.usePreferences = usePreferences;
exports.ThemeToggle = ThemeToggle;
exports.PreferencesPanel = PreferencesPanel;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const preferences_js_1 = require("./preferences.js");
const defaultEventName = 'hyeonse:preferences';
const Context = (0, react_1.createContext)(null);
const preferenceGroups = new WeakMap();
function samePreferences(left, right) {
    return left.theme === right.theme && left.accent === right.accent &&
        left.density === right.density && left.corners === right.corners && left.motion === right.motion;
}
function updateGroup(group, next) {
    group.current = next;
    for (const listener of group.listeners.keys())
        listener(next);
}
function applyPreferences(preferences, eventNames) {
    const root = document.documentElement;
    const dark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    root.dataset.theme = (0, preferences_js_1.resolvedTheme)(preferences.theme, dark);
    root.dataset.themePreference = preferences.theme;
    root.dataset.accent = preferences.accent;
    root.dataset.density = preferences.density;
    root.dataset.corners = preferences.corners;
    root.dataset.motion = (0, preferences_js_1.effectiveMotion)(preferences.motion, reduced);
    for (const eventName of new Set(eventNames)) {
        window.dispatchEvent(new CustomEvent(eventName, { detail: { ...preferences } }));
    }
}
function tryReadPreferences(storageKey, defaults) {
    try {
        return (0, preferences_js_1.parsePreferences)(window.localStorage.getItem(storageKey), defaults);
    }
    catch {
        return undefined;
    }
}
function PreferencesProvider({ children, storageKey = preferences_js_1.preferencesKey, eventName = defaultEventName, defaults }) {
    const resolvedDefaults = (0, react_1.useMemo)(() => (0, preferences_js_1.validatePreferences)(null, defaults), [
        defaults?.theme, defaults?.accent, defaults?.density, defaults?.corners, defaults?.motion,
    ]);
    const [preferences, setPreferences] = (0, react_1.useState)(resolvedDefaults);
    const preferencesRef = (0, react_1.useRef)(resolvedDefaults);
    const lastStorageKeyRef = (0, react_1.useRef)(null);
    (0, react_1.useLayoutEffect)(() => {
        const ownerDocument = document;
        const sameKey = lastStorageKeyRef.current === storageKey;
        lastStorageKeyRef.current = storageKey;
        let groups = preferenceGroups.get(ownerDocument);
        if (!groups) {
            groups = new Map();
            preferenceGroups.set(ownerDocument, groups);
        }
        let group = groups.get(storageKey);
        const initial = group?.current ?? tryReadPreferences(storageKey, resolvedDefaults) ??
            (sameKey ? preferencesRef.current : { ...resolvedDefaults });
        if (!group) {
            group = { current: initial, listeners: new Map() };
            groups.set(storageKey, group);
        }
        const currentGroup = group;
        const receive = (next) => {
            preferencesRef.current = next;
            setPreferences(next);
        };
        currentGroup.listeners.set(receive, eventName);
        receive(initial);
        applyPreferences(initial, [eventName]);
        const themeQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
        const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
        const onSystemChange = () => applyPreferences(preferencesRef.current, [eventName]);
        const onStorage = (event) => {
            // Synthetic events with no area may identify a key, but cannot identify a clear.
            if (event.storageArea === null && event.key === null)
                return;
            try {
                if (event.storageArea !== null && event.storageArea !== window.localStorage)
                    return;
            }
            catch {
                return;
            }
            if (event.key !== storageKey && event.key !== null)
                return;
            const next = tryReadPreferences(storageKey, resolvedDefaults);
            if (!next || samePreferences(next, currentGroup.current))
                return;
            updateGroup(currentGroup, next);
            applyPreferences(next, currentGroup.listeners.values());
        };
        themeQuery?.addEventListener('change', onSystemChange);
        motionQuery?.addEventListener('change', onSystemChange);
        window.addEventListener('storage', onStorage);
        return () => {
            themeQuery?.removeEventListener('change', onSystemChange);
            motionQuery?.removeEventListener('change', onSystemChange);
            window.removeEventListener('storage', onStorage);
            currentGroup.listeners.delete(receive);
            if (currentGroup.listeners.size === 0) {
                groups.delete(storageKey);
                if (groups.size === 0)
                    preferenceGroups.delete(ownerDocument);
            }
        };
    }, [storageKey, eventName, resolvedDefaults]);
    const save = (0, react_1.useCallback)((next) => {
        const safe = (0, preferences_js_1.validatePreferences)(next, resolvedDefaults);
        const group = preferenceGroups.get(document)?.get(storageKey);
        if (group)
            updateGroup(group, safe);
        else {
            preferencesRef.current = safe;
            setPreferences(safe);
        }
        try {
            window.localStorage.setItem(storageKey, (0, preferences_js_1.serializePreferences)(safe));
        }
        catch { /* Settings still work for this tab when storage is unavailable. */ }
        applyPreferences(safe, group ? group.listeners.values() : [eventName]);
    }, [storageKey, eventName, resolvedDefaults]);
    const setPreference = (0, react_1.useCallback)((key, value) => {
        save({ ...preferencesRef.current, [key]: value });
    }, [save]);
    const resetPreferences = (0, react_1.useCallback)(() => save({ ...resolvedDefaults }), [save, resolvedDefaults]);
    return (0, jsx_runtime_1.jsx)(Context.Provider, { value: { preferences, setPreference, resetPreferences }, children: children });
}
function usePreferences() {
    const context = (0, react_1.useContext)(Context);
    if (!context)
        throw new Error('PreferencesProvider가 필요합니다.');
    return context;
}
const themeOptions = {
    ko: [{ value: 'system', label: '기기 설정' }, { value: 'light', label: '밝게' }, { value: 'dark', label: '어둡게' }],
    en: [{ value: 'system', label: 'System' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }],
};
function ThemeToggle({ locale = 'ko' }) {
    const { preferences, setPreference } = usePreferences();
    const options = themeOptions[locale];
    const current = options.find(option => option.value === preferences.theme);
    const next = options[(options.findIndex(option => option.value === preferences.theme) + 1) % options.length];
    return (0, jsx_runtime_1.jsxs)("button", { type: "button", className: 'hds-themeToggle', onClick: () => setPreference('theme', next.value), "aria-label": locale === 'ko' ? `현재 테마 ${current.label}. ${next.label} 모드로 변경` : `Current theme: ${current.label}. Switch to ${next.label} mode`, title: locale === 'ko' ? `현재 ${current.label} · 다음 ${next.label}` : `Current: ${current.label} · Next: ${next.label}`, children: [(0, jsx_runtime_1.jsxs)("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round", strokeLinejoin: "round", children: [preferences.theme === 'system' && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "3", y: "4", width: "18", height: "13", rx: "1" }), (0, jsx_runtime_1.jsx)("path", { d: "M8 21h8M12 17v4" })] }), preferences.theme === 'light' && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("circle", { cx: "12", cy: "12", r: "4" }), (0, jsx_runtime_1.jsx)("path", { d: "M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" })] }), preferences.theme === 'dark' && (0, jsx_runtime_1.jsx)("path", { d: "M20.3 15.7A8.5 8.5 0 0 1 8.3 3.7a8.5 8.5 0 1 0 12 12Z" })] }), (0, jsx_runtime_1.jsx)("span", { "aria-hidden": "true", children: current.label })] });
}
function RadioGroup({ field, legend, choices, name, description, }) {
    const { preferences, setPreference } = usePreferences();
    return (0, jsx_runtime_1.jsxs)("fieldset", { className: 'hds-group', "aria-describedby": description ? `${name}-${field}-description` : undefined, children: [(0, jsx_runtime_1.jsx)("legend", { children: legend }), (0, jsx_runtime_1.jsx)("div", { className: 'hds-options', children: choices.map(choice => (0, jsx_runtime_1.jsxs)("label", { className: 'hds-radioOption', children: [(0, jsx_runtime_1.jsx)("input", { type: "radio", name: `${name}-${field}`, value: choice.value, checked: preferences[field] === choice.value, onChange: () => setPreference(field, choice.value) }), (0, jsx_runtime_1.jsx)("span", { children: choice.label })] }, choice.value)) }), description && (0, jsx_runtime_1.jsx)("p", { id: `${name}-${field}-description`, children: description })] });
}
function PreferencesPanel({ locale = 'ko' }) {
    const { preferences, setPreference, resetPreferences } = usePreferences();
    const panelId = (0, react_1.useId)();
    const en = locale === 'en';
    const accentOptions = en
        ? [{ value: 'cobalt', label: 'Cobalt' }, { value: 'forest', label: 'Forest' }, { value: 'coral', label: 'Coral' }]
        : [{ value: 'cobalt', label: '코발트' }, { value: 'forest', label: '포레스트' }, { value: 'coral', label: '코랄' }];
    return (0, jsx_runtime_1.jsxs)("section", { className: 'hds-panel', "aria-labelledby": `${panelId}-title`, children: [(0, jsx_runtime_1.jsxs)("div", { className: 'hds-heading', children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("span", { className: 'hds-kicker', children: "DISPLAY / CONTROL" }), (0, jsx_runtime_1.jsx)("h2", { id: `${panelId}-title`, children: en ? 'Display settings' : '화면 설정' })] }), (0, jsx_runtime_1.jsx)("p", { children: en ? 'Adjust the display for comfortable reading.' : '읽기 편한 화면으로 바꿔 보세요.' })] }), (0, jsx_runtime_1.jsxs)("div", { className: 'hds-groups', children: [(0, jsx_runtime_1.jsx)(RadioGroup, { field: "theme", legend: en ? 'Theme' : '테마', choices: themeOptions[locale], name: panelId }), (0, jsx_runtime_1.jsxs)("fieldset", { className: 'hds-group', children: [(0, jsx_runtime_1.jsx)("legend", { children: en ? 'Accent color' : '강조 색상' }), (0, jsx_runtime_1.jsx)("div", { className: 'hds-accents', children: accentOptions.map(({ value, label }) => (0, jsx_runtime_1.jsxs)("button", { type: "button", className: `${'hds-accentButton'} ${`hds-${value}`}`, "aria-pressed": preferences.accent === value, "aria-label": en ? `${label} accent color${preferences.accent === value ? ', selected' : ''}` : `${label} 강조 색상${preferences.accent === value ? ', 선택됨' : ''}`, onClick: () => setPreference('accent', value), children: [(0, jsx_runtime_1.jsx)("span", { className: 'hds-swatch', "aria-hidden": "true", children: preferences.accent === value ? '✓' : '' }), (0, jsx_runtime_1.jsx)("span", { children: label })] }, value)) })] }), (0, jsx_runtime_1.jsx)(RadioGroup, { field: "density", legend: en ? 'Spacing' : '간격', choices: en ? [{ value: 'comfortable', label: 'Default' }, { value: 'compact', label: 'Compact' }] : [{ value: 'comfortable', label: '기본' }, { value: 'compact', label: '촘촘하게' }], name: panelId }), (0, jsx_runtime_1.jsx)(RadioGroup, { field: "corners", legend: en ? 'Corners' : '모서리', choices: en ? [{ value: 'crisp', label: 'Sharp' }, { value: 'soft', label: 'Rounded' }] : [{ value: 'crisp', label: '각지게' }, { value: 'soft', label: '부드럽게' }], name: panelId }), (0, jsx_runtime_1.jsx)(RadioGroup, { field: "motion", legend: en ? 'Motion' : '움직임', choices: en ? [{ value: 'full', label: 'Default' }, { value: 'reduced', label: 'Reduced' }] : [{ value: 'full', label: '기본' }, { value: 'reduced', label: '줄이기' }], name: panelId, description: en ? 'Your device’s reduced motion setting takes priority.' : '기기의 움직임 줄이기 설정이 선택한 값보다 우선 적용됩니다.' })] }), (0, jsx_runtime_1.jsxs)("div", { className: 'hds-footer', children: [(0, jsx_runtime_1.jsxs)("p", { role: "status", "aria-live": "polite", children: [en ? 'Current settings: ' : '현재 설정: ', themeOptions[locale].find(option => option.value === preferences.theme)?.label, ", ", accentOptions.find(option => option.value === preferences.accent)?.label, ", ", en ? (preferences.density === 'compact' ? 'compact spacing' : 'default spacing') : (preferences.density === 'compact' ? '촘촘한 간격' : '기본 간격'), ", ", en ? (preferences.corners === 'soft' ? 'rounded corners' : 'sharp corners') : (preferences.corners === 'soft' ? '부드러운 모서리' : '각진 모서리'), ", ", en ? (preferences.motion === 'reduced' ? 'reduced motion' : 'default motion') : (preferences.motion === 'reduced' ? '움직임 줄이기' : '기본 움직임')] }), (0, jsx_runtime_1.jsx)("button", { type: "button", onClick: resetPreferences, children: en ? 'Reset to defaults' : '기본값으로 되돌리기' })] })] });
}
