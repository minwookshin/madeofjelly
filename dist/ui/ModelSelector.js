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
import { JellyModel, JellyCheck } from "madeofjelly";
function ModelSelector({
  models,
  initial,
  onSelect
}) {
  const [open, set] = React.useState(false), [up, flip] = React.useState(false), root = React.useRef(null), trigger = React.useRef(null), id = React.useId();
  function show() {
    const r = root.current.getBoundingClientRect();
    flip(innerHeight - r.bottom < 245 && r.top > 245);
    set(true);
  }
  function close() {
    set(false);
    trigger.current?.focus({ preventScroll: true });
  }
  React.useEffect(() => {
    if (!open) return;
    function outside(e) {
      if (!root.current?.contains(e.target)) set(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  const [name, pick] = React.useState(initial), [query, search] = React.useState("");
  const current = name && models.includes(name) ? name : models[0];
  const filtered = models.filter(
    (m) => m.toLowerCase().includes(query.trim().toLowerCase())
  );
  React.useEffect(() => {
    if (!open) search("");
  }, [open]);
  function choose(m) {
    pick(m);
    onSelect?.(m);
    close();
  }
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: "juModelSelector",
      ref: root,
      onKeyDown: (e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          close();
        }
      },
      children: [
        /* @__PURE__ */ jsx("style", { children: `.juModelSelector{position:relative;color:var(--jelly-ink,#1c1c21);background:var(--jelly-fill,#fff);border-radius:23px;font:inherit;font-size:14px;font-weight:560;letter-spacing:-.025em;line-height:1.35;box-shadow:0 2px 8px #1212220c;max-width:100%;--snap:cubic-bezier(.2,1.35,.33,1);--pale:#90909e15}
.juModelSelector *,.juModelSelector{box-sizing:border-box}
.juModelSelector button,.juModelSelector a{color:inherit;font:inherit;letter-spacing:inherit;text-decoration:none;cursor:pointer;background:none;border:none;border-radius:15px;padding:0;transition:transform .36s var(--snap),background .18s; -webkit-tap-highlight-color:transparent}
.juModelSelector .card button:hover,.juModelSelector .card a:hover{background:var(--pale)}
.juModelSelector button:active,.juModelSelector a:active{transform:scale(.96,.92)}
.juModelSelector .line{display:flex;justify-content:flex-start;align-items:center;gap:8px}
.juModelSelector .end{margin-left:auto}
.juModelSelector .pad{padding:11px 16px;border-radius:inherit;min-height:45px;white-space:nowrap}
.juModelSelector small{font-size:12px;font-weight:500;opacity:.65}
.juModelSelector .card{position:absolute;top:calc(100% + 8px);left:50%;translate:-50% 0;z-index:5;background:white;color:#19191d;box-shadow:0 12px 35px #19192819,0 2px 6px #19192809,inset 0 0 0 1px #19192809;padding:7px;width:min(236px,84vw);border-radius:21px;transform-origin:50% 0;animation:ModelSelectoropen .32s var(--snap)}
.juModelSelector .card.up{top:auto;bottom:calc(100% + 8px);transform-origin:50% 100%}
.juModelSelector .card .line{width:100%;padding:10px}
.juModelSelector .pop{animation:ModelSelectoropen .35s var(--snap)}
@keyframes ModelSelectoropen{from{opacity:0;filter:blur(3px);transform:scale(.89,.8)}}
@media(prefers-reduced-motion:reduce){.juModelSelector *,.juModelSelector{transition:none!important;animation:none!important}}
.juModelSelector input{border:none;outline:none;width:100%;font:inherit;background:#f5f5f7;color:inherit;padding:10px 12px;border-radius:14px;margin-bottom:4px}
.juModelSelector .card{max-height:min(225px,45vh);overflow:auto}
.juModelSelector .mark{height:14px;width:14px;border-radius:5px;rotate:12deg}
.juModelSelector .caret{transition:transform .3s var(--snap)}
.juModelSelector [aria-expanded=true] .caret{transform:rotate(180deg)}` }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            ref: trigger,
            "aria-expanded": open,
            "aria-controls": open ? id : void 0,
            onClick: () => open ? close() : show(),
            className: "line pad",
            children: [
              /* @__PURE__ */ jsx(JellyModel, { size: 23, trigger: "hover" }),
              /* @__PURE__ */ jsx("span", { className: "pop", children: current || "Choose model" }, current),
              /* @__PURE__ */ jsx("svg", { className: "caret", width: "14", height: "14", children: /* @__PURE__ */ jsx(
                "path",
                {
                  d: "M3 5l4 4 4-4",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              ) })
            ]
          }
        ),
        open && /* @__PURE__ */ jsxs("div", { id, className: up ? "card up" : "card", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              autoFocus: true,
              placeholder: "Find a model",
              "aria-label": "Find a model",
              value: query,
              onChange: (e) => search(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter" && filtered.length) {
                  e.preventDefault();
                  choose(filtered[0]);
                }
              }
            }
          ),
          filtered.map((m) => /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              className: "line",
              "aria-pressed": current === m,
              onClick: () => choose(m),
              children: [
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "mark",
                    style: {
                      background: ["#ff4769", "#398fff", "#19be88"][models.indexOf(m) % 3]
                    }
                  }
                ),
                m,
                current === m && /* @__PURE__ */ jsx("span", { className: "end", children: /* @__PURE__ */ jsx(JellyCheck, { size: 17 }) })
              ]
            },
            m
          )),
          !filtered.length && /* @__PURE__ */ jsx("div", { className: "pad", children: "No models found" })
        ] })
      ]
    }
  );
}
export {
  ModelSelector
};
