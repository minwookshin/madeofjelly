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
import { JellyEdit, JellyReply, JellyUndo } from "madeofjelly";
function AIRewriteToolbar({
  initial = "We\u2019re ready to launch.",
  rewrite
}) {
  const [text, set] = React.useState(initial), [busy, wait] = React.useState(false), [error, fail] = React.useState(false);
  async function run(i, mode) {
    wait(true);
    fail(false);
    try {
      set(
        rewrite ? await rewrite(text, mode) : ["Ready.", "Let\u2019s ship it!"][i]
      );
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "juAIRewriteToolbar stackJ", children: [
    /* @__PURE__ */ jsx("style", { children: `
.juAIRewriteToolbar{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juAIRewriteToolbar,.juAIRewriteToolbar *{box-sizing:border-box}
.juAIRewriteToolbar :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juAIRewriteToolbar button,.juAIRewriteToolbar .jr{display:flex;gap:7px;align-items:center}
.juAIRewriteToolbar button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juAIRewriteToolbar button:hover{background-color:var(--fog)}
.juAIRewriteToolbar button:active{scale:.91 .85;transition-duration:.09s}
.juAIRewriteToolbar button:disabled{opacity:.45;cursor:default}
.juAIRewriteToolbar :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juAIRewriteToolbar .roundJ{flex:none;width:36px;height:36px;padding:0}
.juAIRewriteToolbar .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juAIRewriteToolbar .softJ{background:var(--fog)}
.juAIRewriteToolbar .mutedJ{opacity:.63;font-size:12px}
.juAIRewriteToolbar .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juAIRewriteToolbar.stackJ{flex-direction:column;align-items:stretch}
.juAIRewriteToolbar .popJ{animation:AIRewriteToolbarpop .46s both}
@keyframes AIRewriteToolbarpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juAIRewriteToolbar .popJ{padding:6px 3px;overflow-wrap:anywhere}.juAIRewriteToolbar button{font-size:13px;padding:0 7px}.juAIRewriteToolbar .jr{flex-wrap:wrap;gap:4px;justify-content:space-between}
.juAIRewriteToolbar button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juAIRewriteToolbar button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juAIRewriteToolbar button:disabled{scale:1}
.juAIRewriteToolbar button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juAIRewriteToolbar button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juAIRewriteToolbar .jr>svg,.juAIRewriteToolbar button>svg{flex-shrink:0}
.juAIRewriteToolbar button{gap:5px;white-space:nowrap}.juAIRewriteToolbar .jr{gap:6px}.juAIRewriteToolbar .popJ{min-height:32px}.juAIRewriteToolbar button.roundJ{padding:0}
@media(prefers-reduced-motion:reduce){.juAIRewriteToolbar,.juAIRewriteToolbar *,.juAIRewriteToolbar *::after,.juAIRewriteToolbar *::before{transition:none!important;animation:none!important}}` }),
    /* @__PURE__ */ jsx("div", { className: "popJ", "aria-live": "polite", children: busy ? "Rewriting\u2026" : error ? "Couldn\u2019t rewrite. Try again." : text }, text),
    /* @__PURE__ */ jsxs("div", { className: "jr", children: [
      ["Shorter", "Casual"].map((x, i) => /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          className: "softJ",
          disabled: busy,
          onClick: () => run(i, x),
          children: [
            i ? /* @__PURE__ */ jsx(JellyReply, { size: 17 }) : /* @__PURE__ */ jsx(JellyEdit, { size: 17 }),
            x
          ]
        },
        x
      )),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          disabled: busy || text === initial && !error,
          className: "roundJ",
          "aria-label": "Reset",
          onClick: () => {
            set(initial);
            fail(false);
          },
          children: /* @__PURE__ */ jsx(JellyUndo, { size: 18 })
        }
      )
    ] })
  ] });
}
export {
  AIRewriteToolbar
};
