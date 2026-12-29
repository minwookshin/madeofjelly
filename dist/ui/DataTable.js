/*
MIT License

Copyright (c) 2026 Minwook Shin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
"use client";
import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
import { JellyChevron } from "madeofjelly";
function DataTable({
  rows = [
    ["Design", 42],
    ["Product", 28],
    ["Platform", 65]
  ],
  onSort
}) {
  const [col, pick] = React.useState(0), [asc, flip] = React.useState(true);
  const sorted = [...rows].sort(
    (a, b) => (asc ? 1 : -1) * (col ? a[1] - b[1] : a[0].localeCompare(b[0]))
  );
  const host = React.useRef(null);
  React.useEffect(() => {
    host.current?.querySelectorAll("th button").forEach((el) => el.removeAttribute("aria-pressed"));
  });
  return /* @__PURE__ */ jsxs("div", { ref: host, className: "juDataTable", children: [
    /* @__PURE__ */ jsx("style", { children: `
.juDataTable{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juDataTable,.juDataTable *{box-sizing:border-box}
.juDataTable :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juDataTable button,.juDataTable .jr{display:flex;gap:7px;align-items:center}
.juDataTable button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juDataTable button:hover{background-color:var(--fog)}
.juDataTable button:active{scale:.91 .85;transition-duration:.09s}
.juDataTable button:disabled{opacity:.45;cursor:default}
.juDataTable :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juDataTable .roundJ{flex:none;width:36px;height:36px;padding:0}
.juDataTable .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juDataTable .softJ{background:var(--fog)}
.juDataTable .mutedJ{opacity:.63;font-size:12px}
.juDataTable .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juDataTable.stackJ{flex-direction:column;align-items:stretch}
.juDataTable .popJ{animation:DataTablepop .46s both}
@keyframes DataTablepop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juDataTable{padding:9px;max-height:202px;overflow:auto;align-items:flex-start}.juDataTable table{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}.juDataTable td{padding:8px 10px;border-top:1px solid #9494a726}.juDataTable td:last-child{text-align:right}.juDataTable th:last-child button{margin-left:auto}.juDataTable th{opacity:.72}
.juDataTable button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juDataTable button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juDataTable button:disabled{scale:1}
.juDataTable button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juDataTable button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juDataTable .jr>svg,.juDataTable button>svg{flex-shrink:0}
.juDataTable table{table-layout:fixed}.juDataTable td{overflow-wrap:anywhere}.juDataTable th button{gap:6px}.juDataTable tbody tr{transition:background .2s}.juDataTable tbody tr:hover{background:var(--fog)}
@media(prefers-reduced-motion:reduce){.juDataTable,.juDataTable *,.juDataTable *::after,.juDataTable *::before{transition:none!important;animation:none!important}}` }),
    /* @__PURE__ */ jsxs("table", { children: [
      /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", { children: ["Team", "Seats"].map((x, i) => /* @__PURE__ */ jsx(
        "th",
        {
          "aria-sort": col !== i ? "none" : asc ? "ascending" : "descending",
          children: /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                let next = col !== i || !asc;
                pick(i);
                flip(next);
                onSort?.(i, next);
              },
              children: [
                x,
                i === col && /* @__PURE__ */ jsx(
                  JellyChevron,
                  {
                    trigger: "manual",
                    size: 14,
                    style: { rotate: asc ? "180deg" : "0deg" }
                  }
                )
              ]
            }
          )
        },
        x
      )) }) }),
      /* @__PURE__ */ jsx("tbody", { children: sorted.map(([x, v], i) => /* @__PURE__ */ jsxs(
        "tr",
        {
          className: "popJ",
          style: { animationDelay: Math.min(i, 5) * 34 + "ms" },
          children: [
            /* @__PURE__ */ jsx("td", { children: x }),
            /* @__PURE__ */ jsx("td", { children: v })
          ]
        },
        i
      )) }, col + String(asc))
    ] })
  ] });
}
export {
  DataTable
};
