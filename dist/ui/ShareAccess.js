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
import {
  JellyLock,
  JellyLink,
  JellyCheck,
  JellyCopy,
  JellyGlobe
} from "madeofjelly";
function ShareAccess({
  url,
  initial = "private",
  onSave
}) {
  const [mode, set] = React.useState(initial), [open, expand] = React.useState(false), [busy, save] = React.useState(false), [copied, mark] = React.useState(false), [error, fail] = React.useState("");
  const host = React.useRef(null), trigger = React.useRef(null);
  const timer = React.useRef(
    void 0
  );
  React.useEffect(() => () => clearTimeout(timer.current), []);
  React.useEffect(() => {
    if (!open) return;
    function away(e) {
      if (!host.current?.contains(e.target)) expand(false);
    }
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  async function choose(next) {
    if (busy) return;
    fail("");
    mark(false);
    if (next !== mode) {
      save(true);
      try {
        await onSave(next);
        set(next);
      } catch {
        fail("Couldn\u2019t save access");
        return;
      } finally {
        save(false);
      }
    }
    expand(false);
    if (host.current?.contains(document.activeElement))
      trigger.current?.focus({ preventScroll: true });
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      fail("");
      mark(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => mark(false), 1650);
    } catch {
      fail("Copy unavailable");
    }
  }
  return /* @__PURE__ */ jsxs("div", { className: "juShareAccess", children: [
    /* @__PURE__ */ jsx("style", { dangerouslySetInnerHTML: { __html: `
.juShareAccess{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juShareAccess,.juShareAccess *{box-sizing:border-box}
.juShareAccess button,.juShareAccess input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juShareAccess button,.juShareAccess .jxRow{display:flex;align-items:center;gap:8px}
.juShareAccess button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juShareAccess button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juShareAccess button:disabled{cursor:default;opacity:.56}
.juShareAccess button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juShareAccess .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juShareAccess .jxSoft{background:var(--softFill)}
.juShareAccess .jxDark{background:var(--pulp);color:var(--milk)}
.juShareAccess .jxSoft:hover{background:#9393a125}
.juShareAccess .jxIcon{padding:0;width:34px;flex:none}
.juShareAccess .jxIn{animation:ShareAccessIn .46s both}
.juShareAccess .jxEnd{margin-left:auto}
.juShareAccess .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juShareAccess small{font-size:12px;opacity:.66;font-weight:500}
@keyframes ShareAccessIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juShareAccess{width:254px}
.juShareAccess .jxFace{padding:8px}
.juShareAccess .jxRow{min-height:34px}
.juShareAccess .jxRow>span:has(>svg),.juShareAccess button>span:has(>svg){display:flex;flex:none;align-items:center}
.juShareAccess .jxRow>button{min-width:0}
.juShareAccess button:hover:not(:disabled){background-color:var(--softFill)}
.juShareAccess button.jxDark:hover:not(:disabled){background:var(--pulp);opacity:.92}
.juShareAccess .jxFold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .34s cubic-bezier(.22,.9,.3,1),opacity .2s,visibility .34s;opacity:0;visibility:hidden}
.juShareAccess .jxFold[data-open=true]{grid-template-rows:1fr;opacity:1;visibility:visible}
.juShareAccess .jxFold>div{min-height:0;overflow:hidden}
.juShareAccess .jxFold[data-open=true]>div{animation:ShareAccessIn .44s}

.juShareAccess .jxFace{padding:5px}
.juShareAccess .main{gap:3px}
.juShareAccess .main>button:first-child{flex:1;justify-content:flex-start;padding:0 9px;gap:8px}
.juShareAccess .main>button:first-child>span:first-child{display:flex}
.juShareAccess .caret{transition:transform .34s var(--give);opacity:.6;flex:none;margin-left:auto}
.juShareAccess [aria-expanded=true] .caret{transform:rotate(-180deg)}
.juShareAccess .option{font-size:13px;width:100%;justify-content:flex-start;padding:0 10px;gap:9px}
.juShareAccess .option[aria-pressed=true]{background:var(--softFill)}
.juShareAccess .jxFold>div>div{padding-top:5px;display:grid;gap:3px}
.juShareAccess .notice{display:block;text-align:center;padding:6px}
.juShareAccess .main .saving{opacity:.72}
.juShareAccess .main .jxCut{transform-origin:left center}
.juShareAccess .option .jxEnd{display:flex;animation:ShareAccessIn .38s}
.juShareAccess .copyState{display:grid;place-items:center;animation:ShareAccessIn .4s}

@media(prefers-reduced-motion:reduce){.juShareAccess,.juShareAccess *,.juShareAccess *::before,.juShareAccess *::after{animation:none!important;transition:none!important}}
` } }),
    /* @__PURE__ */ jsxs(
      "div",
      {
        ref: host,
        className: "jxFace",
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            expand(false);
            trigger.current?.focus();
          }
        },
        onBlur: (e) => {
          if (e.relatedTarget && !host.current?.contains(e.relatedTarget))
            expand(false);
        },
        children: [
          /* @__PURE__ */ jsxs("div", { className: "jxRow main", children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                ref: trigger,
                "aria-expanded": open,
                onClick: () => expand(!open),
                children: [
                  /* @__PURE__ */ jsx("span", { className: "jxIn", children: mode === "private" ? /* @__PURE__ */ jsx(JellyLock, { size: 20, trigger: "manual" }) : /* @__PURE__ */ jsx(JellyGlobe, { size: 20 }) }, mode),
                  /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: busy ? "jxCut saving" : "jxCut jxIn",
                      "aria-live": "polite",
                      children: busy ? "Saving\u2026" : mode === "private" ? "Restricted" : "Anyone with link"
                    },
                    busy ? "saving" : "label-" + mode
                  ),
                  /* @__PURE__ */ jsx("svg", { className: "caret", width: "14", height: "14", "aria-hidden": "true", children: /* @__PURE__ */ jsx(
                    "path",
                    {
                      d: "M3 5 7 9 11 5",
                      stroke: "currentColor",
                      fill: "none",
                      strokeWidth: "2",
                      strokeLinecap: "round",
                      strokeLinejoin: "round"
                    }
                  ) })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "jxIcon jxSoft",
                "aria-label": copied ? "Copied" : "Copy link",
                disabled: busy,
                onClick: copy,
                children: /* @__PURE__ */ jsx("span", { className: "copyState", children: copied ? /* @__PURE__ */ jsx(JellyCheck, { size: 21 }) : /* @__PURE__ */ jsx(JellyCopy, { size: 20, trigger: "hover" }) }, String(copied))
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "jxFold", "data-open": open, "aria-hidden": !open, children: /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("div", { children: ["private", "link"].map((k) => /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "option",
              tabIndex: open ? 0 : -1,
              "aria-pressed": mode === k,
              disabled: busy,
              onClick: () => choose(k),
              children: [
                k === "private" ? /* @__PURE__ */ jsx(JellyLock, { size: 18, trigger: "manual" }) : /* @__PURE__ */ jsx(JellyLink, { size: 18 }),
                k === "private" ? "Restricted" : "Anyone with link",
                mode === k && /* @__PURE__ */ jsx("span", { className: "jxEnd", children: /* @__PURE__ */ jsx(JellyCheck, { size: 16 }) })
              ]
            },
            k
          )) }) }) }),
          error && /* @__PURE__ */ jsx("small", { className: "notice", role: "alert", children: error })
        ]
      }
    )
  ] });
}
export {
  ShareAccess
};
