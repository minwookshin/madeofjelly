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
import { JellyPrompt } from "madeofjelly";
function PromptVariables({
  onChange
}) {
  const [v, set] = React.useState(["feedback", "bullets"]);
  return /* @__PURE__ */ jsxs("div", { className: "juPromptVariables stackJ", children: [
    /* @__PURE__ */ jsx("style", { children: `
.juPromptVariables{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juPromptVariables,.juPromptVariables *{box-sizing:border-box}
.juPromptVariables :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juPromptVariables button,.juPromptVariables .jr{display:flex;gap:7px;align-items:center}
.juPromptVariables button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juPromptVariables button:hover{background-color:var(--fog)}
.juPromptVariables button:active{scale:.91 .85;transition-duration:.09s}
.juPromptVariables button:disabled{opacity:.45;cursor:default}
.juPromptVariables :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juPromptVariables .roundJ{flex:none;width:36px;height:36px;padding:0}
.juPromptVariables .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juPromptVariables .softJ{background:var(--fog)}
.juPromptVariables .mutedJ{opacity:.63;font-size:12px}
.juPromptVariables .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juPromptVariables.stackJ{flex-direction:column;align-items:stretch}
.juPromptVariables .popJ{animation:PromptVariablespop .46s both}
@keyframes PromptVariablespop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juPromptVariables label{background:#977aff22;color:#845be8;padding:4px 9px;position:relative;border-radius:15px;white-space:nowrap}.juPromptVariables label:last-of-type{background:#22ca9126;color:#12956b}.juPromptVariables select{position:absolute;width:100%;height:100%;inset:0;opacity:0;cursor:pointer}.juPromptVariables label:focus-within{outline:2px solid currentColor}.juPromptVariables label span{display:inline-block}.juPromptVariables .sentence{line-height:2.5;text-wrap:balance}
.juPromptVariables button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juPromptVariables button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juPromptVariables button:disabled{scale:1}
.juPromptVariables button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juPromptVariables button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juPromptVariables .jr>svg,.juPromptVariables button>svg{flex-shrink:0}
.juPromptVariables label{display:inline-block;line-height:1.36;transition:transform .38s var(--give)}.juPromptVariables label:hover{transform:translateY(-2px) rotate(-2deg)}.juPromptVariables label:active{transform:scale(.95,.86)}.juPromptVariables .sentence{line-height:2.45;font-size:13.5px}
@media(prefers-reduced-motion:reduce){.juPromptVariables,.juPromptVariables *,.juPromptVariables *::after,.juPromptVariables *::before{transition:none!important;animation:none!important}}` }),
    /* @__PURE__ */ jsxs("div", { className: "jr", children: [
      /* @__PURE__ */ jsx(JellyPrompt, { size: 22 }),
      "Prompt"
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "sentence", children: [
      "Summarize",
      " ",
      v.map((x, i) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
        i ? " as " : "",
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { className: "popJ", children: x }, x),
          /* @__PURE__ */ jsx(
            "select",
            {
              "aria-label": i ? "Format" : "Input",
              value: x,
              onChange: (e) => {
                const next = v.map((s, j) => i === j ? e.target.value : s);
                set(next);
                onChange?.("Summarize " + next[0] + " as " + next[1]);
              },
              children: (i ? ["bullets", "a table", "a memo"] : ["feedback", "notes", "the call"]).map((o) => /* @__PURE__ */ jsx("option", { children: o }, o))
            }
          )
        ] })
      ] }, i)),
      "."
    ] })
  ] });
}
export {
  PromptVariables
};
