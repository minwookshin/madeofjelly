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
import { JellyDiff, JellyCheck, JellyUndo } from "madeofjelly";
function InlineDiff({
  before,
  after,
  onChange
}) {
  const [choice, decide] = React.useState(null);
  const face = React.useRef(null);
  const start = React.useRef(0);
  const resize = React.useRef(null);
  const useLayout = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;
  useLayout(() => {
    const el = face.current;
    if (!el || !start.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    resize.current?.cancel();
    const end = el.offsetHeight;
    resize.current = el.animate(
      [{ height: start.current + "px" }, { height: end + "px" }],
      { duration: 390, easing: "cubic-bezier(.2,1.18,.32,1)" }
    );
  }, [choice]);
  function choose(next) {
    start.current = face.current?.offsetHeight ?? 0;
    decide(next);
    onChange(next ? after : before);
  }
  return /* @__PURE__ */ jsxs("div", { className: "juInlineDiff", children: [
    /* @__PURE__ */ jsx("style", { dangerouslySetInnerHTML: { __html: `
.juInlineDiff{--milk:var(--jelly-fill,#fff);--pulp:var(--jelly-ink,#1b1b20);--softFill:#91919e16;--give:cubic-bezier(.2,1.48,.33,1);font:inherit;font-size:14px;line-height:1.32;font-weight:560;letter-spacing:-.025em;color:var(--pulp);position:relative;max-width:100%;min-width:0}
.juInlineDiff,.juInlineDiff *{box-sizing:border-box}
.juInlineDiff button,.juInlineDiff input{font:inherit;letter-spacing:inherit;color:inherit;background:transparent;border:none;margin:0;min-width:0;padding:0}
.juInlineDiff button,.juInlineDiff .jxRow{display:flex;align-items:center;gap:8px}
.juInlineDiff button{justify-content:center;cursor:pointer;min-height:34px;padding:0 11px;border-radius:99px;transition:scale .4s var(--give),background .2s,color .2s;-webkit-tap-highlight-color:transparent}
.juInlineDiff button:active:not(:disabled){scale:.93 .86;transition-duration:.1s;transform:none}
.juInlineDiff button:disabled{cursor:default;opacity:.56}
.juInlineDiff button:focus-visible{outline:2px dashed currentColor;outline-offset:3px}
.juInlineDiff .jxFace{border-radius:23px;background:var(--milk);box-shadow:0 2px 5px #16162a08,0 1px 2px #16162a09,inset 0 0 0 1px #22222b08}
.juInlineDiff .jxSoft{background:var(--softFill)}
.juInlineDiff .jxDark{background:var(--pulp);color:var(--milk)}
.juInlineDiff .jxSoft:hover{background:#9393a125}
.juInlineDiff .jxIcon{padding:0;width:34px;flex:none}
.juInlineDiff .jxIn{animation:InlineDiffIn .46s both}
.juInlineDiff .jxEnd{margin-left:auto}
.juInlineDiff .jxCut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.juInlineDiff small{font-size:12px;opacity:.66;font-weight:500}
@keyframes InlineDiffIn{0%{opacity:0;filter:blur(3px);transform:translateY(4px) scale(.87,.72)}42%{opacity:1;filter:none;transform:translateY(-1px) scale(1.025,1.06)}72%{transform:scale(1,.98)}100%{transform:none}}

.juInlineDiff{width:254px}
.juInlineDiff .jxFace{padding:8px}
.juInlineDiff .jxRow{min-height:34px}
.juInlineDiff .jxRow>span:has(>svg),.juInlineDiff button>span:has(>svg){display:flex;flex:none;align-items:center}
.juInlineDiff .jxRow>button{min-width:0}
.juInlineDiff button:hover:not(:disabled){background-color:var(--softFill)}
.juInlineDiff button.jxDark:hover:not(:disabled){background:var(--pulp);opacity:.92}
.juInlineDiff .jxFold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .34s cubic-bezier(.22,.9,.3,1),opacity .2s,visibility .34s;opacity:0;visibility:hidden}
.juInlineDiff .jxFold[data-open=true]{grid-template-rows:1fr;opacity:1;visibility:visible}
.juInlineDiff .jxFold>div{min-height:0;overflow:hidden}
.juInlineDiff .jxFold[data-open=true]>div{animation:InlineDiffIn .44s}

.juInlineDiff .jxFace{padding:10px}
.juInlineDiff .label{min-height:26px;margin:0 5px 6px;gap:6px}
.juInlineDiff .diff{display:grid;gap:3px}
.juInlineDiff .lineItem{display:flex;align-items:center;gap:8px;font-size:13px;min-height:26px;padding:4px 8px;border-radius:10px;overflow-wrap:anywhere}
.juInlineDiff .lineItem i{width:14px;text-align:center;font-style:normal;flex:none}
.juInlineDiff del{background:#ff476912;color:#e43a5b}
.juInlineDiff ins{background:#1dc48a18;color:#0a996c;text-decoration:none}
.juInlineDiff .actions{gap:5px;margin-top:7px}
.juInlineDiff .actions button{font-size:13px;flex:1;min-height:32px}
.juInlineDiff .result{margin-top:6px;padding:0 0 0 6px;gap:6px;font-size:13px}
.juInlineDiff .result span:first-child{animation:InlineDiffIn .45s .05s backwards}
.juInlineDiff .picked .lineItem{transform-origin:left center;animation:InlineDiffpick .5s var(--give)}
@keyframes InlineDiffpick{from{opacity:0;transform:translateY(var(--offset)) scale(.95,.82);filter:blur(2px)}}

@media(prefers-reduced-motion:reduce){.juInlineDiff,.juInlineDiff *,.juInlineDiff *::before,.juInlineDiff *::after{animation:none!important;transition:none!important}}
` } }),
    /* @__PURE__ */ jsxs("div", { ref: face, className: "jxFace", children: [
      /* @__PURE__ */ jsxs("div", { className: "jxRow label", children: [
        /* @__PURE__ */ jsx(JellyDiff, { size: 19 }),
        "Suggested edit"
      ] }),
      choice === null ? /* @__PURE__ */ jsxs("div", { className: "jxIn", children: [
        /* @__PURE__ */ jsxs("div", { className: "diff", children: [
          /* @__PURE__ */ jsxs("del", { className: "lineItem", children: [
            /* @__PURE__ */ jsx("i", { "aria-hidden": "true", children: "\u2212" }),
            before
          ] }),
          /* @__PURE__ */ jsxs("ins", { className: "lineItem", children: [
            /* @__PURE__ */ jsx("i", { "aria-hidden": "true", children: "+" }),
            after
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "jxRow actions", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "jxSoft",
              onClick: () => choose(false),
              children: "Keep original"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "jxDark",
              onClick: () => choose(true),
              children: "Accept"
            }
          )
        ] })
      ] }, "compare") : /* @__PURE__ */ jsxs(
        "div",
        {
          className: "picked",
          style: { "--offset": choice ? "29px" : "0px" },
          children: [
            /* @__PURE__ */ jsxs("div", { className: "lineItem jxSoft", children: [
              /* @__PURE__ */ jsx("i", { "aria-hidden": "true", children: choice ? "+" : "\u2212" }),
              choice ? after : before
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "jxRow result", children: [
              /* @__PURE__ */ jsx(JellyCheck, { size: 18 }),
              /* @__PURE__ */ jsx("span", { role: "status", children: choice ? "Accepted" : "Original kept" }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  className: "jxEnd",
                  type: "button",
                  onClick: () => choose(null),
                  children: [
                    /* @__PURE__ */ jsx(JellyUndo, { size: 17 }),
                    "Undo"
                  ]
                }
              )
            ] })
          ]
        },
        "result"
      )
    ] })
  ] });
}
export {
  InlineDiff
};
