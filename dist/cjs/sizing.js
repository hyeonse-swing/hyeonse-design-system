'use client';
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SizeContext = void 0;
exports.useHdsSize = useHdsSize;
const react_1 = require("react");
exports.SizeContext = (0, react_1.createContext)('md');
function useHdsSize(size) {
    const inherited = (0, react_1.useContext)(exports.SizeContext);
    return size ?? inherited;
}
