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
import { JellyBell } from "madeofjelly";
function NotificationInbox({
  items = ["Alex mentioned you", "New comment", "Build complete"],
  onRead
}) {
  const [keys, setKeys] = React.useState([]);
  const occurrences = /* @__PURE__ */ new Map();
  const ids = items.map((label) => {
    const order = occurrences.get(label) ?? 0;
    occurrences.set(label, order + 1);
    return JSON.stringify([label, order]);
  });
  const selected = new Set(keys);
  const read = ids.flatMap((id, i) => selected.has(id) ? [i] : []);
  function set(indices) {
    setKeys(indices.map((i) => ids[i]));
  }
  function emit(next) {
    set(next);
    onRead?.(next);
  }
  return /* @__PURE__ */ jsxs("div", { className: "juNotificationInbox stackJ", children: [
    /* @__PURE__ */ jsx("style", { children: `
.juNotificationInbox{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juNotificationInbox,.juNotificationInbox *{box-sizing:border-box}
.juNotificationInbox :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juNotificationInbox button,.juNotificationInbox .jr{display:flex;gap:7px;align-items:center}
.juNotificationInbox button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juNotificationInbox button:hover{background-color:var(--fog)}
.juNotificationInbox button:active{scale:.91 .85;transition-duration:.09s}
.juNotificationInbox button:disabled{opacity:.45;cursor:default}
.juNotificationInbox :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juNotificationInbox .roundJ{flex:none;width:36px;height:36px;padding:0}
.juNotificationInbox .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juNotificationInbox .softJ{background:var(--fog)}
.juNotificationInbox .mutedJ{opacity:.63;font-size:12px}
.juNotificationInbox .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juNotificationInbox.stackJ{flex-direction:column;align-items:stretch}
.juNotificationInbox .popJ{animation:NotificationInboxpop .46s both}
@keyframes NotificationInboxpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juNotificationInbox .count{display:grid;place-items:center;width:23px;height:23px;background:#ff4769;color:white;border-radius:50%;font-size:12px}.juNotificationInbox .mutedJ{margin-left:auto}.juNotificationInbox .events{max-height:116px;overflow:auto}.juNotificationInbox .events button{width:100%;text-align:left;font-size:13px}.juNotificationInbox i{width:8px;height:8px;border-radius:50%;background:#339cff;transition:scale .42s var(--give)}.juNotificationInbox button[aria-pressed=true] i{scale:0}.juNotificationInbox button[aria-pressed=true]{opacity:.6}
.juNotificationInbox button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juNotificationInbox button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juNotificationInbox button:disabled{scale:1}
.juNotificationInbox button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juNotificationInbox button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juNotificationInbox .jr>svg,.juNotificationInbox button>svg{flex-shrink:0}
.juNotificationInbox .events button{gap:9px;transition:opacity .3s,background .22s,scale .35s var(--give)}.juNotificationInbox .events button:hover{opacity:1}.juNotificationInbox .count{flex:none}.juNotificationInbox .jr{gap:6px}
.juNotificationInbox button{overflow-wrap:anywhere}.juNotificationInbox button>*{flex-shrink:0}
@media(prefers-reduced-motion:reduce){.juNotificationInbox,.juNotificationInbox *,.juNotificationInbox *::after,.juNotificationInbox *::before{transition:none!important;animation:none!important}}` }),
    /* @__PURE__ */ jsxs("div", { className: "jr", children: [
      /* @__PURE__ */ jsx(JellyBell, { size: 21 }),
      "Inbox",
      " ",
      /* @__PURE__ */ jsx("span", { className: "count popJ", children: items.length - read.length }, read.length),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "mutedJ",
          disabled: read.length === items.length,
          onClick: () => emit(items.map((_, i) => i)),
          children: "Read all"
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "events", children: items.map((x, i) => {
      let seen = read.includes(i);
      return /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": seen,
          onClick: () => emit(seen ? read.filter((n) => n !== i) : [...read, i]),
          children: [
            /* @__PURE__ */ jsx("i", {}),
            /* @__PURE__ */ jsx("span", { className: "growJ", children: x })
          ]
        },
        ids[i]
      );
    }) })
  ] });
}
export {
  NotificationInbox
};
