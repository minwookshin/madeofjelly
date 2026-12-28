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
import { JellyCheckpoint, JellyRestore, JellyCheck } from "madeofjelly";
function Checkpoint({
  label,
  onRestore
}) {
  const [phase, set] = React.useState("idle");
  async function restore() {
    set("busy");
    try {
      await onRestore();
      set("done");
    } catch {
      set("error");
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "juCheckpoint", children: [
    /* @__PURE__ */ jsx("style", { dangerouslySetInnerHTML: { __html: `
.juCheckpoint{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juCheckpoint,.juCheckpoint *{box-sizing:border-box}
.juCheckpoint button,.juCheckpoint input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juCheckpoint button,.juCheckpoint .jxRow{display:flex;align-items:center;gap:8px}
.juCheckpoint button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juCheckpoint button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juCheckpoint button:disabled{cursor:default;opacity:.56}
.juCheckpoint button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juCheckpoint .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juCheckpoint .jxSoft{background:var(--softFill)}
.juCheckpoint .jxDark{background:var(--pulp);color:var(--milk)}
.juCheckpoint .jxSoft:hover{background:#9393a125}
.juCheckpoint .jxIcon{padding:0;width:34px;flex:none}
.juCheckpoint .jxIn{animation:CheckpointIn .51s both}
.juCheckpoint .jxEnd{margin-left:auto}
.juCheckpoint .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juCheckpoint small{font-size:12px;opacity:.66;font-weight:500}
@keyframes CheckpointIn{0%{opacity:0;filter:blur(4px);transform:translateY(3px) scale(1.045,.70)}36%{opacity:1;filter:none;transform:translateY(-1px) scale(.985,1.085)}65%{transform:scale(1.012,.975)}88%{transform:scale(.999,1.007)}100%{transform:none}}

.juCheckpoint .jxFace{padding:6px;max-width:100%;width:176px;display:grid;justify-items:center;transition:width .42s var(--give)}.juCheckpoint .jxFace[data-state=done]{width:135px}.juCheckpoint .jxFace:is([data-state=busy],[data-state=confirm],[data-state=error]){width:208px}
.juCheckpoint .jxFace{grid-template-columns:minmax(0,1fr);padding:5px}
.juCheckpoint .jxRow{display:grid;width:100%;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:4px}
.juCheckpoint .jxRow button{width:100%;padding:0;gap:6px;height:36px;white-space:nowrap}
.juCheckpoint .jxRow button:not(.jxDark):hover{background:var(--softFill)}
.juCheckpoint .jxDark:hover .back{rotate:-18deg}
.juCheckpoint .back{transition:rotate .36s var(--give)}
.juCheckpoint .mark{padding:0 6px;min-height:36px;white-space:nowrap;max-width:100%}
.juCheckpoint .mark:hover>span:first-child{transform:rotate(-14deg)}
.juCheckpoint .mark>span{transition:transform .34s var(--give)}
.juCheckpoint .back{animation:Checkpointback .55s var(--give);display:flex}
@keyframes Checkpointback{from{transform:rotate(170deg) scale(.7)}}

@media(prefers-reduced-motion:reduce){.juCheckpoint,.juCheckpoint *,.juCheckpoint *::before,.juCheckpoint *::after{animation:none!important;transition:none!important}}
` } }),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "jxFace",
        "data-state": phase,
        onKeyDown: (e) => {
          if (e.key === "Escape" && phase !== "busy") set("idle");
        },
        children: phase === "idle" || phase === "done" ? /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            className: "mark jxIn",
            onClick: () => set(phase === "done" ? "idle" : "confirm"),
            children: [
              phase === "done" ? /* @__PURE__ */ jsx(JellyCheck, { size: 21 }) : /* @__PURE__ */ jsx(JellyCheckpoint, { size: 21 }),
              /* @__PURE__ */ jsx("span", { className: "jxCut", children: phase === "done" ? "Restored" : label })
            ]
          },
          phase
        ) : /* @__PURE__ */ jsxs("div", { className: "jxRow jxIn", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              disabled: phase === "busy",
              onClick: () => set("idle"),
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "jxDark",
              disabled: phase === "busy",
              onClick: restore,
              children: [
                /* @__PURE__ */ jsx("span", { className: "back", children: /* @__PURE__ */ jsx(JellyRestore, { size: 18 }) }),
                phase === "busy" ? "Restoring" : phase === "error" ? "Retry" : "Restore"
              ]
            }
          )
        ] })
      }
    )
  ] });
}
export {
  Checkpoint
};
