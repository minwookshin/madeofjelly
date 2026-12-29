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
import { JellyPrompt, JellyCheck } from "madeofjelly";
function PromptVariables({
  onChange
}) {
  const [values, set] = React.useState([0, 0]);
  const options = [
    ["feedback", "notes", "the call"],
    ["bullets", "a table", "a memo"]
  ];
  function field(i) {
    return /* @__PURE__ */ jsx(
      Choice,
      {
        label: i ? "Format" : "Input",
        options: options[i],
        index: values[i],
        change: (value) => {
          const next = values.map((v, j) => j === i ? value : v);
          set(next);
          onChange?.(
            "Summarize " + options[0][next[0]] + " as " + options[1][next[1]]
          );
        }
      }
    );
  }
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

.juPromptVariables .pick{position:relative;min-width:0}
.juPromptVariables .pick [role=listbox]{position:absolute;top:calc(100% + 7px);z-index:20;display:grid;gap:2px;padding:5px;background:white;color:#1b1b20;border-radius:20px;box-shadow:0 10px 36px #16142515,0 2px 8px #1515220a,inset 0 0 0 1px #1919260a;max-height:min(236px,44dvh);overflow:auto;overscroll-behavior:contain;transform-origin:50% 0}
.juPromptVariables .pick[data-up=true] [role=listbox]{top:auto;bottom:calc(100% + 7px);transform-origin:50% 100%}
.juPromptVariables .pick [role=option]{width:100%;gap:9px;font-size:14px;text-align:left;justify-content:flex-start;padding:0 10px;border-radius:15px}
.juPromptVariables .pick [role=option]:is(:hover,:focus-visible){background:#f3f3f6}
.juPromptVariables .pick [role=option]:active{scale:.965 .92}
.juPromptVariables .pick [role=option] .mark{margin-left:auto;display:grid;flex:none}
.juPromptVariables .pick .symbol{display:grid;flex:none}
.juPromptVariables .pick .caret{display:grid;transition:rotate .38s var(--give)}
.juPromptVariables .pick [aria-expanded=true] .caret{rotate:180deg}

.juPromptVariables{width:282px;container-type:inline-size}
.juPromptVariables .sentence{display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:13.5px}
.juPromptVariables .token{padding:0 8px;min-height:29px;font-size:inherit;background:#977aff22;color:#8154db;white-space:nowrap}
.juPromptVariables .formatJ{display:inline-flex;align-items:center;gap:5px}
.juPromptVariables .formatJ .token{color:#07855d;background:#22ca9126}
.juPromptVariables .token:hover{background:#977aff36}
.juPromptVariables .formatJ .token:hover{background:#22ca9138}
.juPromptVariables .pick [role=listbox]{left:calc(50% - 69.5px);width:139px}
.juPromptVariables .formatJ .pick [role=listbox]{left:auto;right:-7px;translate:none}
.juPromptVariables .pick [role=option]{min-height:34px;font-size:13px}
@container(max-width:237px){.juPromptVariables .sentence{gap:4px;font-size:13px}.juPromptVariables .token{padding-inline:6px}}

@media(prefers-reduced-motion:reduce){.juPromptVariables,.juPromptVariables *,.juPromptVariables *::after,.juPromptVariables *::before{transition:none!important;animation:none!important}}` }),
    /* @__PURE__ */ jsxs("div", { className: "jr", children: [
      /* @__PURE__ */ jsx(JellyPrompt, { size: 22 }),
      "Prompt"
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "sentence", children: [
      "Summarize ",
      field(0),
      /* @__PURE__ */ jsxs("span", { className: "formatJ", children: [
        "as ",
        field(1)
      ] })
    ] })
  ] });
}
function Choice({
  label,
  options,
  index,
  change,
  icon
}) {
  const id = React.useId();
  const trigger = React.useRef(null);
  const host = React.useRef(null);
  const [open, show] = React.useState(false), [up, flip] = React.useState(false);
  function focusOption(i) {
    host.current?.querySelectorAll("[role=option]")[i]?.focus();
  }
  function expand(target) {
    const box = trigger.current.getBoundingClientRect();
    flip(
      window.innerHeight - box.bottom < Math.min(options.length * 43 + 20, 252) && box.top > window.innerHeight - box.bottom
    );
    show(true);
    if (target !== void 0) requestAnimationFrame(() => focusOption(target));
  }
  function close() {
    show(false);
    trigger.current?.focus({ preventScroll: true });
  }
  React.useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (!host.current?.contains(e.target)) show(false);
    };
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside, true);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside, true);
    };
  }, [open]);
  React.useEffect(() => {
    host.current?.querySelectorAll("button").forEach((el) => el.removeAttribute("aria-pressed"));
  });
  return /* @__PURE__ */ jsxs(
    "span",
    {
      className: "pick",
      "data-up": up,
      ref: host,
      onKeyDown: (e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          e.stopPropagation();
          close();
          return;
        }
        if (e.key === "Tab" && open) {
          show(false);
          trigger.current?.focus({ preventScroll: true });
          return;
        }
        const count = options.length;
        if (!count || e.altKey || e.ctrlKey || e.metaKey) return;
        const buttons = Array.from(
          e.currentTarget.querySelectorAll("[role=option]")
        );
        const at = buttons.indexOf(e.target);
        let next = -1;
        if (e.key === "Home") next = 0;
        else if (e.key === "End") next = count - 1;
        else if (e.key === "ArrowDown" || e.key === "ArrowUp")
          next = at < 0 ? e.key === "ArrowDown" ? 0 : count - 1 : (at + (e.key === "ArrowDown" ? 1 : -1) + count) % count;
        else if (e.key.length === 1 && e.key !== " ")
          next = options.findIndex(
            (s) => s.toLowerCase().startsWith(e.key.toLowerCase())
          );
        if (next >= 0) {
          e.preventDefault();
          if (open) focusOption(next);
          else expand(next);
        }
      },
      children: [
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            ref: trigger,
            className: icon ? "teamTrigger" : "token",
            "aria-label": icon ? void 0 : label + ", " + options[index],
            "aria-expanded": open,
            "aria-haspopup": "listbox",
            "aria-controls": open ? id : void 0,
            disabled: !options.length,
            onClick: (e) => {
              e.currentTarget.focus({ preventScroll: true });
              if (open) show(false);
              else expand(e.detail ? void 0 : index);
            },
            children: [
              icon && /* @__PURE__ */ jsx("span", { className: "symbol popJ", children: icon(index) }, index),
              /* @__PURE__ */ jsx("span", { className: icon ? "growJ" : "popJ", children: options[index] ?? "Choose team" }, "label" + index)
            ]
          }
        ),
        open && /* @__PURE__ */ jsx("span", { role: "listbox", className: "popJ", "aria-label": label, id, children: options.map((o, i) => /* @__PURE__ */ jsxs(
          "button",
          {
            type: "button",
            role: "option",
            tabIndex: -1,
            "aria-selected": index === i,
            onClick: () => {
              close();
              change(i);
            },
            children: [
              icon && /* @__PURE__ */ jsx("span", { className: "symbol", children: icon(i) }),
              /* @__PURE__ */ jsx("span", { className: "growJ", children: o }),
              i === index && /* @__PURE__ */ jsx("span", { className: "mark", children: /* @__PURE__ */ jsx(JellyCheck, { trigger: "manual", size: 18 }) })
            ]
          },
          i
        )) })
      ]
    }
  );
}
export {
  PromptVariables
};
