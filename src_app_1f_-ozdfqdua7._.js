module.exports = [
"[project]/src/app/course.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Course",
    ()=>Course
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calculator.mjs [app-ssr] (ecmascript) <export default as Calculator>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-ssr] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/english.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/math.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/home.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/model.ts [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
function Course(props) {
    const { d, go, start, modal, today, begin, report, p } = props, { day, days } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stats"])(d, today), [sel, S] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(day), [diff, D] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1), [filter, F] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("Все"), map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["plan"])(sel, d), weak = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["summaries"])(d.logs).filter((t)=>t.n >= 3 && t.rate < 80), errs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mistakes"])(d.logs), open = errs.filter((e)=>e.n < 3);
    const startQ = (t, q, mode = "", min = 0)=>begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])(t, q, "", mode, min));
    function practice(t) {
        const i = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["topics"].indexOf(t), j = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["grammar"].indexOf(t);
        startQ(t, i >= 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(5, ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(i, diff)) : j >= 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(5, (k)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(j, k)) : t === "Лексика" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(5, (k)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(k + day)) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(3, (k)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["read"])(k + day)));
    }
    const row = (n, subtitle, fn, s = 1)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "panel flex linkrow",
            onClick: fn,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "tile c" + s,
                    children: s === 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__["Calculator"], {}, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 55,
                        columnNumber: 20
                    }, this) : s === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {}, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 55,
                        columnNumber: 47
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {}, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 55,
                        columnNumber: 62
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/course.tsx",
                    lineNumber: 54,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: n
                        }, void 0, false, {
                            fileName: "[project]/src/app/course.tsx",
                            lineNumber: 58,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                            children: subtitle
                        }, void 0, false, {
                            fileName: "[project]/src/app/course.tsx",
                            lineNumber: 59,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/course.tsx",
                    lineNumber: 57,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {}, void 0, false, {
                    fileName: "[project]/src/app/course.tsx",
                    lineNumber: 61,
                    columnNumber: 7
                }, this)
            ]
        }, n, true, {
            fileName: "[project]/src/app/course.tsx",
            lineNumber: 53,
            columnNumber: 5
        }, this);
    if (p === 1 || p === 11) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            p === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Мой маршрут"
                            }, void 0, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 70,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "soft",
                                onClick: ()=>modal("intro"),
                                children: "Настроить"
                            }, void 0, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 71,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 69,
                        columnNumber: 13
                    }, this),
                    !d.reports.some((r)=>r.title === "Диагностика") && row("Диагностика знаний", "30 вопросов · без таймера", ()=>begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])("Диагностика", (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["diagnostic"])(), "", "diag")), 3),
                    weak.slice(0, 2).map((t)=>row(t.t, t.advice + " · " + t.rate + "%", ()=>practice(t.t), t.s))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 68,
                columnNumber: 11
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stages"][map.stage]
                            }, void 0, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 96,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "text",
                                onClick: ()=>S(day),
                                children: "Сегодня"
                            }, void 0, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 97,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 95,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stages"].map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "soft grow " + (map.stage === i ? "selected" : ""),
                                onClick: ()=>S(i * 90 + 1),
                                children: v
                            }, v, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 103,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                disabled: sel <= 1,
                                className: "soft",
                                onClick: ()=>S(Math.max(1, sel - 30)),
                                children: "←"
                            }, void 0, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 113,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(Math.floor((sel - 1) / 30) * 30, new Date(d.start + "T12:00")).split("-").reverse().join(".")
                            }, void 0, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 120,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                disabled: sel >= 361,
                                className: "soft",
                                onClick: ()=>S(Math.min(365, sel + 30)),
                                children: "→"
                            }, void 0, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 129,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 112,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "calendar",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(30, (i)=>Math.floor((sel - 1) / 30) * 30 + i + 1).filter((i)=>i <= 365).map((i)=>{
                            const dt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(i - 1, new Date(d.start + "T12:00"));
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                title: dt,
                                onClick: ()=>S(i),
                                className: "num " + (sel === i ? "selected" : days.includes(dt) || d.done.some((k)=>k.startsWith(i + "-")) ? "right" : ""),
                                children: p === 11 ? +dt.slice(-2) : i
                            }, i, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 143,
                                columnNumber: 19
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 137,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: [
                            "День ",
                            sel,
                            " · ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(sel - 1, new Date(d.start + "T12:00"))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 162,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Цель: ",
                            map.titles[0].toLowerCase(),
                            " и ",
                            map.titles[1].toLowerCase(),
                            ".",
                            " ",
                            [
                                "Собери базу без таймера.",
                                "Закрепи правила на примерах.",
                                "После урока пройди модуль на время.",
                                "Проверь слабые места и разбери ошибки."
                            ][map.stage]
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 165,
                        columnNumber: 11
                    }, this),
                    sel > 180 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>go(6),
                        children: "К экзаменационным модулям"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 177,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 94,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Plan"], {
                ...props,
                day: sel
            }, void 0, false, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 182,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/course.tsx",
        lineNumber: 66,
        columnNumber: 7
    }, this);
    if (p === 2 || p === 3) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            p === 2 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Уровень задач"
                            }, void 0, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 191,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: diff,
                                onChange: (e)=>D(+e.target.value),
                                children: [
                                    "Базовый",
                                    "Средний",
                                    "Высокий"
                                ].map((v, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: i + 1,
                                        children: v
                                    }, i, false, {
                                        fileName: "[project]/src/app/course.tsx",
                                        lineNumber: 194,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 192,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 190,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>modal("calc"),
                        children: "Калькулятор · Формулы · Графики · Desmos"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 200,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 189,
                columnNumber: 11
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Английский от A1 до SAT"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 206,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "16 уроков • 100 упражнений • 20 текстов"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 207,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 205,
                columnNumber: 11
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid",
                children: [
                    (p === 2 ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["topics"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["grammar"]).map((n, i)=>row(n, (p === 2 ? i <= 10 || i === 13 || i === 14 || i === 15 ? "Algebra" : [
                            11,
                            12,
                            22,
                            23,
                            24,
                            25
                        ].includes(i) ? "Geometry and Trigonometry" : [
                            17,
                            18,
                            19,
                            28
                        ].includes(i) ? "Problem-Solving and Data Analysis" : "Advanced Math" : i < 8 ? "Foundation" : "Development") + " · 5 заданий", ()=>practice(n), p === 2 ? 1 : 0)),
                    p === 3 && [
                        "Порядок слов",
                        "Поиск ошибок"
                    ].map((t, k)=>row(t, "10 упражнений", ()=>startQ(t, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(10, (i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extra"])(i + 10 * k))), 0)),
                    p === 3 && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(4, (i)=>row("Reading " + (i + 1), [
                            "Основы чтения",
                            "Information and Ideas",
                            "Craft and Structure",
                            "Анализ аргументов"
                        ][i], ()=>startQ("Reading", (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(5, (j)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["read"])(i * 5 + j))), 3))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 210,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/course.tsx",
        lineNumber: 187,
        columnNumber: 7
    }, this);
    if (p === 5) {
        const mix = (n, k = day)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(n, (i)=>i % 2 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])((i + k) % 12) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])((i + k) % 8, k + i));
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "grid",
            children: [
                row("Quick Practice", "6 заданий · 5–10 минут", ()=>startQ("Quick Practice", mix(6)), 3),
                row("Focus Mode", "Только задания, без меню", ()=>startQ("Focus Mode", mix(8), "focus"), 0),
                row("Speed Run", "10 заданий · 3 минуты", ()=>startQ("Speed Run", mix(10), "speed", 3), 4),
                row("Daily Challenge", "Испытание дня " + day, ()=>begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])("Daily Challenge", [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(day % 8, day),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(day % 13, 1, day),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(day),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["read"])(day % 5)
                    ], day + "-challenge")), 2),
                row("Review Mode", open.length + " ошибок для разбора", ()=>go(8), 3),
                row("Easy Day", "3 слова, 2 задачи и 1 правило", ()=>startQ("Easy Day", [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(day),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(day + 1),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(day + 2),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(0),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(1),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(0, day)
                    ]), 0),
                row("Диагностика", "30 заданий", ()=>begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])("Диагностика", (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["diagnostic"])(), "", "diag")), 3)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/course.tsx",
            lineNumber: 267,
            columnNumber: 7
        }, this);
    }
    if (p === 6) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Digital SAT"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 337,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "98 заданий · 134 минуты и 10 минут перерыва. Reading & Writing — 2 × 32 минуты, Mathematics — 2 × 35 минут. Сложность второго модуля зависит от ответов в первом."
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 338,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Тренировочная симуляция. Таймер продолжает идти при выходе."
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 343,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "primary",
                        onClick: ()=>begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["exam"])(134)),
                        children: "Начать полный экзамен"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 344,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 336,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid",
                children: [
                    5,
                    10,
                    15,
                    30,
                    32,
                    35
                ].map((n)=>row(n === 32 ? "Reading & Writing" : n === 35 ? "Mathematics" : n + " минут", n >= 32 ? `Полный модуль · ${n} мин` : "Короткий тест", ()=>begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["exam"])(n, n === 35 ? 2 : 0)), n === 35 ? 1 : 0))
            }, void 0, false, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 348,
                columnNumber: 9
            }, this),
            d.reports.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Результаты"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 364,
                        columnNumber: 13
                    }, this),
                    d.reports.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "soft",
                            onClick: ()=>report(r),
                            children: [
                                r.day,
                                " · ",
                                r.title,
                                " · ",
                                r.rows.filter((x)=>x.ok).length,
                                "/",
                                r.rows.length
                            ]
                        }, i, true, {
                            fileName: "[project]/src/app/course.tsx",
                            lineNumber: 366,
                            columnNumber: 15
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 363,
                columnNumber: 11
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Официальные ресурсы"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 374,
                        columnNumber: 11
                    }, this),
                    [
                        [
                            "Bluebook",
                            "https://bluebook.collegeboard.org/"
                        ],
                        [
                            "Khan Academy Digital SAT",
                            "https://www.khanacademy.org/test-prep/digital-sat"
                        ],
                        [
                            "College Board Question Bank",
                            "https://satsuitequestionbank.collegeboard.org/"
                        ],
                        [
                            "Desmos",
                            "https://www.desmos.com/testing/digital_sat"
                        ]
                    ].map(([n, url])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: url,
                            target: "_blank",
                            children: [
                                n,
                                " ↗"
                            ]
                        }, n, true, {
                            fileName: "[project]/src/app/course.tsx",
                            lineNumber: 387,
                            columnNumber: 13
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 373,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/course.tsx",
        lineNumber: 335,
        columnNumber: 7
    }, this);
    const filters = [
        "Все",
        "Английский",
        "Математика",
        "Словарь",
        "Недавние",
        "Частые",
        "Исправленные",
        "На сегодня"
    ], shown = errs.filter((e)=>[
            true,
            e.l.q.s === 0,
            e.l.q.s === 1,
            e.l.q.s === 2,
            e.l.day >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(-6),
            e.count > 2,
            e.n >= 3,
            e.n < 3 && e.next <= today
        ][filters.indexOf(filter)]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: filter,
                        onChange: (e)=>F(e.target.value),
                        children: filters.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                children: f
                            }, f, false, {
                                fileName: "[project]/src/app/course.tsx",
                                lineNumber: 422,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 420,
                        columnNumber: 9
                    }, this),
                    open.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "primary",
                        onClick: ()=>startQ("Повторение", open.map((e)=>e.l.q)),
                        children: "Исправить все ошибки"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 426,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 419,
                columnNumber: 7
            }, this),
            shown.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Ошибок здесь нет"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 441,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "После практики здесь появятся задания для повторения. Три верных решения подряд закрепят результат."
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 442,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>go(5),
                        children: "К практике"
                    }, void 0, false, {
                        fileName: "[project]/src/app/course.tsx",
                        lineNumber: 446,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/course.tsx",
                lineNumber: 440,
                columnNumber: 9
            }, this),
            shown.map(({ l, n, count, next }, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "panel stack",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                            children: [
                                l.q.t,
                                " • ",
                                l.day,
                                " · Попыток: ",
                                count,
                                " ·",
                                " ",
                                n >= 3 ? "Исправлено" : "Повторить: " + next
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/course.tsx",
                            lineNumber: 453,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            children: l.q.p
                        }, void 0, false, {
                            fileName: "[project]/src/app/course.tsx",
                            lineNumber: 457,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "Твой ответ: ",
                                l.x,
                                " · Верно: ",
                                l.q.a
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/course.tsx",
                            lineNumber: 458,
                            columnNumber: 11
                        }, this),
                        l.q.e,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "soft",
                            onClick: ()=>startQ(l.q.t, [
                                    l.q
                                ]),
                            children: [
                                "Повторить · ",
                                Math.min(3, n),
                                "/3"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/course.tsx",
                            lineNumber: 462,
                            columnNumber: 11
                        }, this)
                    ]
                }, i, true, {
                    fileName: "[project]/src/app/course.tsx",
                    lineNumber: 452,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/course.tsx",
        lineNumber: 418,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/deck.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Deck",
    ()=>Deck
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion-async/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.mjs [app-ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-2.mjs [app-ssr] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/words.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/model.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/english.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lesson$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/lesson.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/home.tsx [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
function Deck({ d, set, today, say, notice, go, day }) {
    const [filter, F] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("Все"), [search, S] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(""), [flip, T] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), [selected, I] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(-1), [time, M] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(Date.now()), cards = d.cards, seen = Object.values(cards).filter((c)=>c.day === today).length, previous = new Set(d.logs.filter((l)=>l.card !== undefined && l.day < today).map((l)=>l.card)), newCount = d.logs.filter((l)=>l.day === today && l.card !== undefined && !previous.has(l.card)).length, due = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["words"].map((_, i)=>i).filter((i)=>cards[i]?.next <= today), list = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["words"].map((w, i)=>({
            ...w,
            i
        })).filter((w)=>(filter === "Все" || filter === w.group || filter === "Избранное" && d.stars.includes(w.i) || filter === "Повторить" && due.includes(w.i)) && (w.word + " " + w.ru).toLowerCase().includes(search.toLowerCase())), i = selected >= 0 ? selected : (newCount < d.count ? list.find((w)=>!cards[w.i])?.i : undefined) ?? list.find((w)=>due.includes(w.i))?.i ?? list.find((w)=>!cards[w.i])?.i ?? list.find((w)=>cards[w.i]?.day !== today)?.i ?? list[0]?.i, w = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["words"][i];
    function rate(n) {
        const old = cards[i], step = n < 1 ? 0 : n === 1 ? 0 : n === 2 ? Math.max(0, old?.step || 0) : Math.min(5, (old?.step ?? -1) + 1), interval = [
            1,
            3,
            7,
            14,
            30,
            60
        ][step];
        if (old?.day !== today) {
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(i), l = {
                q,
                x: n >= 2 ? q.a : "Не знаю",
                day: today,
                time: Math.max(1, Math.min(180, Math.round((Date.now() - time) / 1000))),
                hint: false,
                ok: n >= 2,
                card: i
            };
            set({
                cards: {
                    ...cards,
                    [i]: {
                        day: today,
                        step,
                        next: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(interval)
                    }
                },
                logs: [
                    ...d.logs,
                    l
                ],
                done: seen + 1 >= d.count ? Array.from(new Set([
                    ...d.done,
                    day + "-2"
                ])) : d.done,
                last: q
            });
            if (seen + 1 === d.count) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lesson$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["celebrate"])();
            notice("Повторение через " + interval + " дн.");
        } else notice("Уже учтено сегодня");
        I(-1);
        T(false);
        M(Date.now());
    }
    function star(j) {
        set({
            stars: d.stars.includes(j) ? d.stars.filter((k)=>k !== j) : d.stars.concat(j)
        });
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Слова дня"
                            }, void 0, false, {
                                fileName: "[project]/src/app/deck.tsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    seen,
                                    " / ",
                                    d.count
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/deck.tsx",
                                lineNumber: 108,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/deck.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: [
                            "Новых: ",
                            newCount,
                            " · К повторению: ",
                            due.length,
                            " · В базе:",
                            " ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["words"].length
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/deck.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                        value: seen / d.count * 100,
                        color: "#ff9c28"
                    }, void 0, false, {
                        fileName: "[project]/src/app/deck.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    seen >= d.count && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "note between",
                        children: [
                            "Цель выполнена!",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "text",
                                onClick: ()=>go(0),
                                children: "К плану →"
                            }, void 0, false, {
                                fileName: "[project]/src/app/deck.tsx",
                                lineNumber: 120,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/deck.tsx",
                        lineNumber: 118,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                className: "grow",
                                value: search,
                                placeholder: `Поиск • ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["words"].length} слов`,
                                onChange: (e)=>{
                                    S(e.target.value);
                                    I(-1);
                                    T(false);
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/deck.tsx",
                                lineNumber: 126,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: filter,
                                onChange: (e)=>{
                                    F(e.target.value);
                                    I(-1);
                                    T(false);
                                },
                                children: [
                                    "Все",
                                    "Избранное",
                                    "Повторить",
                                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["groups"]
                                ].map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        children: g
                                    }, g, false, {
                                        fileName: "[project]/src/app/deck.tsx",
                                        lineNumber: 145,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/deck.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/deck.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    w ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: w.group
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/deck.tsx",
                                        lineNumber: 152,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "round",
                                                "aria-label": "Озвучить",
                                                onClick: ()=>say(w.word + ". " + w.en),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {}, void 0, false, {
                                                    fileName: "[project]/src/app/deck.tsx",
                                                    lineNumber: 159,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/deck.tsx",
                                                lineNumber: 154,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "round",
                                                "aria-label": "В избранное",
                                                onClick: ()=>star(i),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                    fill: d.stars.includes(i) ? "#ffbd22" : "none"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/deck.tsx",
                                                    lineNumber: 166,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/deck.tsx",
                                                lineNumber: 161,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/deck.tsx",
                                        lineNumber: 153,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/deck.tsx",
                                lineNumber: 151,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    perspective: 1000
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                    className: "flash",
                                    drag: "x",
                                    dragConstraints: {
                                        left: 0,
                                        right: 0
                                    },
                                    dragElastic: 0.3,
                                    onDragEnd: (_, e)=>{
                                        if (Math.abs(e.offset.x) > 75) rate(e.offset.x > 0 ? 3 : 0);
                                    },
                                    animate: {
                                        rotateY: flip ? 180 : 0
                                    },
                                    transition: {
                                        duration: 0.36
                                    },
                                    onClick: ()=>T(!flip),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                    children: w.word
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/deck.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 19
                                                }, this),
                                                w.en,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: "Нажми, чтобы перевернуть"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/deck.tsx",
                                                    lineNumber: 187,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/deck.tsx",
                                            lineNumber: 184,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                    children: w.ru
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/deck.tsx",
                                                    lineNumber: 190,
                                                    columnNumber: 19
                                                }, this),
                                                w.tr,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: [
                                                        w.word,
                                                        " · ",
                                                        w.group
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/deck.tsx",
                                                    lineNumber: 192,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/deck.tsx",
                                            lineNumber: 189,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/src/app/deck.tsx",
                                    lineNumber: 171,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/deck.tsx",
                                lineNumber: 170,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "wrap",
                                children: [
                                    "Не знаю",
                                    "Сложно",
                                    "Почти знаю",
                                    "Знаю"
                                ].map((v, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: (j === 3 ? "primary" : "soft") + " grow",
                                        onClick: ()=>rate(j),
                                        children: v
                                    }, v, false, {
                                        fileName: "[project]/src/app/deck.tsx",
                                        lineNumber: 200,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/deck.tsx",
                                lineNumber: 198,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/deck.tsx",
                        lineNumber: 150,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Слов по этому фильтру нет. Выбери другую категорию."
                    }, void 0, false, {
                        fileName: "[project]/src/app/deck.tsx",
                        lineNumber: 211,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/deck.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this),
            d.saved.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Мои слова"
                    }, void 0, false, {
                        fileName: "[project]/src/app/deck.tsx",
                        lineNumber: 216,
                        columnNumber: 11
                    }, this),
                    d.saved.map((v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>say(v),
                                    children: [
                                        v,
                                        " — ",
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"][v]
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/deck.tsx",
                                    lineNumber: 219,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "text",
                                    onClick: ()=>set({
                                            saved: d.saved.filter((x)=>x !== v)
                                        }),
                                    children: "Убрать"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/deck.tsx",
                                    lineNumber: 222,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, v, true, {
                            fileName: "[project]/src/app/deck.tsx",
                            lineNumber: 218,
                            columnNumber: 13
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/deck.tsx",
                lineNumber: 215,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Словарь · ",
                            list.length
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/deck.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    list.map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "task between",
                            onClick: ()=>{
                                I(w.i);
                                T(false);
                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth"
                                });
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: w.word
                                }, void 0, false, {
                                    fileName: "[project]/src/app/deck.tsx",
                                    lineNumber: 244,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: w.ru
                                }, void 0, false, {
                                    fileName: "[project]/src/app/deck.tsx",
                                    lineNumber: 245,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, w.word, true, {
                            fileName: "[project]/src/app/deck.tsx",
                            lineNumber: 235,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/deck.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/deck.tsx",
        lineNumber: 104,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/english.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "eng",
    ()=>eng,
    "extra",
    ()=>extra,
    "grammar",
    ()=>grammar,
    "make",
    ()=>make,
    "read",
    ()=>read,
    "vocab",
    ()=>vocab
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/words.ts [app-ssr] (ecmascript)");
;
function make(s, t, p, r, opts, h, e, d = 1, f) {
    const o = opts.map(String), a = o[0];
    for(let i = o.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [o[i], o[j]] = [
            o[j],
            o[i]
        ];
    }
    return {
        s,
        t,
        p,
        r,
        o,
        a,
        h,
        e,
        d,
        f
    };
}
const lessons = [
    [
        "Глагол to be",
        "В английском нельзя пропускать «быть»: I am, he/she/it is, you/we/they are. Например: I am here — я здесь.",
        "am/is/are/be",
        "I _ a student.|Я ученик.|0",
        "She _ happy.|Она счастлива.|1",
        "They _ at home.|Они дома.|2",
        "My friend _ here.|Мой друг здесь.|1",
        "We _ ready.|Мы готовы.|2"
    ],
    [
        "Местоимения",
        "Перед глаголом нужно подлежащее: I — я, she — она, we — мы, they — они. После глагола нужны формы me, her, us, them.",
        "She/Her/Hers/Herself",
        "Mia is here. _ is reading.|Мия здесь. Она читает.|0",
        "I see Mia. I see _.|Я вижу Мию. Я вижу её.|1",
        "This is Mia. _ likes music.|Это Мия. Ей нравится музыка.|0",
        "I help Mia. I help _.|Я помогаю Мие. Я помогаю ей.|1",
        "Mia has a dog. _ walks it.|У Мии собака. Она её выгуливает.|0"
    ],
    [
        "Артикли",
        "Перед одним предметом при первом упоминании ставим a перед согласным звуком и an перед гласным: a cat, an egg.",
        "a/an/many/these",
        "I need _ apple.|Мне нужно яблоко.|1",
        "She has _ dog.|У неё есть собака.|0",
        "He is _ artist.|Он художник.|1",
        "Sam has _ book.|У Сэма книга.|0",
        "It is _ old house.|Это старый дом.|1"
    ],
    [
        "Present Simple",
        "Для привычек берём начальную форму. После he, she, it добавляем -s: She plays. После does окончания нет.",
        "play/plays/playing/to play",
        "I _ tennis every day.|Я играю в теннис каждый день.|0",
        "Ben _ chess at home.|Бен играет в шахматы дома.|1",
        "The boys _ outside.|Мальчики играют на улице.|0",
        "My friend _ well.|Мой друг хорошо играет.|1",
        "Does she _ here?|Она играет здесь?|0"
    ],
    [
        "Past Simple",
        "Завершённое событие в прошлом: к обычному глаголу добавляем -ed. У неправильных своя форма: go → went.",
        "go/goes/went/going",
        "We _ home yesterday.|Мы пошли домой вчера.|2",
        "I _ there last week.|Я ходил туда на прошлой неделе.|2",
        "She _ to school every Monday.|Она ходит в школу каждый понедельник.|1",
        "They _ away in 2010.|Они уехали в 2010 году.|2",
        "Did he _ home?|Он пошёл домой? После did нужна начальная форма.|0"
    ],
    [
        "Future Simple",
        "Будущее: will + глагол без to и окончаний. I will help — я помогу.",
        "will/wills/will to/willing",
        "I _ call tomorrow.|Я позвоню завтра.|0",
        "We _ win next time.|Мы победим в следующий раз.|0",
        "She _ be there soon.|Она скоро будет там.|0",
        "Tom _ visit us next year.|Том навестит нас в следующем году.|0",
        "You _ see the result.|Ты увидишь результат.|0"
    ],
    [
        "Present Continuous",
        "Действие в процессе: am/is/are + глагол с -ing. I am reading — я сейчас читаю.",
        "am/is/are/does",
        "The cat _ sleeping now.|Кот сейчас спит.|1",
        "We _ running now.|Мы сейчас бежим.|2",
        "I _ studying now.|Я сейчас учусь.|0",
        "You _ writing a letter.|Ты пишешь письмо.|2",
        "My sister _ cooking.|Моя сестра готовит.|1"
    ],
    [
        "Предлоги времени",
        "At — точный час, on — день недели или дата, in — месяц и год. Например: at noon.",
        "at/in/on/onto",
        "We meet _ Monday.|Встречаемся в понедельник.|2",
        "School starts _ nine o’clock.|Школа начинается в девять.|0",
        "I was born _ 2010.|Я родился в 2010 году.|1",
        "It is hot _ July.|В июле жарко.|1",
        "We left _ noon.|Мы ушли в полдень.|0"
    ],
    [
        "Согласование",
        "Ориентируйся на главное слово, а не на соседнее. The box of toys is heavy: коробка одна.",
        "is/are/be/being",
        "A set of keys _ missing.|Пропал набор ключей.|0",
        "The pages of this book _ wet.|Страницы книги мокрые.|1",
        "Each of the cells _ small.|Каждая клетка мала.|0",
        "The cost of tickets _ high.|Стоимость билетов высока.|0",
        "Both of the answers _ correct.|Оба ответа верны.|1"
    ],
    [
        "Сравнения",
        "Для коротких прилагательных: -er при сравнении двух, the …-est для максимума. Tall → taller → tallest.",
        "tall/taller/tallest/tallness",
        "Ben is _ than Leo.|Бен выше Лео.|1",
        "Jo is the _ of all.|Джо выше всех.|2",
        "The tree is as _ as the tower.|Дерево такое же высокое, как башня.|0",
        "Which is _ than the wall?|Что выше стены?|1",
        "It is the _ building in town.|Это самое высокое здание в городе.|2"
    ],
    [
        "Present Perfect",
        "Результат к настоящему моменту: have/has + третья форма. She has written a book.",
        "has/have/having/is",
        "She _ just arrived.|Она только что приехала.|0",
        "I _ never seen snow.|Я никогда не видел снег.|1",
        "The birds _ flown away.|Птицы улетели.|1",
        "It _ already begun.|Это уже началось.|0",
        "We _ just eaten.|Мы только что поели.|1"
    ],
    [
        "Относительные предложения",
        "Who заменяет человека, which — предмет, where указывает место действия, whose — принадлежность.",
        "who/which/where/whose",
        "The artist _ painted this lives here.|Художник, написавший это, живёт здесь.|0",
        "The lab _ I work is small.|Лаборатория, где я работаю, мала.|2",
        "The writer _ book won spoke first.|Автор, чья книга победила, выступил первым.|3",
        "Gold, _ is a metal, conducts heat.|Золото, которое является металлом, проводит тепло.|1",
        "The city _ we met has changed.|Город, где мы встретились, изменился.|2"
    ],
    [
        "Expression of Ideas",
        "However показывает контраст, therefore — следствие, for example — конкретный пример. Сначала определи связь двух мыслей.",
        "However/Therefore/For example/Similarly",
        "It rained heavily. _, the match continued despite the storm.|Лил дождь. Матч всё равно продолжился.|0",
        "All tickets were sold. _, no seats remained available.|Все билеты проданы. Свободных мест не осталось.|1",
        "Some animals migrate. _, many geese fly south.|Некоторые животные мигрируют. Многие гуси летят на юг.|2",
        "The first sample was pure. _, the second contained impurities.|Первый образец чистый. Во втором примеси.|0",
        "The road was closed. _, we had to turn back.|Дорога закрыта. Нам пришлось вернуться.|1"
    ],
    [
        "Standard English Conventions",
        "Две самостоятельные части без союза можно соединить точкой с запятой. Одной запятой недостаточно. The sun set; we left.",
        ";/,/no punctuation/apostrophe",
        "The rain stopped_ the sky cleared.|Дождь прекратился; небо прояснилось.|0",
        "Some birds migrate_ others stay.|Некоторые птицы мигрируют; другие остаются.|0",
        "The sample was tiny_ nevertheless, the result was significant.|Образец был мал; тем не менее результат был значим.|0",
        "The engine failed_ the crew called for help.|Двигатель отказал; экипаж позвал на помощь.|0",
        "The data were incomplete_ therefore, the team waited.|Данные были неполными; поэтому команда подождала.|0"
    ],
    [
        "Условные предложения",
        "Реальное будущее: If + Present Simple, затем will. Воображаемое: If + Past Simple, затем would.",
        "will/would/will to/would to",
        "If it rains tomorrow, we _ stay home. (real plan)|Если пойдёт дождь, останемся дома.|0",
        "If I were a bird, I _ fly.|Если бы я был птицей, я бы летал.|1",
        "If the test succeeds, we _ publish next week. (real plan)|Если тест удастся, опубликуем на следующей неделе.|0",
        "If she were here now, she _ know.|Если бы она была здесь, она бы знала.|1",
        "If we had wings, we _ travel faster.|Если бы у нас были крылья, мы бы путешествовали быстрее.|1"
    ],
    [
        "Параллельные конструкции",
        "В перечислении сохраняй одинаковую грамматическую форму: reading, writing and speaking.",
        "drawing/draw/drew/to draw",
        "Mia enjoys reading, painting, and _.|Мия любит чтение, живопись и рисование.|0",
        "Students must observe, record, and _.|Ученики должны наблюдать, записывать и рисовать.|1",
        "He walked, sat down, and _ a map.|Он прошёл, сел и нарисовал карту.|2",
        "Her goals are to read, to write, and _ daily.|Её цели — читать, писать и рисовать ежедневно.|3",
        "The course involves sketching and _.|Курс включает наброски и рисование.|0"
    ]
];
const grammar = lessons.map((x)=>x[0]);
function eng(i, n = 0) {
    const [t, h, opts, ...items] = lessons[i];
    const [p, r, k] = items[n % items.length].split("|"), o = opts.split("/"), a = o.splice(+k, 1)[0];
    return make(0, t, p.replace("_", "____"), r, [
        a,
        ...o
    ], h, `${p.replace("_", a)} ${h} ${o.join(", ")} — не подходят к этой конструкции или смыслу.`, 1 + Math.floor(i / 6));
}
const texts = `Mia walks to school. Today it rains, so she takes a bus.|Why does Mia take a bus?|It is raining|She is late|She is tired|School is closed|Обычно Мия ходит пешком. Сегодня она едет из-за дождя.
Ben has two books. He gives one to Jo.|How many books does Ben keep?|One|Two|Three|None|Из двух книг Бен отдаёт одну.
Every morning Kim feeds a cat before breakfast.|What happens first?|Kim feeds a cat|Kim eats|Kim sleeps until noon|Kim leaves for work|Before означает «до»: Ким сначала кормит кота.
Ali likes music but loves painting most.|What does Ali prefer?|Painting|Music|Running|Cooking|Most — больше всего: Али предпочитает рисовать.
The library opens at nine. At eight, Lea waits outside.|Why is Lea outside?|The library is not open yet|She works outside|She forgot a book|It is too hot inside|В восемь библиотека ещё закрыта: она открывается в девять.
A new bridge shortened the trip to town from an hour to twenty minutes.|What changed?|Travel became faster|Traffic stopped|The town moved|Costs rose|Новый мост сократил время пути с часа до двадцати минут.
A plant near the window grew taller than one in a dark corner. Both received equal water.|Which factor differed?|Light exposure|Water supply|Species, explicitly|Age, explicitly|У окна больше света. Количество воды одинаково.
Nora planned to buy a bike. After checking prices, she decided to save for another month.|What can be inferred?|She likely needs more money|She dislikes bikes|She bought two bikes|Prices fell to zero|Нора решила копить ещё месяц после проверки цен.
The museum replaced long labels with brief questions. Visitors began discussing the exhibits more often.|What is the central idea?|A change encouraged conversation|Visitors avoided exhibits|Labels disappeared entirely|Admission rose|Короткие вопросы вместо длинных подписей побудили посетителей чаще обсуждать экспонаты.
The poet calls the city a sleeping giant at dawn, then describes its streets filling with voices.|What does the metaphor suggest?|The city gradually comes alive|The city is deserted forever|A giant built the streets|People avoid mornings|Спящий великан — город, который просыпается на рассвете.
Researchers expected the metal to expand. To their surprise, it retained its original size.|What does retained mean here?|Kept|Lost|Doubled|Measured|Вопреки прогнозу металл сохранил исходный размер.
Some desert beetles collect fog on their backs. The droplets then roll toward their mouths.|What function does the second sentence serve?|It explains how water reaches the mouth|It rejects the observation|It lists habitats|It introduces a rival theory|Второе предложение объясняет путь капель ко рту жуков.
A survey found that frequent readers reported less stress. Yet the authors warned that relaxed people may simply have more time to read.|Why include the warning?|Causation is uncertain|Reading always causes stress|No survey occurred|All readers are identical|Связь чтения и стресса не доказывает причинность: возможна обратная связь.
Although the manuscript lacks a date, its references to a bridge completed in 1840 establish a lower limit.|What is best supported?|The text likely dates to 1840 or later|It was written in 1800|It names the author|The bridge was never completed|Упоминание уже построенного моста задаёт нижнюю границу даты текста.
In the trial, treated plots yielded more wheat, but they also received more sunlight.|Which change would strengthen the study?|Equalize sunlight|Stop measuring yields|Use only treated plots|Remove all wheat|Чтобы отделить влияние обработки от света, освещённость надо уравнять.
Critics initially dismissed the score as repetitive. Later listeners praised the subtle variations within its recurring theme.|What contrast structures the text?|Different responses to repetition|Two unrelated composers|Two instruments|Public and private funding|Критики ругали повторы, а позже слушатели оценили тонкие вариации.
A model predicted stable shorelines. Satellite images, however, revealed steady erosion across the region.|What role do the images play?|They challenge the prediction|They confirm stability|They describe costs|They explain the model’s origin|Снимки показывают эрозию вопреки прогнозу стабильности.
To assess whether urban trees reduce heat, a team compared shaded and unshaded streets with similar traffic and paving.|Why match traffic and paving?|To limit competing explanations|To measure tree age|To maximize traffic|To eliminate shade|Сходство дорог и трафика уменьшает влияние посторонних факторов на температуру.
The historian’s account is tentative: it rests on a single fragment whose origin remains disputed.|Which word best replaces tentative?|Provisional|Certain|Lengthy|Hostile|Единственный спорный источник делает вывод предварительным, а не окончательным.
When an island lost its pollinators, fruit production fell. Hand pollination later restored yields despite unchanged soil conditions.|Which hypothesis is most supported?|Pollination limited fruit production|Soil alone determined yields|Fruit repelled insects|Hand pollination damaged crops|Урожай восстановило ручное опыление при той же почве. Это поддерживает гипотезу о дефиците опыления.`.split("\n");
function read(i) {
    const [p, q, a, b, c, d, r] = texts[i % 20].split("|");
    return make(0, i % 20 < 8 ? "Чтение" : i % 2 ? "Craft and Structure" : "Information and Ideas", p + "\n\n" + q, r, [
        a,
        b,
        c,
        d
    ], "Найди в тексте подтверждение ответа. Не добавляй фактов от себя.", r + " Остальные варианты не подтверждены текстом.", 1 + Math.floor(i % 20 / 7));
}
function vocab(i) {
    const w = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["words"][i % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["words"].length];
    return make(2, "Лексика", w.word + " • " + w.en, w.tr, [
        0,
        3,
        7,
        11
    ].map((j)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["words"][(i + j) % __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["words"].length].ru), "Опирайся на контекст примера.", w.word + " — " + w.ru + ". " + w.tr, 1 + Math.floor(i % 105 / 40));
}
const order = `She reads books|Она читает книги.
They play tennis|Они играют в теннис.
Tom likes music|Том любит музыку.
We study math|Мы изучаем математику.
I need water|Мне нужна вода.
Birds build nests|Птицы строят гнёзда.
Plants need light|Растениям нужен свет.
Researchers collect data|Исследователи собирают данные.
Students ask questions|Ученики задают вопросы.
Scientists test theories|Учёные проверяют теории.`.split("\n");
const fixes = `He /play/ chess every Friday.|plays|He|chess|every|После he в Present Simple добавляем -s.
They /is/ at school.|are|They|at|school|С they нужна форма are.
I /has/ a book.|have|I|a|book|После I используем have, не has.
We /was/ at home yesterday.|were|We|home|yesterday|Прошедшая форма для we — were.
She bought /a/ umbrella.|an|She|bought|umbrella|Перед гласным звуком в umbrella нужен an.
Tom is /read/ a novel.|reading|Tom|is|novel|После is для действия в процессе нужен глагол с -ing.
He will /runs/ tomorrow.|run|He|will|tomorrow|После will ставим начальную форму глагола.
The two /box/ are empty.|boxes|two|are|empty|Два предмета требуют множественного числа: boxes.
We arrived /in/ noon.|at|We|arrived|noon|С точным временем noon употребляется at.
Each of the tests /were/ short.|was|Each|tests|short|Главное слово each имеет единственное число.`.split("\n");
function extra(i) {
    if (i < 10) {
        const [s, r] = order[i].split("|"), [a, b, c] = s.split(" ");
        return make(0, "Порядок слов", `Choose the standard subject–verb–object order: ${c} / ${a} / ${b}`, r, [
            s,
            `${a} ${c} ${b}`,
            `${b} ${a} ${c}`,
            `${c} ${b} ${a}`
        ], "Сначала кто, затем действие и объект.", `${a} — кто, ${b} — действие, ${c} — объект. Верный порядок: ${s}.`);
    }
    const [s, fix, b, c, d, h] = fixes[i % 10].split("|"), a = s.split("/")[1];
    return make(0, "Поиск ошибок", "Which word must be corrected?\n" + s.replaceAll("/", ""), "В каком слове допущена ошибка?", [
        a,
        b,
        c,
        d
    ], h, `${a} → ${fix}. ${h} ${s.replace("/" + a + "/", fix)}`, 2);
}
}),
"[project]/src/app/home.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Activity",
    ()=>Activity,
    "Bar",
    ()=>Bar,
    "Header",
    ()=>Header,
    "Home",
    ()=>Home,
    "Logo",
    ()=>Logo,
    "Nav",
    ()=>Nav,
    "Plan",
    ()=>Plan,
    "Rings",
    ()=>Rings,
    "colors",
    ()=>colors,
    "names",
    ()=>names
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion-async/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__House$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/house.mjs [app-ssr] (ecmascript) <export default as House>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs [app-ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calculator.mjs [app-ssr] (ecmascript) <export default as Calculator>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open.mjs [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.mjs [app-ssr] (ecmascript) <export default as Layers3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/dumbbell.mjs [app-ssr] (ecmascript) <export default as Dumbbell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard-list.mjs [app-ssr] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs [app-ssr] (ecmascript) <export default as CircleAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChartNoAxesColumn$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-no-axes-column.mjs [app-ssr] (ecmascript) <export default as ChartNoAxesColumn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.mjs [app-ssr] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calendar-days.mjs [app-ssr] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings-2.mjs [app-ssr] (ecmascript) <export default as Settings2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreHorizontal$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/ellipsis.mjs [app-ssr] (ecmascript) <export default as MoreHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.mjs [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.mjs [app-ssr] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bell.mjs [app-ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2d$3$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock-3.mjs [app-ssr] (ecmascript) <export default as Clock3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/play.mjs [app-ssr] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flag.mjs [app-ssr] (ecmascript) <export default as Flag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2d$text$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpenText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/book-open-text.mjs [app-ssr] (ecmascript) <export default as BookOpenText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs [app-ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/model.ts [app-ssr] (ecmascript)");
;
;
;
;
;
const names = [
    "Главная",
    "Обучение",
    "Математика",
    "Английский",
    "Словарь",
    "Практика",
    "Пробные экзамены",
    "Flow AI",
    "Мои ошибки",
    "Статистика",
    "Достижения",
    "Календарь",
    "Настройки"
];
const icons = [
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__House$3e$__["House"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__["Calculator"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers3$3e$__["Layers3"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$dumbbell$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Dumbbell$3e$__["Dumbbell"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleAlert$3e$__["CircleAlert"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChartNoAxesColumn$3e$__["ChartNoAxesColumn"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__["Settings2"]
];
const colors = [
    "#9856f6",
    "#2588ff",
    "#ff9c28",
    "#2ac496",
    "#ff6178"
];
function Counter({ n }) {
    const [count, C] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0), reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const a = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["animate"])(0, n, {
            duration: reduce || document.body.dataset.motion === "off" ? 0 : 0.44,
            onUpdate: (v)=>C(Math.round(v))
        });
        return ()=>a.stop();
    }, [
        n,
        reduce
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: count
    }, void 0, false, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 99,
        columnNumber: 10
    }, this);
}
function Logo() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "logo",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/logo.svg",
                alt: ""
            }, void 0, false, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            "SAT Flow"
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 103,
        columnNumber: 5
    }, this);
}
function Nav({ p, d, go, modal, today, mobile = false }) {
    const { xp, lv } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stats"])(d, today);
    const item = (i)=>{
        const I = icons[i] || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MoreHorizontal$3e$__["MoreHorizontal"];
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "navitem " + (p === i ? "active" : ""),
            onClick: ()=>i === 13 ? modal("menu") : go(i),
            children: [
                p === i && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                    className: "highlight",
                    layoutId: mobile ? "bottom" : "side",
                    transition: {
                        type: "spring",
                        damping: 29,
                        stiffness: 330
                    }
                }, void 0, false, {
                    fileName: "[project]/src/app/home.tsx",
                    lineNumber: 127,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(I, {
                    size: 21,
                    strokeWidth: 1.85
                }, void 0, false, {
                    fileName: "[project]/src/app/home.tsx",
                    lineNumber: 133,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: names[i] || "Ещё"
                }, void 0, false, {
                    fileName: "[project]/src/app/home.tsx",
                    lineNumber: 134,
                    columnNumber: 9
                }, this),
                i === 7 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                    className: "ai-dot"
                }, void 0, false, {
                    fileName: "[project]/src/app/home.tsx",
                    lineNumber: 135,
                    columnNumber: 21
                }, this)
            ]
        }, i, true, {
            fileName: "[project]/src/app/home.tsx",
            lineNumber: 121,
            columnNumber: 7
        }, this);
    };
    if (mobile) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "dock",
        children: [
            0,
            1,
            5,
            7,
            13
        ].map(item)
    }, void 0, false, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 139,
        columnNumber: 22
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>go(0),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Logo, {}, void 0, false, {
                    fileName: "[project]/src/app/home.tsx",
                    lineNumber: 143,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                children: names.map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            [
                                2,
                                8,
                                12
                            ].includes(i) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {}, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 148,
                                columnNumber: 40
                            }, this),
                            item(i)
                        ]
                    }, i, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 147,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "level",
                onClick: ()=>go(10),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lv",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                    size: 22
                                }, void 0, false, {
                                    fileName: "[project]/src/app/home.tsx",
                                    lineNumber: 156,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 155,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["levels"][lv]
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 159,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: [
                                            "Уровень ",
                                            lv + 1
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 160,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                size: 17
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 162,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 154,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Bar, {
                        value: (xp - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["thresholds"][lv]) * 100 / ((__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["thresholds"][lv + 1] || xp + 1) - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["thresholds"][lv])
                    }, void 0, false, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 164,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: [
                            xp,
                            " / ",
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["thresholds"][lv + 1] || "MAX",
                            " XP"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 170,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 141,
        columnNumber: 5
    }, this);
}
function Bar({ value, color = "var(--blue)" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bar",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: {
                width: 0
            },
            animate: {
                width: `${Math.min(100, value)}%`
            },
            transition: {
                duration: 0.48
            },
            style: {
                background: color
            }
        }, void 0, false, {
            fileName: "[project]/src/app/home.tsx",
            lineNumber: 186,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 185,
        columnNumber: 5
    }, this);
}
function Header({ p, d, set, modal, go, today }) {
    const { xp, streak } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stats"])(d, today), dt = new Date().toLocaleDateString("ru-RU", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "date",
                        children: dt[0].toUpperCase() + dt.slice(1)
                    }, void 0, false, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 205,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: p === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Привет",
                                d.name ? ", " + d.name : "",
                                "!",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    className: "hand",
                                    alt: "",
                                    src: "/hand.svg",
                                    style: {
                                        width: "1em",
                                        verticalAlign: "-.1em"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/app/home.tsx",
                                    lineNumber: 210,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/home.tsx",
                            lineNumber: 208,
                            columnNumber: 13
                        }, this) : names[p] || "Занятие"
                    }, void 0, false, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 206,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 204,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex actions",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "chip",
                        onClick: ()=>go(11),
                        "aria-label": "Серия дней",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"], {
                                size: 21,
                                color: "#ff801d",
                                fill: "#ff952b"
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 224,
                                columnNumber: 11
                            }, this),
                            streak
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 223,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "chip",
                        onClick: ()=>go(10),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                size: 20,
                                color: "#ffb300",
                                fill: "#ffc122"
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 228,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Counter, {
                                n: xp
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 229,
                                columnNumber: 11
                            }, this),
                            " XP"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "round bell",
                        "aria-label": "Уведомления",
                        onClick: ()=>modal("bell"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                                size: 21
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 236,
                                columnNumber: 11
                            }, this),
                            !d.setup && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 237,
                                columnNumber: 24
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 231,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "aria-label": "Профиль",
                        onClick: ()=>d.setup ? go(12) : modal("intro"),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            className: "avatar",
                            alt: "",
                            src: d.avatar || "/me.webp"
                        }, void 0, false, {
                            fileName: "[project]/src/app/home.tsx",
                            lineNumber: 243,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 222,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 203,
        columnNumber: 5
    }, this);
}
function Rings({ progress }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rings",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 160 160",
                children: progress.map((v, i)=>{
                    const r = 70 - 17 * i;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        transform: "rotate(-90 80 80)",
                        strokeWidth: 13,
                        fill: "none",
                        stroke: colors[i],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: 80,
                                cy: 80,
                                r: r,
                                opacity: ".19"
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 263,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].circle, {
                                cx: 80,
                                cy: 80,
                                r: r,
                                strokeLinecap: "round",
                                initial: {
                                    pathLength: 0
                                },
                                animate: {
                                    pathLength: Math.max(0.0001, v / 100)
                                },
                                transition: {
                                    duration: 0.7,
                                    delay: 0.1 * i
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 264,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: 80 + r,
                                cy: "80",
                                r: "6.5",
                                stroke: "none",
                                fill: colors[i]
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 273,
                                columnNumber: 15
                            }, this)
                        ]
                    }, i, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 256,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 252,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                size: 27,
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 284,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 251,
        columnNumber: 5
    }, this);
}
function Activity({ d, go, today }) {
    const { progress, days } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stats"])(d, today), wd = (new Date().getDay() + 6) % 7;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "panel activity",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Активность"
                    }, void 0, false, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 294,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "text flex",
                        onClick: ()=>go(9),
                        children: [
                            "Статистика ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 296,
                                columnNumber: 22
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 295,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ringrow",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Rings, {
                        progress: progress
                    }, void 0, false, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 300,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "legend",
                        children: [
                            "Английский",
                            "Математика",
                            "Словарь"
                        ].map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        style: {
                                            background: colors[i]
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 304,
                                        columnNumber: 15
                                    }, this),
                                    n,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: [
                                            progress[i],
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 306,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 303,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 301,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 299,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "week",
                onClick: ()=>go(11),
                children: [
                    "Пн",
                    "Вт",
                    "Ср",
                    "Чт",
                    "Пт",
                    "Сб",
                    "Вс"
                ].map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: i === wd ? "current" : "",
                        children: [
                            n,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: days.includes((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(i - wd)) ? "hit" : "",
                                children: days.includes((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(i - wd)) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                    size: 15
                                }, void 0, false, {
                                    fileName: "[project]/src/app/home.tsx",
                                    lineNumber: 317,
                                    columnNumber: 17
                                }, this) : new Date((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(i - wd) + "T12:00").getDate()
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 315,
                                columnNumber: 13
                            }, this)
                        ]
                    }, i, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 313,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 311,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 292,
        columnNumber: 5
    }, this);
}
function Plan({ day, d, start, today }) {
    const { titles } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["plan"])(day, d), completed = (i)=>d.done.includes(day + "-" + i);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "panel plan",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: day === (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stats"])(d, today).day ? "План на сегодня" : "День " + day
                    }, void 0, false, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 344,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex time",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2d$3$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock3$3e$__["Clock3"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 348,
                                columnNumber: 11
                            }, this),
                            d.minutes,
                            " мин"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 347,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 343,
                columnNumber: 7
            }, this),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planNames"].map((n, i)=>{
                const I = [
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__["Calculator"],
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers3$3e$__["Layers3"],
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2d$text$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpenText$3e$__["BookOpenText"],
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"]
                ][i];
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "task",
                    onClick: ()=>start(day, i),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "tile c" + i,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(I, {
                                size: 25,
                                strokeWidth: 2
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 357,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/home.tsx",
                            lineNumber: 356,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "taskname",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: n
                                }, void 0, false, {
                                    fileName: "[project]/src/app/home.tsx",
                                    lineNumber: 360,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: titles[i]
                                }, void 0, false, {
                                    fileName: "[project]/src/app/home.tsx",
                                    lineNumber: 361,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/home.tsx",
                            lineNumber: 359,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                Math.round(d.minutes * [
                                    0.25,
                                    0.375,
                                    0.125,
                                    0.125,
                                    0.125
                                ][i]),
                                " ",
                                "мин"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/home.tsx",
                            lineNumber: 363,
                            columnNumber: 13
                        }, this),
                        completed(i) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                            color: "#24bb87"
                        }, void 0, false, {
                            fileName: "[project]/src/app/home.tsx",
                            lineNumber: 368,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "arrow",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 371,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/home.tsx",
                            lineNumber: 370,
                            columnNumber: 15
                        }, this)
                    ]
                }, n, true, {
                    fileName: "[project]/src/app/home.tsx",
                    lineNumber: 355,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 342,
        columnNumber: 5
    }, this);
}
function Home(props) {
    const { d, go, today, start, modal } = props, { day } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stats"])(d, today), idx = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planNames"].findIndex((_, i)=>!d.done.includes(day + "-" + i)), left = Math.max(0, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gap"])(d.exam, today)), weak = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["summaries"])(d.logs).find((t)=>t.n >= 3 && t.rate < 60);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hero",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "day",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__["Flag"], {
                                size: 15,
                                fill: "currentColor"
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 390,
                                columnNumber: 11
                            }, this),
                            "День ",
                            day,
                            " из 365"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 389,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            "Цель — ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Counter, {
                                n: d.goal
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 394,
                                columnNumber: 18
                            }, this),
                            " баллов"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 393,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "countdown",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"], {
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 397,
                                columnNumber: 11
                            }, this),
                            "До экзамена ",
                            left,
                            " ",
                            left % 10 === 1 && left % 100 !== 11 ? "день" : [
                                2,
                                3,
                                4
                            ].includes(left % 10) && ![
                                12,
                                13,
                                14
                            ].includes(left % 100) ? "дня" : "дней"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 396,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "primary continue",
                        onClick: ()=>d.session ? go(13) : idx < 0 ? go(1) : start(day, idx),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                size: 17,
                                fill: "white"
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 412,
                                columnNumber: 11
                            }, this),
                            "Продолжить обучение"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 406,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 388,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "columns",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stack",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Plan, {
                                ...props,
                                day: day
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 418,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "panel between",
                                onClick: ()=>go(1),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: weak ? "Слабая тема" : "Рекомендуем сегодня"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/home.tsx",
                                                lineNumber: 421,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: weak?.t || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["plan"])(day, d).titles[Math.max(0, idx)]
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/home.tsx",
                                                lineNumber: 422,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 420,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {}, void 0, false, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 424,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 419,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 417,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stack",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Activity, {
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 428,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "aiCard between",
                                onClick: ()=>go(7),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "orb",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                            size: 28,
                                            fill: "white"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/home.tsx",
                                            lineNumber: 431,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 430,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                children: "Flow AI"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/home.tsx",
                                                lineNumber: 434,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: "Твой личный помощник"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/home.tsx",
                                                lineNumber: 435,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 433,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "round",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/home.tsx",
                                            lineNumber: 438,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 437,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 429,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "panel between",
                                onClick: ()=>go(10),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: "Достижения"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/home.tsx",
                                                lineNumber: 443,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["awards"])(d).filter((a)=>a.got).pop()?.name || "Сделай первый шаг"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/home.tsx",
                                                lineNumber: 444,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 442,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                                        color: "#ffa51c"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/home.tsx",
                                        lineNumber: 450,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 441,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 427,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 416,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "panel between",
                onClick: ()=>modal("intro"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Маленькие шаги. Большие результаты."
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 456,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Настроить SAT Flow под себя"
                            }, void 0, false, {
                                fileName: "[project]/src/app/home.tsx",
                                lineNumber: 457,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 455,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {}, void 0, false, {
                        fileName: "[project]/src/app/home.tsx",
                        lineNumber: 459,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/home.tsx",
                lineNumber: 454,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/home.tsx",
        lineNumber: 387,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/insights.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Assistant",
    ()=>Assistant,
    "Insights",
    ()=>Insights
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion-async/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trophy.mjs [app-ssr] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock-keyhole.mjs [app-ssr] (ecmascript) <export default as LockKeyhole>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.mjs [app-ssr] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/model.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/home.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/english.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/math.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/words.ts [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
function Insights({ d, today, p }) {
    const [span, S] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(7), logs = d.logs.filter((l)=>l.day >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(1 - span)), { days, streak, lv, xp, progress } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stats"])(d, today), weekly = days.filter((v)=>v >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(-6)).length, sum = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["summaries"])(logs), secs = logs.reduce((s, l)=>s + l.time, 0), counts = new Set(logs.map((l)=>l.day)).size;
    if (p === 10) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["levels"][lv],
                            " · ",
                            xp,
                            " XP"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                        value: (xp - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["thresholds"][lv]) * 100 / ((__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["thresholds"][lv + 1] || xp + 1) - __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["thresholds"][lv])
                    }, void 0, false, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 36,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Серия: ",
                            streak,
                            " дн. · Цель недели: ",
                            weekly,
                            " из 7 активных дней"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                children: "Все уровни"
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 46,
                                columnNumber: 13
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["levels"].map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        n,
                                        " · ",
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["thresholds"][i],
                                        " XP"
                                    ]
                                }, i, true, {
                                    fileName: "[project]/src/app/insights.tsx",
                                    lineNumber: 48,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 45,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 32,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid",
                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["awards"])(d).map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "panel flex " + (a.got ? "" : "locked"),
                        children: [
                            a.got ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                                color: "#ffb13b"
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 60,
                                columnNumber: 24
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2d$keyhole$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LockKeyhole$3e$__["LockKeyhole"], {}, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 60,
                                columnNumber: 53
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: a.name
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 61,
                                columnNumber: 15
                            }, this)
                        ]
                    }, a.name, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 56,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 54,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/insights.tsx",
        lineNumber: 31,
        columnNumber: 7
    }, this);
    const vals = [
        [
            "Дней занятий",
            counts
        ],
        [
            "Время",
            Math.floor(secs / 60) + " мин " + secs % 60 + " с"
        ],
        [
            "Заданий",
            logs.length
        ],
        [
            "Точность",
            logs.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(logs.filter((l)=>l.ok).length, logs.length) + "%" : "—"
        ],
        [
            "Слов на карточках",
            new Set(logs.filter((l)=>l.card !== undefined).map((l)=>l.card)).size
        ],
        [
            "Исправлено",
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["mistakes"])(logs).filter((e)=>e.n >= 3).length
        ],
        [
            "Время на ответ",
            logs.length ? Math.round(secs / logs.length) + " с" : "—"
        ],
        [
            "Получено XP",
            logs.reduce((s, l)=>s + (l.ok ? 10 : 2), 0)
        ]
    ], period = Math.min(span, Math.max(1, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gap"])(today, d.start) + 1)), len = Math.min(14, period), bins = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(len, (i)=>logs.filter((l)=>Math.floor((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["gap"])(today, l.day) * len / period) === len - i - 1)), max = Math.max(1, ...bins.map((a)=>a.length)), radar = [
        "Английский",
        "Алгебра",
        "Геометрия",
        "Словарь",
        "Чтение"
    ].map((n, i)=>{
        const rows = logs.filter((l)=>(l.q.s === 2 ? 3 : l.q.s === 0 ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["grammar"].includes(l.q.t) ? 0 : 4 : [
                11,
                12,
                22,
                23,
                24,
                25
            ].includes(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["topics"].indexOf(l.q.t)) ? 2 : 1) === i);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(rows.filter((l)=>l.ok).length, rows.length);
    }), points = (v)=>v.map((x, i)=>`${105 + x * 0.8 * Math.sin(i * 1.25664)},${105 - x * 0.8 * Math.cos(i * 1.25664)}`).join(" ");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wrap",
                children: [
                    1,
                    7,
                    30,
                    90,
                    365,
                    9999
                ].map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft " + (span === n ? "selected" : ""),
                        onClick: ()=>S(n),
                        children: [
                            "Сегодня",
                            "Неделя",
                            "Месяц",
                            "3 месяца",
                            "Год",
                            "Всё время"
                        ][i]
                    }, n, false, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 125,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 123,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid metrics",
                children: vals.map(([n, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "panel",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: n
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 137,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: v
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 138,
                                columnNumber: 13
                            }, this)
                        ]
                    }, n, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 136,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Активность сегодня"
                    }, void 0, false, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Rings"], {
                                progress: progress
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 145,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grow",
                                children: [
                                    "Серия: ",
                                    streak,
                                    " дн. · ",
                                    xp,
                                    " XP",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "Программа:",
                                            " ",
                                            (d.done.filter((k)=>!k.includes("challenge")).length / 18.25).toFixed(1),
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/insights.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                                        value: d.done.filter((k)=>!k.includes("challenge")).length / 18.25
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/insights.tsx",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 146,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            !logs.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "panel",
                children: "За этот период пока нет ответов. Заверши первое задание для построения графиков."
            }, void 0, false, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 164,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "panel",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Задания и точность"
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 171,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: [
                                    "Столбцы — задания, линия — доля верных ответов · ",
                                    period,
                                    " дн."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 172,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 340 115",
                                style: {
                                    width: "100%"
                                },
                                children: [
                                    bins.map((a, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].rect, {
                                            x: (i + 0.25) * 340 / len,
                                            width: 170 / len,
                                            rx: "4",
                                            animate: {
                                                height: 100 * a.length / max,
                                                y: 108 - 100 * a.length / max
                                            },
                                            fill: "#60a7fc66"
                                        }, i, false, {
                                            fileName: "[project]/src/app/insights.tsx",
                                            lineNumber: 177,
                                            columnNumber: 17
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].polyline, {
                                        initial: {
                                            pathLength: 0
                                        },
                                        animate: {
                                            pathLength: 1
                                        },
                                        fill: "none",
                                        stroke: "#2ac496",
                                        strokeWidth: "2",
                                        points: bins.map((a, i)=>`${(i + 0.5) * 340 / len},${108 - (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(a.filter((l)=>l.ok).length, a.length)}`).join(" ")
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/insights.tsx",
                                        lineNumber: 189,
                                        columnNumber: 15
                                    }, this),
                                    bins.map((a, i)=>a.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            cx: (i + 0.5) * 340 / len,
                                            cy: 108 - (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(a.filter((l)=>l.ok).length, a.length),
                                            r: "3",
                                            fill: "#2ac496"
                                        }, i, false, {
                                            fileName: "[project]/src/app/insights.tsx",
                                            lineNumber: 204,
                                            columnNumber: 19
                                        }, this) : null)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 175,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "heat",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(Math.min(365, span), (i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(1 - Math.min(365, span) + i)).map((v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        title: v,
                                        style: {
                                            background: days.includes(v) ? "#2ac496" : "var(--track)"
                                        }
                                    }, v, false, {
                                        fileName: "[project]/src/app/insights.tsx",
                                        lineNumber: 218,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 170,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "panel stack",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Карта знаний"
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 229,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 210 210",
                                height: "210",
                                children: [
                                    [
                                        100,
                                        75,
                                        50,
                                        25
                                    ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                            points: points(radar.map(()=>n)),
                                            stroke: "var(--muted)",
                                            fill: "none",
                                            opacity: ".35"
                                        }, n, false, {
                                            fileName: "[project]/src/app/insights.tsx",
                                            lineNumber: 232,
                                            columnNumber: 17
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                                        points: points(radar),
                                        stroke: "#2588ff",
                                        fill: "#2588ff55"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/insights.tsx",
                                        lineNumber: 240,
                                        columnNumber: 15
                                    }, this),
                                    [
                                        "Язык",
                                        "Алгебра",
                                        "Геом.",
                                        "Слова",
                                        "Чтение"
                                    ].map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: 105 + 87 * Math.sin(i * 1.2566),
                                            y: 107 - 87 * Math.cos(i * 1.2566),
                                            fontSize: "9",
                                            fill: "currentColor",
                                            textAnchor: "middle",
                                            children: n
                                        }, n, false, {
                                            fileName: "[project]/src/app/insights.tsx",
                                            lineNumber: 246,
                                            columnNumber: 17
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 230,
                                columnNumber: 13
                            }, this),
                            sum.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: [
                                                t.t,
                                                " · ",
                                                t.rate,
                                                "%"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/insights.tsx",
                                            lineNumber: 260,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: t.advice
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/insights.tsx",
                                            lineNumber: 263,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                                            value: t.rate,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["colors"][t.s]
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/insights.tsx",
                                            lineNumber: 264,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, t.t, true, {
                                    fileName: "[project]/src/app/insights.tsx",
                                    lineNumber: 259,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 228,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 169,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/insights.tsx",
        lineNumber: 122,
        columnNumber: 5
    }, this);
}
function Assistant({ d, set, begin, go, notice }) {
    const [available, enable] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), [online, O] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), [busy, wait] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        fetch("/api/tutor").then((r)=>r.json()).then((v)=>enable(v.enabled)).catch(()=>{});
    }, []);
    const [input, I] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(""), s = d.session, locked = s && [
        "speed",
        "diag",
        "test",
        "full",
        "break"
    ].includes(s.mode), base = locked ? null : s?.qs[s.i] || d.last, q = base || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(0), last = d.logs.findLast((l)=>l.q.p === q.p), choices = [
        "Объясни проще",
        "Переведи условие",
        "Дай подсказку",
        "Покажи решение по шагам",
        "Почему я ошибся?",
        "Дай похожую задачу",
        "Объясни на примере из жизни",
        "Проверь мои знания"
    ];
    async function ask(text) {
        const x = text.trim().toLowerCase();
        if (!x || busy) return;
        if (online) {
            wait(true);
            try {
                const res = await fetch("/api/tutor", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        prompt: `Уровень ${d.english}. ${q.p} Ответ: ${q.a}. Запрос: ${text}`
                    })
                });
                if (!res.ok) throw Error();
                const data = await res.json();
                set({
                    chat: [
                        ...d.chat,
                        [
                            text,
                            data.text
                        ]
                    ].slice(-40)
                });
                I("");
                return;
            } catch  {
                notice("Модель недоступна. Использую офлайн-режим");
                O(false);
            } finally{
                wait(false);
            }
        }
        const m = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["topics"].findIndex((t)=>x.includes(t.toLowerCase().slice(0, 6))), g = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["grammar"].findIndex((t)=>x.includes(t.toLowerCase())), target = m >= 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(m) : g >= 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(g) : q;
        let reply = "Я работаю по локальным правилам. Выбери действие, введи слово из словаря или название темы, например «Проценты».";
        if (/похож|проверь/.test(x)) {
            const j = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["topics"].indexOf(target.t), k = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["grammar"].indexOf(target.t);
            begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])("Практика Flow", (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(3, (i)=>j >= 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(j) : k >= 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(k, i + 1) : target.s === 2 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(i + 1) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["read"])(i + 1))));
            return;
        }
        if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"][x]) reply = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"][x];
        else if (/перев/.test(x)) reply = target.r;
        else if (/подсказ/.test(x)) reply = target.h;
        else if (/ошиб/.test(x)) reply = last && !last.ok ? `Ты выбрал «${last.x}». Верно: ${q.a}. ${q.e}` : "Для этого задания нет недавнего неверного ответа.";
        else if (/проще|пример|решени|шаг|объясн/.test(x) || m >= 0 || g >= 0) reply = target.h + "\n" + target.p + "\n" + target.e;
        set({
            chat: [
                ...d.chat,
                [
                    text,
                    reply
                ]
            ].slice(-40)
        });
        I("");
        setTimeout(()=>window.scrollTo({
                top: document.body.scrollHeight,
                behavior: "smooth"
            }), 50);
    }
    if (locked) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "panel stack",
        children: [
            "Во время теста подсказки отключены.",
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "primary",
                onClick: ()=>go(13),
                children: "Вернуться"
            }, void 0, false, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 373,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/insights.tsx",
        lineNumber: 371,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "aiCard flex",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "orb",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {}, void 0, false, {
                            fileName: "[project]/src/app/insights.tsx",
                            lineNumber: 382,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 381,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: online ? "Онлайн-модель" : "Офлайн-помощник"
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 385,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: online ? "Запрос и условие передаются модели" : "Локальные объяснения и тренажёр"
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 386,
                                columnNumber: 11
                            }, this),
                            available && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "text",
                                onClick: ()=>O(!online),
                                children: online ? "Работать локально" : "Подключить модель"
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 392,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 384,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 380,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    base ? "Текущее задание" : "Пример",
                                    " · ",
                                    q.t
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 400,
                                columnNumber: 11
                            }, this),
                            s && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "text",
                                onClick: ()=>go(13),
                                children: "К уроку"
                            }, void 0, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 404,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 399,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: q.p
                    }, void 0, false, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 409,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: choices.map((v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "soft",
                                onClick: ()=>ask(v),
                                children: v
                            }, v, false, {
                                fileName: "[project]/src/app/insights.tsx",
                                lineNumber: 412,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 410,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "text",
                        onClick: ()=>{
                            navigator.clipboard.writeText(`Объясни по-русски для уровня ${d.english}: ${q.t}. ${q.p} ${q.o.join(" / ")}. Мой ответ: ${last?.x || "нет"}`).then(()=>notice("Задание скопировано")).catch(()=>notice("Не удалось скопировать"));
                            window.open("https://chatgpt.com/", "_blank", "noopener");
                        },
                        children: "Скопировать задание и открыть ChatGPT ↗"
                    }, void 0, false, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 417,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 398,
                columnNumber: 7
            }, this),
            d.chat.map(([a, b], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "stack chat",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: a
                        }, void 0, false, {
                            fileName: "[project]/src/app/insights.tsx",
                            lineNumber: 434,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "panel",
                            children: b
                        }, void 0, false, {
                            fileName: "[project]/src/app/insights.tsx",
                            lineNumber: 435,
                            columnNumber: 11
                        }, this)
                    ]
                }, i, true, {
                    fileName: "[project]/src/app/insights.tsx",
                    lineNumber: 433,
                    columnNumber: 9
                }, this)),
            busy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "skeleton"
            }, void 0, false, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 438,
                columnNumber: 16
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "panel flex",
                onSubmit: (e)=>{
                    e.preventDefault();
                    ask(input);
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: "grow",
                        placeholder: "Тема, слово или вопрос",
                        value: input,
                        onChange: (e)=>I(e.target.value)
                    }, void 0, false, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 446,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "primary",
                        "aria-label": "Отправить",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                            size: 19
                        }, void 0, false, {
                            fileName: "[project]/src/app/insights.tsx",
                            lineNumber: 453,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/insights.tsx",
                        lineNumber: 452,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 439,
                columnNumber: 7
            }, this),
            !!d.chat.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "text",
                onClick: ()=>set({
                        chat: []
                    }),
                children: "Очистить историю"
            }, void 0, false, {
                fileName: "[project]/src/app/insights.tsx",
                lineNumber: 457,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/insights.tsx",
        lineNumber: 379,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/lesson.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Formula",
    ()=>Formula,
    "Lesson",
    ()=>Lesson,
    "Results",
    ()=>Results,
    "Tools",
    ()=>Tools,
    "celebrate",
    ()=>celebrate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion-async/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/calculator.mjs [app-ssr] (ecmascript) <export default as Calculator>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flag.mjs [app-ssr] (ecmascript) <export default as Flag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-2.mjs [app-ssr] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.mjs [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bookmark.mjs [app-ssr] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$katex$2f$dist$2f$katex$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/katex/dist/katex.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/canvas-confetti/dist/confetti.module.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/math.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/model.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/home.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/words.ts [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
function Formula({ text }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "formula",
        dangerouslySetInnerHTML: {
            __html: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$katex$2f$dist$2f$katex$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].renderToString(text, {
                throwOnError: false
            })
        }
    }, void 0, false, {
        fileName: "[project]/src/app/lesson.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
function celebrate() {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && document.body.dataset.motion !== "off") (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$canvas$2d$confetti$2f$dist$2f$confetti$2e$module$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        particleCount: 68,
        spread: 78,
        origin: {
            y: 0.68
        },
        disableForReducedMotion: true
    });
}
function Results({ r, begin, go }) {
    const rows = r.rows, correct = rows.filter((l)=>l.ok).length, diag = r.title === "Диагностика", summary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["summaries"])(diag ? rows.map((l, i)=>({
            ...l,
            q: {
                ...l.q,
                t: i < 8 ? "Грамматика" : i < 13 ? "Лексика" : i < 17 ? "Чтение" : i < 22 ? "Арифметика" : i < 27 ? "Алгебра" : "Геометрия"
            }
        })) : rows), wrong = rows.filter((l)=>!l.ok);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: [
                            r.title,
                            " • ",
                            r.day
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 97,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(correct, rows.length),
                            "% верно"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 100,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            correct,
                            " из ",
                            rows.length,
                            " заданий. Это учебная точность, не балл College Board."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    summary.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: t.t
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/lesson.tsx",
                                            lineNumber: 108,
                                            columnNumber: 15
                                        }, this),
                                        t.rate,
                                        "%"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/lesson.tsx",
                                    lineNumber: 107,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                                    value: t.rate,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["colors"][t.s]
                                }, void 0, false, {
                                    fileName: "[project]/src/app/lesson.tsx",
                                    lineNumber: 111,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, t.t, true, {
                            fileName: "[project]/src/app/lesson.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Сильные стороны:",
                            " ",
                            summary.filter((t)=>t.rate >= 80).map((t)=>t.t).join(", ") || "нужно больше практики",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 120,
                                columnNumber: 11
                            }, this),
                            "Повторить:",
                            " ",
                            summary.filter((t)=>t.rate < 80).map((t)=>t.t).join(", ") || "всё пройдено"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: [
                            wrong.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "primary",
                                onClick: ()=>begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])("Повторение", wrong.map((l)=>l.q))),
                                children: [
                                    "Начать с темы «",
                                    wrong[0].q.t,
                                    "»"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 129,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "soft",
                                onClick: ()=>go(1),
                                children: "Мой план"
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 143,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 96,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Разбор заданий"
            }, void 0, false, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 148,
                columnNumber: 7
            }, this),
            rows.map((l, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                    className: "panel",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                            children: [
                                l.ok ? "✓" : "×",
                                " ",
                                i + 1,
                                ". ",
                                l.q.t
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/lesson.tsx",
                            lineNumber: 151,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: l.q.p
                        }, void 0, false, {
                            fileName: "[project]/src/app/lesson.tsx",
                            lineNumber: 154,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "Твой ответ: ",
                                l.x,
                                " · Верно: ",
                                l.q.a
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/lesson.tsx",
                            lineNumber: 155,
                            columnNumber: 11
                        }, this),
                        l.q.e
                    ]
                }, i, true, {
                    fileName: "[project]/src/app/lesson.tsx",
                    lineNumber: 150,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/lesson.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
function Lesson(props) {
    const { d, set, go, modal, say, begin, notice, report, now } = props, s = d.session, { i, qs, x, mode, rows } = s, q = qs[i], test = [
        "full",
        "test",
        "speed"
    ].includes(mode), diag = mode === "diag", answer = x[i] || "", feedback = !test && !diag && rows[i], remaining = Math.max(0, Math.ceil((s.due - now) / 1000)), isBreak = mode === "break";
    const [help, H] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(""), [word, W] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(""), [demo, D] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    function change(v) {
        set({
            session: {
                ...s,
                ...v
            }
        });
    }
    function choose(a) {
        if (!feedback) {
            const copy = x.slice();
            copy[i] = a;
            change({
                x: copy
            });
        }
    }
    function advance(j) {
        H("");
        W("");
        change({
            i: j,
            hint: false,
            free: qs[j].s === 1 && (s.free || !!x[j] && !qs[j].o.includes(x[j]))
        });
    }
    function finish() {
        if (isBreak) {
            set({
                session: {
                    ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])(s.title, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["moduleSet"])(2, 22, false), "", "full", 35, 2),
                    rows
                }
            });
            return;
        }
        const current = test ? qs.map((_, j)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["entry"])(s, j)) : [], all = rows.concat(current);
        if (mode === "full" && s.m < 3) {
            const m = s.m + 1, hard = current.filter((l)=>l.ok).length >= 0.65 * current.length;
            const next = m === 2 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])(s.title, qs, "", "break", 10, 2) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])(s.title, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["moduleSet"])(m, m === 1 ? 27 : 22, hard), "", "full", m === 1 ? 32 : 35, m);
            set({
                session: {
                    ...next,
                    rows: all
                },
                logs: d.logs.concat(current.filter((l)=>l.x !== "—"))
            });
            return;
        }
        const r = {
            title: s.title,
            rows: all,
            day: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])()
        };
        set({
            session: null,
            logs: d.logs.concat(current.filter((l)=>l.x !== "—")),
            done: s.key ? Array.from(new Set([
                ...d.done,
                s.key
            ])) : d.done,
            reports: diag || test ? [
                r,
                ...d.reports
            ].slice(0, 20) : d.reports,
            last: q
        });
        report(r);
        if (all.some((l)=>l.ok)) celebrate();
    }
    function submit() {
        if (s.intro) {
            change({
                intro: false
            });
            return;
        }
        if (test || feedback) {
            if (i < qs.length - 1) advance(i + 1);
            else if (!test || confirm("Завершить модуль? Неотвеченные задания будут учтены как ошибки.")) finish();
            return;
        }
        if (!answer) return;
        const l = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["entry"])(s);
        if (d.sound && !diag) {
            try {
                const audio = new AudioContext(), osc = audio.createOscillator(), gain = audio.createGain();
                osc.frequency.value = l.ok ? 700 : 210;
                gain.gain.value = 0.045;
                osc.connect(gain).connect(audio.destination);
                osc.start();
                osc.stop(audio.currentTime + 0.16);
                osc.onended = ()=>audio.close();
            } catch  {}
        }
        const updated = [
            ...rows,
            l
        ];
        if (diag && i === qs.length - 1) {
            const r = {
                title: s.title,
                rows: updated,
                day: l.day
            };
            set({
                logs: d.logs.concat(l),
                session: null,
                reports: [
                    r,
                    ...d.reports
                ],
                last: q
            });
            report(r);
            return;
        }
        H("");
        W("");
        set({
            session: {
                ...s,
                rows: updated,
                i: diag ? i + 1 : i,
                hint: false
            },
            last: q,
            logs: d.logs.concat(l)
        });
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (s.due && remaining === 0) finish();
    }, [
        now,
        s.due
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const key = (e)=>{
            if (e.repeat || isBreak || document.querySelector(".shade")) return;
            if (e.key === "Enter" && e.target.tagName !== "BUTTON") {
                e.preventDefault();
                submit();
            } else if (!s.intro && /^[1-4]$/.test(e.key) && !s.free) choose(q.o[+e.key - 1]);
        };
        window.addEventListener("keydown", key);
        return ()=>window.removeEventListener("keydown", key);
    });
    if (isBreak) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "panel center stack",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: [
                    "Перерыв · ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["duration"])(remaining)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 309,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Отдохни перед математикой."
            }, void 0, false, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 310,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "primary",
                onClick: finish,
                children: "Перейти к математике"
            }, void 0, false, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 311,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/lesson.tsx",
        lineNumber: 308,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lesson stack",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>go(0),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                size: 17
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 320,
                                columnNumber: 11
                            }, this),
                            " Главная"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 319,
                        columnNumber: 9
                    }, this),
                    s.due > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        className: remaining < 120 ? "red" : "",
                        children: [
                            remaining < 120 ? "Мало времени · " : "",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["duration"])(remaining)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 323,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "round",
                        "aria-label": "Завершить занятие",
                        onClick: ()=>{
                            if (confirm("Закрыть занятие без продолжения? Уже проверенные ответы сохранятся.")) {
                                set({
                                    session: null
                                });
                                go(0);
                            }
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {}, void 0, false, {
                            fileName: "[project]/src/app/lesson.tsx",
                            lineNumber: 342,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 328,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 318,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: [
                                    s.title,
                                    mode === "full" ? " · " + (s.m < 2 ? "R&W" : "Math") + " " + (s.m % 2 + 1) : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 347,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: [
                                    i + 1,
                                    " / ",
                                    qs.length
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 353,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 346,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pct"])(i + Number(!!feedback), qs.length)
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 357,
                        columnNumber: 9
                    }, this),
                    s.intro ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: [
                                    "Коротко о теме • ",
                                    q.t
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 360,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: q.h
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 361,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "soft",
                                onClick: ()=>D(!demo),
                                children: demo ? "Скрыть пример" : "Посмотреть пример"
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 362,
                                columnNumber: 13
                            }, this),
                            demo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "note",
                                children: [
                                    q.p,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: q.e
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 368,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 366,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    qs.length,
                                    " заданий • Без ограничения времени"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 371,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "primary",
                                onClick: submit,
                                children: [
                                    "Начать практику ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 373,
                                        columnNumber: 31
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 372,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 359,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        className: "stack",
                        initial: {
                            opacity: 0,
                            x: 14
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: test ? "Вопрос " + (i + 1) : q.t + " · Уровень " + q.d
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 384,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex",
                                        children: [
                                            !test && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "round",
                                                onClick: ()=>say(q.p),
                                                "aria-label": "Озвучить",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                                                    size: 20
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/lesson.tsx",
                                                    lineNumber: 394,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/lesson.tsx",
                                                lineNumber: 389,
                                                columnNumber: 19
                                            }, this),
                                            q.s === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "soft",
                                                onClick: ()=>modal("calc"),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calculator$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Calculator$3e$__["Calculator"], {
                                                        size: 18
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/lesson.tsx",
                                                        lineNumber: 399,
                                                        columnNumber: 21
                                                    }, this),
                                                    " Формулы"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/lesson.tsx",
                                                lineNumber: 398,
                                                columnNumber: 19
                                            }, this),
                                            test && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "soft",
                                                onClick: ()=>change({
                                                        flags: s.flags.includes(i) ? s.flags.filter((j)=>j !== i) : [
                                                            ...s.flags,
                                                            i
                                                        ]
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__["Flag"], {
                                                        size: 16,
                                                        fill: s.flags.includes(i) ? "currentColor" : "none"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/lesson.tsx",
                                                        lineNumber: 413,
                                                        columnNumber: 21
                                                    }, this),
                                                    "Review"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/lesson.tsx",
                                                lineNumber: 403,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 387,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 383,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "prompt",
                                lang: "en",
                                children: test || diag ? q.p : q.p.split(/([a-zA-Z]+)/g).map((v, k)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"][v.toLowerCase()] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "term",
                                        onClick: ()=>W(v.toLowerCase()),
                                        children: v
                                    }, k, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 427,
                                        columnNumber: 23
                                    }, this) : v)
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 422,
                                columnNumber: 13
                            }, this),
                            word && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "note between",
                                children: [
                                    word,
                                    " — ",
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$words$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["glossary"][word],
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "soft",
                                        onClick: ()=>{
                                            set({
                                                saved: Array.from(new Set([
                                                    ...d.saved,
                                                    word
                                                ]))
                                            });
                                            notice("Сохранено в словаре");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"], {
                                                size: 17
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/lesson.tsx",
                                                lineNumber: 449,
                                                columnNumber: 19
                                            }, this),
                                            "В словарь"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 442,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 440,
                                columnNumber: 15
                            }, this),
                            q.f && !test && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Formula, {
                                text: q.f
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 453,
                                columnNumber: 30
                            }, this),
                            q.s === 1 && !diag && !feedback && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "text",
                                onClick: ()=>{
                                    const a = [
                                        ...x
                                    ];
                                    a[i] = "";
                                    change({
                                        free: !s.free,
                                        x: a
                                    });
                                },
                                children: s.free ? "Варианты ответа" : "Ввести число или дробь"
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 455,
                                columnNumber: 15
                            }, this),
                            q.s === 1 && s.free ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                placeholder: "Например, 0.5 или 1/2",
                                value: answer,
                                disabled: !!feedback,
                                onChange: (e)=>choose(e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 467,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "options",
                                children: [
                                    ...q.o,
                                    ...diag ? [
                                        "Не знаю"
                                    ] : []
                                ].map((o, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: !!feedback,
                                        className: feedback && o === q.a ? "right" : answer === o ? feedback ? "wrong" : "selected" : "",
                                        onClick: (e)=>{
                                            choose(o);
                                            e.currentTarget.blur();
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: j + 1
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/lesson.tsx",
                                                lineNumber: 493,
                                                columnNumber: 21
                                            }, this),
                                            o
                                        ]
                                    }, o, true, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 476,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 474,
                                columnNumber: 15
                            }, this),
                            !test && !diag && !feedback && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "wrap",
                                        children: [
                                            "Перевод",
                                            "Подсказка",
                                            "Объясни проще",
                                            "Flow AI"
                                        ].map((v, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "soft",
                                                onClick: ()=>{
                                                    if (j === 3) {
                                                        go(7);
                                                        return;
                                                    }
                                                    H(help === v ? "" : v);
                                                    change({
                                                        hint: true
                                                    });
                                                },
                                                children: help === v ? "Скрыть" : v
                                            }, v, false, {
                                                fileName: "[project]/src/app/lesson.tsx",
                                                lineNumber: 504,
                                                columnNumber: 23
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 501,
                                        columnNumber: 17
                                    }, this),
                                    help && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "note",
                                        children: help === "Перевод" ? q.r : help === "Подсказка" ? q.h : q.e
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 522,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 500,
                                columnNumber: 15
                            }, this),
                            feedback && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                initial: feedback.ok ? {
                                    scale: 0.94
                                } : {
                                    x: -5
                                },
                                animate: feedback.ok ? {
                                    scale: 1
                                } : {
                                    x: [
                                        -5,
                                        5,
                                        -3,
                                        3,
                                        0
                                    ]
                                },
                                className: "note " + (feedback.ok ? "right" : "wrong"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: [
                                            feedback.ok ? "Отлично! +10 XP" : "Попробуем ещё! +2 XP",
                                            " · Ответ: ",
                                            q.a
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 538,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: q.e
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 542,
                                        columnNumber: 17
                                    }, this),
                                    q.t === "Глагол to be" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "stack",
                                        style: {
                                            gap: 4,
                                            marginTop: 12
                                        },
                                        children: q.o.filter((o)=>o !== q.a).map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                        children: o
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/lesson.tsx",
                                                        lineNumber: 549,
                                                        columnNumber: 27
                                                    }, this),
                                                    " —",
                                                    " ",
                                                    {
                                                        am: "используется только с I (я).",
                                                        is: "нужен для he, she, it или одного предмета.",
                                                        are: "подходит для you, we, they и множественного числа.",
                                                        be: "начальная форма. Здесь нужна личная форма глагола."
                                                    }[o]
                                                ]
                                            }, o, true, {
                                                fileName: "[project]/src/app/lesson.tsx",
                                                lineNumber: 548,
                                                columnNumber: 25
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 544,
                                        columnNumber: 19
                                    }, this),
                                    !feedback.ok && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "text",
                                        onClick: ()=>go(7),
                                        children: "Я ничего не понимаю → Flow AI"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 565,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 533,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "wrap",
                                children: [
                                    test && i > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "soft",
                                        onClick: ()=>advance(i - 1),
                                        children: "Назад"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 573,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "primary grow",
                                        disabled: !test && !feedback && !answer,
                                        onClick: submit,
                                        children: [
                                            feedback || test || diag ? i === qs.length - 1 ? "Завершить" : "Далее" : "Проверить",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/lesson.tsx",
                                                lineNumber: 587,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/lesson.tsx",
                                        lineNumber: 577,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 571,
                                columnNumber: 13
                            }, this)
                        ]
                    }, i + "-" + s.m, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 377,
                        columnNumber: 11
                    }, this),
                    test && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: qs.map((_, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "num " + (i === j ? "selected" : x[j] ? "right" : ""),
                                onClick: ()=>advance(j),
                                children: [
                                    j + 1,
                                    s.flags.includes(j) ? " ⚑" : ""
                                ]
                            }, j, true, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 595,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 593,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 345,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/lesson.tsx",
        lineNumber: 317,
        columnNumber: 5
    }, this);
}
function Tools({ locked = false }) {
    const [x, X] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(""), [a, A] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(3), [b, B] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(5);
    function solve() {
        try {
            const parts = x.match(/\d*\.?\d+|[+*/-]/g) || [];
            if (parts.join("") !== x) throw Error();
            if (parts[0] === "-") parts.unshift("0");
            let total = 0, v = Number(parts[0]);
            for(let j = 1; j < parts.length; j += 2){
                const y = Number(parts[j + 1]);
                if (parts[j] === "*") v *= y;
                else if (parts[j] === "/") v /= y;
                else {
                    total += v;
                    v = parts[j] === "-" ? -y : y;
                }
            }
            X(isFinite(total + v) ? String(+(total + v).toFixed(9)) : "Ошибка");
        } catch  {
            X("Ошибка");
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stack",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Калькулятор"
            }, void 0, false, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 639,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                value: x,
                placeholder: "0",
                onChange: (e)=>X(e.target.value.replace(",", "."))
            }, void 0, false, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 640,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "keys",
                children: [
                    "789/456*123-0.=+".split("").map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "soft",
                            onClick: ()=>c === "=" ? solve() : X((x === "Ошибка" ? "" : x) + c),
                            children: c
                        }, c, false, {
                            fileName: "[project]/src/app/lesson.tsx",
                            lineNumber: 647,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>X(""),
                        children: "AC"
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 657,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>X(x.slice(0, -1)),
                        children: "⌫"
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 660,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>X(String(Number(x) ** 2)),
                        children: "x²"
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 663,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>X(String(Math.sqrt(Number(x)))),
                        children: "√"
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 666,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 645,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                        children: "Справочник формул"
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 674,
                        columnNumber: 9
                    }, this),
                    [
                        "S=ab,\\ P=2(a+b)",
                        "S_{△}=bh/2,\\ c^2=a^2+b^2",
                        "S=\\pi r^2,\\ C=2\\pi r",
                        "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
                        "\\sin A=\\frac{a}{c},\\ \\cos A=\\frac{b}{c}"
                    ].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Formula, {
                            text: t
                        }, t, false, {
                            fileName: "[project]/src/app/lesson.tsx",
                            lineNumber: 682,
                            columnNumber: 11
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 673,
                columnNumber: 7
            }, this),
            !locked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Математическая лаборатория"
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 687,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "a = ",
                            a,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "range",
                                min: "1",
                                max: "10",
                                value: a,
                                onChange: (e)=>A(+e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 690,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 688,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "b = ",
                            b,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "range",
                                min: "1",
                                max: "10",
                                value: b,
                                onChange: (e)=>B(+e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 700,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 698,
                        columnNumber: 11
                    }, this),
                    "Доля: ",
                    a,
                    "/10 = ",
                    a * 10,
                    "%",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                        value: a * 10
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 708,
                        columnNumber: 35
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Прямоугольник a × b · Площадь ",
                            a * b
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 709,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: a * 16,
                            height: b * 16,
                            background: "#3193ff66",
                            border: "2px solid var(--blue)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 710,
                        columnNumber: 11
                    }, this),
                    "Прямая y = ",
                    a,
                    "x + ",
                    b,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "-100 -100 200 200",
                        style: {
                            height: 210,
                            background: "var(--bg)"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M-100 0H100M0 -100V100",
                                stroke: "currentColor"
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 723,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                x1: -100,
                                x2: 100,
                                y1: 100 * a - 6 * b,
                                y2: -100 * a - 6 * b,
                                stroke: "#168aff",
                                strokeWidth: 2
                            }, void 0, false, {
                                fileName: "[project]/src/app/lesson.tsx",
                                lineNumber: 724,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 719,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "В Desmos введи y=ax+b и добавь ползунки. Меняй a для наклона, b для сдвига вверх."
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 733,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "https://www.desmos.com/calculator",
                        target: "_blank",
                        children: "Открыть Desmos ↗"
                    }, void 0, false, {
                        fileName: "[project]/src/app/lesson.tsx",
                        lineNumber: 737,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/lesson.tsx",
                lineNumber: 686,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/lesson.tsx",
        lineNumber: 638,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/math.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "correct",
    ()=>correct,
    "diagnostic",
    ()=>diagnostic,
    "list",
    ()=>list,
    "math",
    ()=>math,
    "moduleSet",
    ()=>moduleSet,
    "topics",
    ()=>topics
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/english.ts [app-ssr] (ecmascript)");
;
const topics = "Арифметика|Порядок действий|Отрицательные числа|Дроби|Десятичные дроби|Проценты|Пропорции|Степени|Корни|Переменные|Простые уравнения|Площадь|Периметр|Линейные уравнения|Неравенства|Системы уравнений|Функции|Среднее значение|Медиана|Вероятность|Квадратные уравнения|Многочлены|Окружности|Треугольники|Теорема Пифагора|Тригонометрия|Графики|Экспоненциальный рост|Текстовые задачи|Вершина параболы".split("|");
function math(i, d = 1, seed = Math.floor(Math.random() * 10000)) {
    const a = 2 + seed % (4 * d + 1), b = 2 + Math.floor(seed / 3) % (5 * d), c = a + b, n = a * b, u = 10 * a, v = 5 * b, z = a * a + b * b;
    const rows = [
        [
            `What is ${a} + ${b}?`,
            "Найди сумму.",
            c,
            "Сложение объединяет две группы.",
            `Есть ${a} яблок. Добавь ещё ${b}. Отсчитай ${b} шагов вправо от ${a}: получится ${c}.`,
            `${a}+${b}`
        ],
        [
            `Evaluate ${a} + ${b} × 3.`,
            "Вычисли выражение.",
            a + b * 3,
            "Сначала умножение, затем сложение.",
            `Три набора по ${b} дают ${3 * b}. Добавь ${a}.`,
            `${a}+${b}\\times 3`
        ],
        [
            `What is ${a} − ${c}?`,
            "Выполни вычитание.",
            -b,
            "Вычитая, двигайся влево от исходного числа.",
            `Из ${a} вычти ${a}: останется ноль. Ещё ${b} шагов влево дают −${b}.`,
            `${a}-${c}`
        ],
        [
            `What is 1/${2 * a} + 1/${2 * a}?`,
            "Сложи дроби.",
            1 / a,
            "При равных знаменателях складывай только числители.",
            `Два куска пирога из ${2 * a} — это 2/${2 * a}. Раздели верх и низ на 2: 1/${a}.`,
            `\\frac{1}{${2 * a}}+\\frac{1}{${2 * a}}`
        ],
        [
            `Add ${a / 10} and ${b / 10}.`,
            "Сложи десятичные числа.",
            c / 10,
            "Запиши обе величины в десятых долях.",
            `${a} десятых плюс ${b} десятых — ${c} десятых. Раздели на 10.`,
            `${a / 10}+${b / 10}`
        ],
        [
            `What is ${v}% of ${u}?`,
            "Найди процент от числа.",
            v * u / 100,
            "Процент — одна сотая целого. Умножь число на долю.",
            `Представь скидку ${v}% от цены ${u}. Один процент стоит ${u / 100}. Умножь на ${v}.`,
            `${u}\\cdot\\frac{${v}}{100}`
        ],
        [
            `If x/${n} = 1/${b}, what is x?`,
            "Найди неизвестное в пропорции.",
            a,
            "Умножь обе части на знаменатель под x.",
            `Раздели ${n} поровну на ${b} групп. Размер одной группы равен x.`,
            `\\frac{x}{${n}}=\\frac1{${b}}`
        ],
        [
            `What is ${a} squared?`,
            "Возведи в квадрат.",
            a * a,
            "Квадрат — произведение числа на себя.",
            `В квадрате ${a} рядов по ${a} клеток. Перемножь их.`,
            `${a}^2`
        ],
        [
            `Find the positive square root of ${n * n}.`,
            "Найди положительный квадратный корень.",
            n,
            "Корень отменяет возведение в квадрат.",
            `Ищи сторону квадрата площади ${n * n}. Проверка: ${n} × ${n} = ${n * n}.`,
            `\\sqrt{${n * n}}`
        ],
        [
            `If x = ${b}, find ${a}x + 1.`,
            "Подставь x.",
            n + 1,
            "Число рядом с буквой означает умножение.",
            `Замени x на ${b}. Получишь ${a} × ${b} = ${n}. Прибавь 1.`,
            `${a}x+1`
        ],
        [
            `If x + ${a} = ${c}, what is x?`,
            "Реши уравнение.",
            b,
            "Чтобы оставить x, вычти добавку с обеих сторон.",
            `После добавления ${a} монет стало ${c}. Изначально было ${c} − ${a}.`,
            `x+${a}=${c}`
        ],
        [
            `A rectangle measures ${a} by ${b}. What is its area?`,
            "Найди площадь прямоугольника.",
            n,
            "Площадь — число единичных квадратов внутри.",
            `В одном ряду ${a} клеток. Всего ${b} рядов. Умножь длину на ширину.`,
            `S=${a}\\times ${b}`
        ],
        [
            `A rectangle has sides ${a} and ${b}. Find its perimeter.`,
            "Найди периметр.",
            2 * c,
            "Периметр — сумма длин всех сторон.",
            `Пройди вокруг поля. Две стороны по ${a} и две по ${b}: удвой ${c}.`,
            `P=2(${a}+${b})`
        ],
        [
            `Solve for x: ${a}x − ${b} = ${n - b}.`,
            "Реши линейное уравнение.",
            b,
            "Отмени вычитание, затем дели на коэффициент.",
            `Верни ${b} на обе чаши весов: ${a}x = ${n}. Раздели на ${a}.`,
            `${a}x-${b}=${n - b}`
        ],
        [
            `What is the smallest integer x such that ${a}x > ${n}?`,
            "Найди наименьшее целое решение.",
            b + 1,
            "При делении на положительное число знак сохраняется.",
            `Дели на ${a}: x > ${b}. Возьми следующее целое число.`,
            `${a}x>${n}`
        ],
        [
            `If x + y = ${c} and x − y = ${a - b}, what is x?`,
            "Реши систему относительно x.",
            a,
            "Сложи уравнения, чтобы убрать y.",
            `При сложении y и −y исчезают. Остаётся 2x = ${2 * a}. Раздели на два.`,
            `x+y=${c},\\ x-y=${a - b}`
        ],
        [
            `If f(x) = ${a}x² − ${b}, find f(3).`,
            "Вычисли значение функции.",
            9 * a - b,
            "Функция — инструкция, по которой преобразуют входное число.",
            `На входе 3. Квадрат даёт 9. Умножь на ${a}, затем вычти ${b}.`,
            `f(x)=${a}x^2-${b}`
        ],
        [
            `Find the mean of ${a}, ${c}, and ${c + b}.`,
            "Найди среднее арифметическое.",
            c,
            "Сложи числа и раздели на их количество.",
            `Распредели ${3 * c} предметов на 3 равные группы.`,
            `\\bar x=\\frac{${3 * c}}3`
        ],
        [
            `Find the median of ${c + b}, ${a}, ${c}.`,
            "Найди медиану.",
            c,
            "Медиана — середина упорядоченного ряда.",
            `Расставь по росту: ${a}, ${c}, ${c + b}. Возьми центральное число.`,
            `x_1<x_2<x_3`
        ],
        [
            `A bag holds ${a} red and ${b} blue balls only. What is the probability of drawing red at random?`,
            "Какова вероятность вынуть красный шар?",
            a / c,
            "Дели число подходящих исходов на число всех равновероятных исходов.",
            `В мешке ${c} шаров. Подходят ${a}. Доля красных — ${a}/${c}.`,
            `P=\\frac{${a}}{${c}}`
        ],
        [
            `What is the larger root of x² − ${c + a}x + ${a * c} = 0?`,
            "Найди больший корень.",
            c,
            "Подбери два числа с нужной суммой и произведением.",
            `${a} + ${c} = ${a + c}, произведение ${a * c}. Разложение (x − ${a})(x − ${c}) = 0. Выбери большее.`,
            `x^2-${c + a}x+${a * c}=0`
        ],
        [
            `What is the coefficient of x in (x + ${a})(x + ${b})?`,
            "Найди коэффициент при x.",
            c,
            "При раскрытии скобок каждый член умножается на каждый.",
            `Линейные части: ${a}x и ${b}x. Сложи их коэффициенты.`,
            `(x+${a})(x+${b})`
        ],
        [
            `A circle has radius ${a}. Its area is kπ. Find k.`,
            "Найди множитель перед π в площади круга.",
            a * a,
            "Площадь круга равна π, умноженному на квадрат радиуса.",
            `Подставь радиус ${a}. После деления площади на π останется ${a} × ${a}.`,
            `S=\\pi r^2`
        ],
        [
            `A triangle has base ${2 * a} and corresponding height ${b}. Find its area.`,
            "Найди площадь треугольника.",
            n,
            "Треугольник занимает половину параллелограмма.",
            `Умножь основание ${2 * a} на высоту ${b}. Половина ${2 * n} — искомая площадь.`,
            `S=\\frac{bh}2`
        ],
        [
            `A right triangle has legs ${3 * a} and ${4 * a}. Find its hypotenuse.`,
            "Найди гипотенузу прямоугольного треугольника.",
            5 * a,
            "Квадрат гипотенузы равен сумме квадратов катетов.",
            `Сложи ${9 * a * a} и ${16 * a * a}. Извлеки корень из ${25 * a * a}.`,
            `c^2=a^2+b^2`
        ],
        [
            `In a right triangle, the side opposite θ is ${a} and the hypotenuse is ${c}. Find sin θ.`,
            "Найди синус по противолежащему катету и гипотенузе.",
            a / c,
            "Синус — доля противолежащего катета в гипотенузе.",
            `Раздели длину катета ${a} на длину наклонной стороны ${c}.`,
            `\\sin\\theta=\\frac{${a}}{${c}}`
        ],
        [
            `A line passes through (0, ${b}) and (${a}, ${n + b}). Find its slope.`,
            "Найди наклон прямой.",
            b,
            "Наклон — изменение высоты на один шаг вправо.",
            `Подъём ${n + b} − ${b} = ${n}. Шаг по горизонтали ${a}. Раздели подъём на шаг.`,
            `m=\\frac{y_2-y_1}{x_2-x_1}`
        ],
        [
            `A population of ${u} doubles every ${b} hours. How many are there after ${3 * b} hours?`,
            "Популяция удваивается через равные промежутки. Найди итог.",
            8 * u,
            "При каждом удвоении умножай на 2.",
            `За ${3 * b} часов проходят 3 периода: ${u} → ${2 * u} → ${4 * u} → ${8 * u}.`,
            `N=${u}\\cdot2^3`
        ],
        [
            `A taxi charges $${a} plus $${b} per mile. How many miles cost $${a + n}?`,
            "Сколько миль проехали с учётом платы за посадку?",
            a,
            "Убери постоянные расходы и раздели остаток на тариф.",
            `После вычета ${a} осталось ${n}. Каждая миля стоит ${b}.`,
            `C=${a}+${b}x`
        ],
        [
            `What is the minimum value of y = x² − ${2 * a}x + ${z}?`,
            "Найди минимум параболы.",
            b * b,
            "Выдели полный квадрат: он не меньше нуля.",
            `Получаем (x − ${a})² + ${b * b}. При x = ${a} квадрат равен нулю.`,
            `y=x^2-${2 * a}x+${z}`
        ]
    ];
    const [p, r, val, h, e, f] = rows[i], ans = +val.toFixed(5), step = val > 0 && val < 1 ? 0.11 : 1;
    const opts = [
        ans,
        ...[
            1,
            2,
            3
        ].map((j)=>+(ans + (val > 0.65 && val < 1 ? -1 : 1) * j * step).toFixed(5))
    ];
    if (val >= 3) {
        for(let j = 1; j <= seed % 4; j++)opts[j] = +(ans - j).toFixed(5);
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["make"])(1, topics[i], p, r, opts, h, e + " Ответ: " + ans + ".", d, f);
}
function correct(q, x) {
    if (q.s !== 1) return x === q.a;
    const s = x.trim().replace(",", ".");
    if (!/^-?(?:\d+\.?\d*|\.\d+)(?:\/\d+)?$/.test(s)) return false;
    const [a, b = 1] = s.split("/").map(Number);
    return Math.abs(a / b - Number(q.a)) < 0.00051;
}
const list = (n, fn)=>Array.from({
        length: n
    }, (_, i)=>fn(i));
const diagnostic = ()=>[
        ...list(8, (i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(i, i)),
        ...list(5, (i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(i * 4)),
        ...list(4, (i)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["read"])(i)),
        ...[
            0,
            1,
            2,
            3,
            5,
            9,
            10,
            13,
            14,
            15,
            11,
            12,
            23
        ].map((i)=>math(i))
    ];
function moduleSet(m, n, hard) {
    const start = Math.floor(Math.random() * 5);
    return list(n, (i)=>m >= 2 ? math((i * 7 + (hard ? 13 : 0) + start) % 30, hard ? 3 : 2) : i % 3 === 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["read"])((i / 3 + (m ? 10 : 0)) % 20) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])((i + (hard ? 9 : 0)) % 16, Math.floor(i / 16) + m * 2 + start));
}
}),
"[project]/src/app/model.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "awards",
    ()=>awards,
    "date",
    ()=>date,
    "defaults",
    ()=>defaults,
    "duration",
    ()=>duration,
    "entry",
    ()=>entry,
    "exam",
    ()=>exam,
    "gap",
    ()=>gap,
    "levels",
    ()=>levels,
    "mistakes",
    ()=>mistakes,
    "pct",
    ()=>pct,
    "plan",
    ()=>plan,
    "planNames",
    ()=>planNames,
    "restore",
    ()=>restore,
    "session",
    ()=>session,
    "stages",
    ()=>stages,
    "stats",
    ()=>stats,
    "summaries",
    ()=>summaries,
    "thresholds",
    ()=>thresholds
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/english.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/math.ts [app-ssr] (ecmascript)");
;
;
function date(offset = 0, from = new Date()) {
    const d = new Date(from);
    d.setDate(d.getDate() + offset);
    return [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0")
    ].join("-");
}
const gap = (a, b)=>Math.round((Date.parse(a) - Date.parse(b)) / 86400000);
const pct = (a, b)=>b ? Math.round(100 * a / b) : 0;
const levels = "Beginner Explorer Learner Builder Thinker Analyst Scholar Expert Master SAT-Legend".split(" "), thresholds = [
    0,
    500,
    1500,
    3000,
    5000,
    8000,
    12000,
    18000,
    25000,
    35000
];
const stages = [
    "Foundation",
    "Development",
    "SAT Mode",
    "Mastery"
];
const defaults = {
    name: "Алекс",
    avatar: "",
    goal: 1400,
    exam: date(365),
    start: date(),
    minutes: 40,
    count: 5,
    english: "A1–A2",
    math: "Начальный",
    theme: "Светлая",
    sound: false,
    voice: true,
    motion: true,
    notify: false,
    size: 16,
    setup: false,
    logs: [],
    done: [],
    stars: [],
    saved: [],
    cards: {},
    chat: [],
    session: null,
    last: null,
    reports: []
};
function session(title, qs, key = "", mode = "", minutes = 0, m = 0) {
    return {
        title,
        qs,
        key,
        i: 0,
        x: [],
        rows: [],
        flags: [],
        due: minutes ? Date.now() + minutes * 60000 : 0,
        mode,
        m,
        intro: !mode,
        hint: false,
        elapsed: [],
        free: false
    };
}
function exam(n, m = 0) {
    return session(n === 134 ? "Digital SAT" : n === 32 ? "Reading & Writing" : n === 35 ? "Mathematics" : `Тест • ${n} мин`, n >= 32 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["moduleSet"])(m, m === 2 ? 22 : 27, false) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(n, (i)=>i % 2 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(i % 24) : i % 4 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["read"])(i % 20) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(i % 16, i)), "", n === 134 ? "full" : "test", n === 134 ? 32 : n, m);
}
function entry(s, i = s.i) {
    const q = s.qs[i], x = s.x[i] || "—";
    return {
        q,
        x,
        day: date(),
        ok: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["correct"])(q, x),
        hint: s.hint,
        time: s.elapsed[i] || 1
    };
}
function summaries(logs) {
    const map = new Map();
    for (const l of logs){
        const a = map.get(l.q.t) || [];
        a.push(l);
        map.set(l.q.t, a);
    }
    return Array.from(map, ([t, rows])=>{
        const recent = rows.slice(-15), n = recent.length, rate = pct(recent.filter((r)=>r.ok).length, n), cost = recent.filter((r)=>r.hint || r.time > 90 * r.q.d).length / n;
        const advice = n < 3 ? "Ещё несколько заданий" : rate < 40 ? "Вернуться к основам" : rate < 60 ? "Теория и простая практика" : rate < 80 ? "Закрепление" : rate < 90 ? "Повысить сложность" : "Проверка следующего уровня";
        return {
            t,
            n,
            rate,
            advice,
            d: n < 3 ? 0 : rate < 60 ? 1 : rate < 80 || cost > 0.4 ? 2 : 3,
            s: rows[0].q.s
        };
    }).sort((a, b)=>a.rate - b.rate);
}
function mistakes(logs) {
    const map = new Map();
    for (const l of logs){
        const id = l.q.t + l.q.p, old = map.get(id);
        if (!l.ok) map.set(id, {
            l,
            n: 0,
            count: (old?.count || 0) + 1,
            next: l.day
        });
        else if (old) map.set(id, {
            ...old,
            n: old.n + 1,
            count: old.count + 1,
            next: date(old.n ? 7 : 1, new Date(l.day + "T12:00"))
        });
    }
    return [
        ...map.values()
    ].reverse();
}
function stats(data, today) {
    const logs = data.logs, days = Array.from(new Set(logs.map((l)=>l.day))), day = Math.min(365, Math.max(1, gap(today, data.start) + 1)), todayLogs = logs.filter((l)=>l.day === today), xp = logs.reduce((a, l)=>a + (l.ok ? 10 : 2), 0), lv = thresholds.filter((v)=>v <= xp).length - 1;
    let streak = 0;
    const start = days.includes(today) ? 0 : 1;
    while(days.includes(date(-start - streak)))streak++;
    const progress = [
        0,
        1,
        2
    ].map((s)=>Math.min(100, pct(todayLogs.filter((l)=>l.q.s === s).length, [
            8,
            5,
            data.count
        ][s])));
    return {
        day,
        days,
        xp,
        lv,
        streak,
        progress,
        todayLogs
    };
}
const planNames = [
    "English Foundations",
    "Mathematics",
    "Vocabulary",
    "Reading",
    "Review"
];
function plan(day, data) {
    const k = day - 1, stage = Math.min(3, Math.floor(k / 90)), m = stage === 0 ? k % 13 : stage === 1 ? 13 + k % 9 : stage === 2 ? 20 + k % 10 : k * 7 % 30, g = stage === 0 ? k % 8 : 8 + k % 8, history = summaries(data.logs), weak = history.find((t)=>t.n >= 3 && t.rate < 60), base = mistakes(data.logs).filter((e)=>e.n < 3 && e.next <= date()), diff = history.find((t)=>t.t === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["topics"][m])?.d || Math.min(3, 1 + stage + (data.math === "Продвинутый" ? 1 : 0)), ri = stage * 5 + k % 5;
    const titles = [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["grammar"][g],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["topics"][m],
        `${data.count} слов на сегодня`,
        [
            "Простые тексты",
            "Главная мысль",
            "Анализ текста",
            "Выводы и аргументы"
        ][stage],
        weak?.t || "Повторение изученного"
    ];
    return {
        stage,
        titles,
        get: (i)=>[
                ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(5, (j)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(g, j + k)),
                ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(5, (j)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(m, diff, day * 71 + j * 13)),
                ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(data.count, (j)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(k * data.count + j)),
                ()=>[
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["read"])(ri),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["read"])(stage * 5 + (k + 1) % 5)
                    ],
                ()=>[
                        ...base.slice(0, 3).map((e)=>e.l.q),
                        ...weak?.t === "Проценты" ? [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(3),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(5)
                        ] : [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["eng"])(Math.max(0, g - 1), day),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["math"])(Math.max(0, m - 1), diff),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["vocab"])(Math.max(0, k - 1) * data.count)
                        ]
                    ]
            ][i]()
    };
}
function awards(d) {
    const { days, streak } = stats(d, date()), logs = d.logs;
    let run = 0, best = 0;
    for (const l of logs){
        run = l.ok ? run + 1 : 0;
        best = Math.max(best, run);
    }
    return [
        "Первый шаг",
        "Первый верный ответ",
        "Неделя подряд",
        "30 дней занятий",
        "100 заданий",
        "1000 заданий",
        "100 слов",
        "10 верных подряд",
        "Первый экзамен",
        "Мастер алгебры • 50",
        "Мастер грамматики • 50",
        "365 дней подготовки"
    ].map((name, i)=>({
            name,
            got: [
                logs.length > 0,
                logs.some((l)=>l.ok),
                days.some((a)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["list"])(7, (j)=>days.includes(date(-j, new Date(a + "T12:00")))).every(Boolean)),
                days.length >= 30,
                logs.length >= 100,
                logs.length >= 1000,
                Object.keys(d.cards).length >= 100,
                best >= 10,
                d.reports.some((r)=>r.title !== "Диагностика"),
                logs.filter((l)=>l.ok && [
                        9,
                        10,
                        13,
                        14,
                        15,
                        20,
                        21
                    ].includes(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["topics"].indexOf(l.q.t))).length >= 50,
                logs.filter((l)=>l.ok && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$english$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["grammar"].includes(l.q.t)).length >= 50,
                days.length >= 365
            ][i]
        }));
}
function restore(raw) {
    const v = JSON.parse(raw);
    if (!v || ![
        "logs",
        "done",
        "stars",
        "saved",
        "chat",
        "reports"
    ].every((k)=>Array.isArray(v[k])) || !v.logs.every((l)=>l.q && typeof l.q.p === "string" && typeof l.ok === "boolean") || !v.start || typeof v.name !== "string" || !v.cards || !(v.count >= 1 && v.count <= 30) || v.session && !v.session.qs?.[v.session.i]) throw Error();
    const question = (q)=>q && typeof q.p === "string" && typeof q.a === "string" && typeof q.t === "string" && Array.isArray(q.o) && q.o.every((x)=>typeof x === "string") && [
            0,
            1,
            2
        ].includes(q.s);
    const valid = (l)=>question(l.q) && typeof l.x === "string" && typeof l.day === "string" && typeof l.ok === "boolean" && Number.isFinite(l.time);
    if (!v.logs.every(valid) || !v.done.every((x)=>typeof x === "string") || !v.chat.every((a)=>Array.isArray(a) && a.length === 2 && a.every((x)=>typeof x === "string")) || !v.reports.every((r)=>typeof r.title === "string" && Array.isArray(r.rows) && r.rows.every(valid)) || !Number.isFinite(Date.parse(v.start)) || !Number.isFinite(Date.parse(v.exam)) || !Number.isInteger(v.count) || v.session && (![
        "rows",
        "flags",
        "qs",
        "elapsed",
        "x"
    ].every((k)=>Array.isArray(v.session[k])) || !v.session.qs.every(question) || !v.session.rows.every(valid))) throw Error();
    for (const [k, x] of Object.entries(defaults)){
        if (x !== null && typeof x !== "object" && k in v && typeof v[k] !== typeof x) throw Error();
    }
    return {
        ...defaults,
        ...v
    };
}
const duration = (sec)=>`${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
}),
"[project]/src/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion-async/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/model.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/home.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lesson$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/lesson.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$settings$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/settings.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/storage.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$deck$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/deck.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$course$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/course.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$insights$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/insights.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
function Page() {
    const [d, update] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaults"]), [ready, R] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), [p, P] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0), [sheet, modal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(""), [msg, N] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(""), [now, clock] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0), [result, B] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null), [deckDay, V] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0), [dark, A] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false), timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0), tick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0), [invalid, bad] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(), s = d.session, active = p === 13 && !!s, focus = active && s.mode && s.mode !== "diag", isDark = d.theme === "Тёмная" || d.theme === "Автоматическая" && dark;
    function notice(x) {
        N(x);
        clearTimeout(timer.current);
        timer.current = window.setTimeout(()=>N(""), 3000);
    }
    function set(v) {
        update((old)=>({
                ...old,
                ...v
            }));
        if (v.start) bad(false);
    }
    function go(i) {
        P(i);
        modal("");
        if (i === 4) V(0);
        window.scrollTo(0, 0);
        tick.current = Date.now();
    }
    function begin(next) {
        if (s && !confirm("Текущее занятие не завершено. Начать новое вместо него?")) return;
        clock(Date.now());
        set({
            session: next
        });
        go(13);
    }
    function start(day, i) {
        const key = day + "-" + i;
        if (s?.key === key) {
            go(13);
            return;
        }
        if (i === 2) {
            go(4);
            V(day);
            return;
        }
        begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["planNames"][i], (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["plan"])(day, d).get(i), key));
    }
    function say(text) {
        if (!d.voice) return notice("Включи озвучивание в настройках");
        if (!window.speechSynthesis) return notice("Браузер не поддерживает речь");
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text.replace("____", " blank "));
        u.lang = "en-US";
        u.rate = 0.84;
        u.onerror = (e)=>{
            if (e.error !== "interrupted") notice("Голос недоступен на устройстве");
        };
        speechSynthesis.speak(u);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadLocal"])().then((v)=>{
            if (v) {
                update(v);
                if (v.session) P(13);
                else if (v.notify && !v.logs.some((l)=>l.day === (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])())) notice("Сегодня ещё нет занятий. Начнём?");
            }
        }).catch(()=>bad(true)).finally(()=>{
            clock(Date.now());
            R(true);
        });
        const mq = matchMedia("(prefers-color-scheme: dark)"), handle = ()=>A(mq.matches);
        handle();
        mq.addEventListener("change", handle);
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const key = (e)=>{
            if (e.key === "Escape") modal("");
        };
        window.addEventListener("keydown", key);
        return ()=>{
            mq.removeEventListener("change", handle);
            window.removeEventListener("keydown", key);
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!ready || invalid) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveLocal"])(d).catch(()=>notice("Не удалось сохранить. Экспортируй данные в JSON."));
    }, [
        d,
        ready,
        invalid
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        document.body.dataset.theme = isDark ? "dark" : "light";
        document.body.dataset.motion = d.motion ? "on" : "off";
        document.documentElement.style.fontSize = d.size + "px";
    }, [
        isDark,
        d.motion,
        d.size
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!ready) return;
        tick.current = Date.now();
        function step() {
            const t = Date.now();
            clock(t);
            if (!active && s?.due && t >= s.due) go(13);
            if (active && s && !s.intro && s.mode !== "break" && (!s.rows[s.i] || s.due) && !document.hidden && t - tick.current >= 950) {
                const delta = Math.min(5, Math.round((t - tick.current) / 1000));
                tick.current = t;
                update((old)=>{
                    if (!old.session) return old;
                    const elapsed = old.session.elapsed.slice();
                    elapsed[old.session.i] = (elapsed[old.session.i] || 0) + delta;
                    return {
                        ...old,
                        session: {
                            ...old.session,
                            elapsed
                        }
                    };
                });
            }
        }
        const id = setInterval(step, s ? 1000 : 15000);
        document.addEventListener("visibilitychange", step);
        return ()=>{
            clearInterval(id);
            document.removeEventListener("visibilitychange", step);
        };
    }, [
        active,
        ready,
        s?.i,
        s?.intro,
        s?.rows.length,
        s?.due
    ]);
    if (!ready) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "splash",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Logo"], {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 181,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "skeleton"
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 182,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 180,
        columnNumber: 7
    }, this);
    const props = {
        d,
        set,
        go,
        modal,
        start,
        today,
        notice,
        begin,
        say,
        report: (r)=>{
            B(r);
            go(14);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$MotionConfig$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MotionConfig"], {
        reducedMotion: d.motion ? "user" : "always",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "shell " + (focus ? "focus" : ""),
                children: [
                    !focus && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Nav"], {
                                ...props,
                                p: p
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 205,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Nav"], {
                                ...props,
                                p: p,
                                mobile: true
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 206,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 204,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        children: [
                            p < 13 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Header"], {
                                ...props,
                                p: p
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 210,
                                columnNumber: 22
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                className: "stack page",
                                initial: {
                                    opacity: 0,
                                    y: 10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.26
                                },
                                children: [
                                    invalid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "note wrong",
                                        children: "Хранилище недоступно или копия повреждена. Восстанови данные в настройках."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 219,
                                        columnNumber: 15
                                    }, this),
                                    s && !active && p !== 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "soft",
                                        onClick: ()=>go(13),
                                        children: [
                                            "Продолжить · ",
                                            s.title
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 225,
                                        columnNumber: 15
                                    }, this),
                                    p === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Home"], {
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 230,
                                        columnNumber: 15
                                    }, this) : p === 4 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$deck$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Deck"], {
                                        ...props,
                                        day: deckDay || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stats"])(d, today).day
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 232,
                                        columnNumber: 15
                                    }, this) : p === 7 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$insights$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Assistant"], {
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 234,
                                        columnNumber: 15
                                    }, this) : p === 9 || p === 10 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$insights$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Insights"], {
                                        ...props,
                                        p: p
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 236,
                                        columnNumber: 15
                                    }, this) : p === 12 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$settings$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Settings"], {
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 238,
                                        columnNumber: 15
                                    }, this) : active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lesson$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Lesson"], {
                                        ...props,
                                        now: now
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 240,
                                        columnNumber: 15
                                    }, this) : p === 14 && result ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lesson$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Results"], {
                                        r: result,
                                        begin: begin,
                                        go: go
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 242,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$course$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Course"], {
                                        ...props,
                                        p: p
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 244,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, p, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: sheet && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "shade",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    onClick: ()=>modal(""),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        role: "dialog",
                        "aria-modal": "true",
                        className: "sheet stack",
                        initial: {
                            y: 55,
                            scale: 0.97
                        },
                        animate: {
                            y: 0,
                            scale: 1
                        },
                        exit: {
                            y: 55,
                            opacity: 0
                        },
                        transition: {
                            type: "spring",
                            stiffness: 330,
                            damping: 30
                        },
                        onClick: (e)=>e.stopPropagation(),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "round close",
                                "aria-label": "Закрыть",
                                onClick: ()=>modal(""),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 18
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 273,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 268,
                                columnNumber: 15
                            }, this),
                            sheet === "menu" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Nav"], {
                                ...props,
                                p: p
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 276,
                                columnNumber: 17
                            }, this) : sheet === "intro" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$settings$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Settings"], {
                                ...props,
                                intro: true
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 278,
                                columnNumber: 17
                            }, this) : sheet === "calc" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$lesson$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tools"], {
                                locked: !!s?.due
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 280,
                                columnNumber: 17
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "Уведомления"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 283,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["stats"])(d, today).todayLogs.length ? "Прогресс за сегодня сохранён." : "Твой план на сегодня готов."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 284,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "primary",
                                        onClick: ()=>modal("intro"),
                                        children: "Настроить SAT Flow"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 289,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "soft",
                                        onClick: ()=>go(12),
                                        children: "Настройки и напоминания"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 292,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 282,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 258,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 251,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 249,
                columnNumber: 7
            }, this),
            msg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "status",
                className: "toast",
                children: msg
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 302,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 201,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/settings.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Settings",
    ()=>Settings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion-async/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/home.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/math.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/model.ts [app-ssr] (ecmascript)");
;
;
;
;
;
;
function Settings(props) {
    const { d, set, modal, notice, intro, begin, go } = props, [step, S] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const fields = [
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "welcome center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$home$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Logo"], {}, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 12,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: [
                        "Маленькие шаги.",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/src/app/settings.tsx",
                            lineNumber: 15,
                            columnNumber: 9
                        }, this),
                        "Большие результаты."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 13,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                    children: "Small steps. Big results."
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 18,
                    columnNumber: 7
                }, this)
            ]
        }, "intro", true, {
            fileName: "[project]/src/app/settings.tsx",
            lineNumber: 11,
            columnNumber: 5
        }, this),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            children: [
                "Как тебя зовут?",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    maxLength: 24,
                    value: d.name,
                    onChange: (e)=>set({
                            name: e.target.value
                        })
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 22,
                    columnNumber: 7
                }, this)
            ]
        }, "name", true, {
            fileName: "[project]/src/app/settings.tsx",
            lineNumber: 20,
            columnNumber: 5
        }, this),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            children: [
                "Цель SAT",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: d.goal
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 29,
                    columnNumber: 15
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "range",
                    min: 400,
                    max: 1600,
                    step: 10,
                    value: d.goal,
                    onChange: (e)=>set({
                            goal: +e.target.value
                        })
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 30,
                    columnNumber: 7
                }, this)
            ]
        }, "goal", true, {
            fileName: "[project]/src/app/settings.tsx",
            lineNumber: 28,
            columnNumber: 5
        }, this),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            children: [
                "Уровень английского",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    value: d.english,
                    onChange: (e)=>set({
                            english: e.target.value
                        }),
                    children: [
                        "A1–A2",
                        "B1",
                        "B2",
                        "C1–C2"
                    ].map((v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            children: v
                        }, v, false, {
                            fileName: "[project]/src/app/settings.tsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 41,
                    columnNumber: 7
                }, this)
            ]
        }, "eng", true, {
            fileName: "[project]/src/app/settings.tsx",
            lineNumber: 39,
            columnNumber: 5
        }, this),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            children: [
                "Уровень математики",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    value: d.math,
                    onChange: (e)=>set({
                            math: e.target.value
                        }),
                    children: [
                        "Начальный",
                        "Средний",
                        "Продвинутый"
                    ].map((v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            children: v
                        }, v, false, {
                            fileName: "[project]/src/app/settings.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 52,
                    columnNumber: 7
                }, this)
            ]
        }, "math", true, {
            fileName: "[project]/src/app/settings.tsx",
            lineNumber: 50,
            columnNumber: 5
        }, this),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            children: [
                "Дата экзамена",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "date",
                    min: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(),
                    value: d.exam,
                    onChange: (e)=>{
                        if (e.target.value) set({
                            exam: e.target.value
                        });
                    }
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 60,
                    columnNumber: 7
                }, this)
            ]
        }, "exam", true, {
            fileName: "[project]/src/app/settings.tsx",
            lineNumber: 58,
            columnNumber: 5
        }, this),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
            children: [
                "Занятия каждый день · ",
                d.minutes,
                " мин",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "range",
                    min: 15,
                    max: 90,
                    step: 5,
                    value: d.minutes,
                    onChange: (e)=>set({
                            minutes: +e.target.value
                        })
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 71,
                    columnNumber: 7
                }, this)
            ]
        }, "minutes", true, {
            fileName: "[project]/src/app/settings.tsx",
            lineNumber: 69,
            columnNumber: 5
        }, this),
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "stack",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Начальная диагностика"
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 81,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "30 вопросов по английскому и математике. Если ответ незнаком, выбери «Не знаю»."
                }, void 0, false, {
                    fileName: "[project]/src/app/settings.tsx",
                    lineNumber: 82,
                    columnNumber: 7
                }, this)
            ]
        }, "diag", true, {
            fileName: "[project]/src/app/settings.tsx",
            lineNumber: 80,
            columnNumber: 5
        }, this)
    ];
    function diag() {
        set({
            setup: true
        });
        begin((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["session"])("Диагностика", (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$math$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["diagnostic"])(), "", "diag"));
    }
    if (intro) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stack",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                children: [
                    step + 1,
                    " / 8"
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/settings.tsx",
                lineNumber: 95,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2d$async$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                initial: {
                    opacity: 0,
                    x: 18
                },
                animate: {
                    opacity: 1,
                    x: 0
                },
                children: fields[step]
            }, step, false, {
                fileName: "[project]/src/app/settings.tsx",
                lineNumber: 96,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "primary",
                onClick: ()=>step === 7 ? diag() : S(step + 1),
                children: !step ? "Начать" : step === 7 ? "Пройти диагностику" : "Далее"
            }, void 0, false, {
                fileName: "[project]/src/app/settings.tsx",
                lineNumber: 103,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "between",
                children: [
                    step > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "text",
                        onClick: ()=>S(step - 1),
                        children: "Назад"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 111,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "text",
                        onClick: ()=>{
                            set({
                                setup: true
                            });
                            modal("");
                        },
                        children: "Пропустить"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/settings.tsx",
                lineNumber: 109,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/settings.tsx",
        lineNumber: 94,
        columnNumber: 7
    }, this);
    function load(raw) {
        try {
            const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["restore"])(raw);
            if (confirm("Заменить текущие данные?")) {
                set(next);
                notice("Данные восстановлены");
                go(0);
            }
        } catch  {
            notice("Не удалось прочитать копию SAT Flow");
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Профиль"
                            }, void 0, false, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 143,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                className: "avatar",
                                src: d.avatar || "/me.webp",
                                alt: ""
                            }, void 0, false, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 144,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Аватар",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "file",
                                accept: "image/*",
                                onChange: (e)=>{
                                    const f = e.target.files?.[0];
                                    if (!f) return;
                                    const img = new Image();
                                    img.onload = ()=>{
                                        const c = document.createElement("canvas");
                                        c.width = c.height = 200;
                                        const n = Math.min(img.width, img.height);
                                        c.getContext("2d")?.drawImage(img, (img.width - n) / 2, (img.height - n) / 2, n, n, 0, 0, 200, 200);
                                        set({
                                            avatar: c.toDataURL("image/jpeg", 0.8)
                                        });
                                        URL.revokeObjectURL(img.src);
                                    };
                                    img.onerror = ()=>notice("Выбери изображение");
                                    img.src = URL.createObjectURL(f);
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    fields.slice(1, -1),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Слов в день · ",
                            d.count,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "range",
                                min: 1,
                                max: 30,
                                value: d.count,
                                onChange: (e)=>set({
                                        count: +e.target.value
                                    })
                            }, void 0, false, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 181,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 179,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>modal("intro"),
                        children: "Знакомство с SAT Flow"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 189,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: diag,
                        children: "Пройти диагностику"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 192,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/settings.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Интерфейс"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Тема",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: d.theme,
                                onChange: (e)=>set({
                                        theme: e.target.value
                                    }),
                                children: [
                                    "Светлая",
                                    "Тёмная",
                                    "Автоматическая"
                                ].map((v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        children: v
                                    }, v, false, {
                                        fileName: "[project]/src/app/settings.tsx",
                                        lineNumber: 205,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 200,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 198,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Размер текста · ",
                            d.size,
                            " px",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "range",
                                min: 14,
                                max: 20,
                                value: d.size,
                                onChange: (e)=>set({
                                        size: +e.target.value
                                    })
                            }, void 0, false, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 211,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, this),
                    [
                        "sound",
                        "motion",
                        "voice",
                        "notify"
                    ].map((k, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "between",
                            children: [
                                [
                                    "Звуки",
                                    "Анимации",
                                    "Озвучивание",
                                    "Напоминания в приложении"
                                ][i],
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "checkbox",
                                    checked: d[k],
                                    onChange: (e)=>set({
                                            [k]: e.target.checked
                                        })
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings.tsx",
                                    lineNumber: 226,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, k, true, {
                            fileName: "[project]/src/app/settings.tsx",
                            lineNumber: 220,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(()=>notice("Полный экран недоступен")) || notice("Используй установку на экран «Домой»"),
                        children: "Полноэкранный режим"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                children: "Установить приложение"
                            }, void 0, false, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 247,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "iPhone: открой сайт в Safari → Поделиться → На экран «Домой». В Chrome или Edge выбери установку приложения в меню браузера. Для автономной работы сначала открой приложение с интернетом."
                            }, void 0, false, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 248,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: [
                                    "Иллюстрация приветствия:",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        target: "_blank",
                                        href: "https://github.com/twitter/twemoji",
                                        children: "Twemoji, Twitter"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/settings.tsx",
                                        lineNumber: 255,
                                        columnNumber: 13
                                    }, this),
                                    " ",
                                    "·",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        target: "_blank",
                                        href: "https://creativecommons.org/licenses/by/4.0/",
                                        children: "CC BY 4.0"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/settings.tsx",
                                        lineNumber: 259,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 253,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 246,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/settings.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "panel stack",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Данные на этом устройстве"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 269,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>{
                            const a = document.createElement("a");
                            a.href = URL.createObjectURL(new Blob([
                                JSON.stringify(d)
                            ], {
                                type: "application/json"
                            }));
                            a.download = "SAT-Flow-" + (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])() + ".json";
                            a.click();
                            setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
                        },
                        children: "Экспорт JSON"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 270,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Импорт JSON",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "file",
                                accept: ".json",
                                onChange: async (e)=>{
                                    const f = e.target.files?.[0];
                                    if (f) load(await f.text());
                                    e.target.value = "";
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/settings.tsx",
                                lineNumber: 286,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 284,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>{
                            try {
                                localStorage.setItem("flow-backup", JSON.stringify(d));
                                notice("Резервная копия создана");
                            } catch  {
                                notice("Недостаточно места. Экспортируй JSON.");
                            }
                        },
                        children: "Создать резервную копию"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 296,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "soft",
                        onClick: ()=>load(localStorage.getItem("flow-backup") || ""),
                        children: "Восстановить из копии"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 309,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "red",
                        onClick: ()=>{
                            if (confirm("Сбросить профиль и весь прогресс? Резервная копия останется.")) {
                                set({
                                    ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaults"],
                                    start: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(),
                                    exam: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["date"])(365)
                                });
                                go(0);
                            }
                        },
                        children: "Сбросить прогресс"
                    }, void 0, false, {
                        fileName: "[project]/src/app/settings.tsx",
                        lineNumber: 315,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/settings.tsx",
                lineNumber: 268,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/settings.tsx",
        lineNumber: 140,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/storage.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "loadLocal",
    ()=>loadLocal,
    "saveLocal",
    ()=>saveLocal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/model.ts [app-ssr] (ecmascript)");
;
const key = "satflow";
let database = null;
function db() {
    return database ??= new Promise((resolve, reject)=>{
        const req = indexedDB.open("satflow-progress", 1);
        req.onupgradeneeded = ()=>req.result.createObjectStore("snapshots");
        req.onsuccess = ()=>resolve(req.result);
        req.onerror = ()=>reject(req.error);
    });
}
async function loadLocal() {
    const raw = localStorage.getItem(key);
    if (raw !== "indexed") return raw ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["restore"])(raw) : null;
    const conn = await db();
    const json = await new Promise((resolve, reject)=>{
        const r = conn.transaction("snapshots").objectStore("snapshots").get(key);
        r.onsuccess = ()=>resolve(r.result);
        r.onerror = ()=>reject(r.error);
    });
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$model$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["restore"])(json);
}
let large = false;
async function saveLocal(d) {
    const raw = JSON.stringify(d);
    if (!large && raw.length < 1800000) {
        try {
            localStorage.setItem(key, raw);
            return;
        } catch  {
            large = true;
        }
    }
    large = true;
    const conn = await db();
    await new Promise((resolve, reject)=>{
        const tx = conn.transaction("snapshots", "readwrite");
        tx.objectStore("snapshots").put(raw, key);
        tx.oncomplete = ()=>resolve();
        tx.onabort = ()=>reject(tx.error);
    });
    localStorage.setItem(key, "indexed");
}
}),
"[project]/src/app/words.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "glossary",
    ()=>glossary,
    "groups",
    ()=>groups,
    "words",
    ()=>words
]);
const groups = [
    "Базовый английский",
    "Школа",
    "Математика",
    "Академическая лексика",
    "Наука",
    "Связующие слова",
    "SAT Vocabulary"
];
const words = `book|книга|Open the book.|Открой книгу.
learn|учиться|I learn every day.|Я учусь каждый день.
small|маленький|My dog is small.|Моя собака маленькая.
friend|друг|Sam is my friend.|Сэм — мой друг.
read|читать|We read together.|Мы читаем вместе.
write|писать|Write your name.|Напиши своё имя.
today|сегодня|It is warm today.|Сегодня тепло.
work|работать|We work at home.|Мы работаем дома.
city|город|This city is old.|Этот город старый.
house|дом|The house is blue.|Дом синий.
water|вода|I need water.|Мне нужна вода.
time|время|We have time.|У нас есть время.
find|найти|Find the key.|Найди ключ.
start|начинать|Start here.|Начни здесь.
help|помогать|Cats help us relax.|Кошки помогают нам расслабиться.
lesson|урок|The lesson starts at ten.|Урок начинается в десять.
teacher|учитель|Our teacher is kind.|Наш учитель добрый.
answer|ответ|Check your answer.|Проверь ответ.
question|вопрос|Ask a question.|Задай вопрос.
student|ученик|Each student has a pen.|У каждого ученика есть ручка.
class|класс|Our class is busy.|Наш класс занят.
test|тест|The test was easy.|Тест был простым.
rule|правило|Remember this rule.|Запомни это правило.
example|пример|Give an example.|Приведи пример.
practice|практика|Practice takes time.|Практика требует времени.
library|библиотека|The library is quiet.|В библиотеке тихо.
page|страница|Turn the page.|Переверни страницу.
word|слово|Repeat the word.|Повтори слово.
sentence|предложение|Finish the sentence.|Закончи предложение.
subject|предмет|Math is my favorite subject.|Математика — мой любимый предмет.
sum|сумма|The sum is six.|Сумма равна шести.
difference|разность|Find the difference.|Найди разность.
product|произведение|The product of two and five is ten.|Произведение двух и пяти равно десяти.
value|значение|Find the value of x.|Найди значение x.
fraction|дробь|Write it as a fraction.|Запиши это в виде дроби.
area|площадь|Calculate the area.|Вычисли площадь.
angle|угол|Draw a right angle.|Начерти прямой угол.
triangle|треугольник|A triangle has three sides.|У треугольника три стороны.
circle|окружность|Draw a circle.|Начерти окружность.
radius|радиус|The radius is five.|Радиус равен пяти.
equal|равный|The sides are equal.|Стороны равны.
mean|среднее|Compute the mean.|Вычисли среднее.
equation|уравнение|Solve the equation.|Реши уравнение.
integer|целое число|Seven is an integer.|Семь — целое число.
square|квадрат|Draw a square.|Начерти квадрат.
evidence|доказательства|We need evidence.|Нам нужны доказательства.
claim|утверждение|Support your claim.|Подкрепи своё утверждение.
source|источник|Name the source.|Назови источник.
analyze|анализировать|Analyze the text.|Проанализируй текст.
compare|сравнивать|Compare the results.|Сравни результаты.
method|метод|This method works.|Этот метод работает.
result|результат|The result surprised us.|Результат нас удивил.
conclusion|вывод|Draw a conclusion.|Сделай вывод.
reason|причина|What is the reason?|В чём причина?
argue|утверждать|They argue that costs will rise.|Они утверждают, что затраты вырастут.
research|исследование|Research takes years.|На исследования уходят годы.
topic|тема|Choose a topic.|Выбери тему.
explain|объяснить|Explain your choice.|Объясни свой выбор.
define|определять|Define this term.|Дай определение термину.
context|контекст|Consider the context.|Учитывай контекст.
cell|клетка|A cell can divide.|Клетка может делиться.
species|вид|This species is rare.|Этот вид редкий.
energy|энергия|Plants need energy.|Растениям нужна энергия.
light|свет|Light travels fast.|Свет движется быстро.
soil|почва|The soil is wet.|Почва влажная.
sample|образец|Take a sample.|Возьми образец.
growth|рост|Heat affects growth.|Тепло влияет на рост.
measure|измерять|Measure the length.|Измерь длину.
observe|наблюдать|Observe the birds.|Наблюдай за птицами.
theory|теория|Test the theory.|Проверь теорию.
climate|климат|The climate is changing.|Климат меняется.
planet|планета|Earth is a planet.|Земля — планета.
data|данные|Collect more data.|Собери больше данных.
experiment|эксперимент|Repeat the experiment.|Повтори эксперимент.
pressure|давление|Pressure increases.|Давление растёт.
however|однако|However, it was late.|Однако было поздно.
therefore|следовательно|Therefore, we agree.|Следовательно, мы согласны.
because|потому что|I ran because I was late.|Я бежал, потому что опаздывал.
although|хотя|Although it rained, we walked.|Хотя шёл дождь, мы гуляли.
instead|вместо этого|Instead, try tea.|Вместо этого попробуй чай.
moreover|более того|Moreover, it is free.|Более того, это бесплатно.
thus|таким образом|Thus, we saved time.|Таким образом, мы сэкономили время.
unless|если не|Stay unless it rains.|Останься, если не пойдёт дождь.
while|в то время как|Read while I cook.|Читай, пока я готовлю.
likewise|аналогично|Likewise, prices rose.|Аналогично выросли цены.
otherwise|иначе|Hurry; otherwise, we will be late.|Поторопись, иначе мы опоздаем.
finally|наконец|Finally, we arrived.|Наконец мы приехали.
then|затем|Then add salt.|Затем добавь соль.
despite|несмотря на|Despite the cold, we ran.|Несмотря на холод, мы бегали.
whereas|тогда как|I run, whereas he swims.|Я бегаю, тогда как он плавает.
infer|делать вывод|What can we infer?|Какой вывод можно сделать?
ambiguous|неоднозначный|The message was ambiguous.|Сообщение было неоднозначным.
precise|точный|Be precise.|Будь точен.
subtle|едва заметный|The shift was subtle.|Изменение было едва заметным.
consistent|последовательный|Her logic is consistent.|Её логика последовательна.
undermine|подрывать|Errors undermine trust.|Ошибки подрывают доверие.
plausible|правдоподобный|It sounds plausible.|Это звучит правдоподобно.
relevant|уместный|Include relevant details.|Включи уместные детали.
scarce|дефицитный|Water is scarce.|Воды мало.
convey|передавать|Colors convey emotion.|Цвета передают эмоции.
assess|оценивать|Assess the risks.|Оцени риски.
refute|опровергать|Facts refute the claim.|Факты опровергают утверждение.
retain|сохранять|Walls retain heat.|Стены сохраняют тепло.
novel|новаторский|Try a novel approach.|Попробуй новый подход.
expand|расширять|Expand your vocabulary.|Расширяй свой словарь.`.split("\n").map((line, i)=>{
    const [word, ru, en, tr] = line.split("|");
    return {
        word,
        ru,
        en,
        tr,
        group: groups[Math.floor(i / 15)]
    };
});
const glossary = {
    ...Object.fromEntries(words.map((w)=>[
            w.word,
            w.ru
        ])),
    i: "я",
    we: "мы",
    you: "ты / вы",
    he: "он",
    she: "она",
    it: "оно / это",
    they: "они",
    am: "есть (я)",
    is: "есть",
    are: "есть (мн. число / ты)",
    a: "неопределённый артикль",
    an: "неопределённый артикль",
    the: "определённый артикль",
    my: "мой",
    this: "это / этот",
    here: "здесь",
    happy: "счастливый",
    ready: "готов",
    at: "в / у",
    home: "дома",
    in: "в",
    school: "школа",
    new: "новый",
    and: "и",
    on: "на",
    to: "к",
    of: "из",
    has: "имеет",
    with: "с",
    what: "что / какой",
    for: "для",
    was: "был",
    can: "может",
    day: "день",
    every: "каждый",
    like: "нравиться",
    likes: "нравится",
    music: "музыка",
    birds: "птицы",
    dog: "собака",
    cat: "кот",
    go: "идти",
    play: "играть",
    open: "открыть",
    name: "имя",
    warm: "тепло",
    old: "старый",
    blue: "синий",
    need: "нуждаться",
    have: "иметь",
    together: "вместе",
    key: "ключ",
    your: "твой"
};
}),
];

//# sourceMappingURL=src_app_1f_-ozdfqdua7._.js.map