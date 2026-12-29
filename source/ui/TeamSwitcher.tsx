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
import * as React from "react";
import {
  JellyCheck,
  JellyChevron,
  JellyTools,
  JellyUser,
  JellyWorkspace,
} from "madeofjelly";
export function TeamSwitcher({
  teams = ["Jelly Studio", "Personal", "Research"],
  onChange,
}: {
  teams?: string[];
  onChange?: (index: number) => void;
}) {
  const [chosen, set] = React.useState<string | null>(null),
    [open, toggle] = React.useState(false);
  const selected = chosen === null ? 0 : Math.max(0, teams.indexOf(chosen));
  function icon(i: number) {
    const I = [JellyWorkspace, JellyUser, JellyTools][i % 3];
    return (
      <span key={i} className="popJ">
        <I size={23} />
      </span>
    );
  }

  const trigger = React.useRef<HTMLButtonElement>(null);
  const host = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    const doc = host.current?.ownerDocument ?? document;
    function outside(event: PointerEvent) {
      if (!host.current?.contains(event.target as Node)) toggle(false);
    }
    doc.addEventListener("pointerdown", outside, true);
    return () => doc.removeEventListener("pointerdown", outside, true);
  }, [open]);
  // The icon runtime also writes pressed state to its closest button.
  React.useEffect(() => {
    host.current
      ?.querySelectorAll("button[aria-expanded]")
      .forEach((el) => el.removeAttribute("aria-pressed"));
  });
  return (
    <div ref={host} className="juTeamSwitcher">
      <style>{`
.juTeamSwitcher{--paperJ:var(--jelly-fill,#fff);--inkJ:var(--jelly-ink,#1b1b21);--fog:color-mix(in srgb,var(--inkJ) 6%,transparent);--give:cubic-bezier(.22,1.56,.35,1);position:relative;color:var(--inkJ);background:var(--paperJ);display:flex;align-items:center;gap:8px;max-width:100%;width:264px;border-radius:24px;padding:14px;font:620 14px/1.36 DM,system-ui,sans-serif;letter-spacing:-.023em;text-align:left;isolation:isolate}
.juTeamSwitcher,.juTeamSwitcher *{box-sizing:border-box}
.juTeamSwitcher :is(button,input,select,textarea){appearance:none;min-width:0;margin:0;border:none;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0}
.juTeamSwitcher button,.juTeamSwitcher .jr{display:flex;gap:7px;align-items:center}
.juTeamSwitcher button{justify-content:center;cursor:pointer;padding:0 10px;min-height:36px;border-radius:20px;transition:scale .36s var(--give),background-color .2s}
.juTeamSwitcher button:hover{background-color:var(--fog)}
.juTeamSwitcher button:active{scale:.91 .85;transition-duration:.09s}
.juTeamSwitcher button:disabled{opacity:.45;cursor:default}
.juTeamSwitcher :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid color-mix(in srgb,var(--inkJ) 45%,transparent);outline-offset:2px}
.juTeamSwitcher .roundJ{flex:none;width:36px;height:36px;padding:0}
.juTeamSwitcher .darkJ{background:var(--inkJ);color:var(--paperJ)}
.juTeamSwitcher .softJ{background:var(--fog)}
.juTeamSwitcher .mutedJ{opacity:.63;font-size:12px}
.juTeamSwitcher .growJ{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.juTeamSwitcher.stackJ{flex-direction:column;align-items:stretch}
.juTeamSwitcher .popJ{animation:TeamSwitcherpop .46s both}
@keyframes TeamSwitcherpop{0%{opacity:0;filter:blur(3px);scale:.89 .72;translate:0 5px}45%{opacity:1;filter:none;scale:1.025 1.065;translate:0 -1px}73%{scale:.99 .985}100%{scale:1;translate:0}}
.juTeamSwitcher{padding:7px}.juTeamSwitcher>div,.juTeamSwitcher button{width:100%;text-align:left}.juTeamSwitcher button{min-height:41px}.juTeamSwitcher .popJ{transform-origin:top left}.juTeamSwitcher button[aria-pressed=true]{background:var(--fog)}
.juTeamSwitcher button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.juTeamSwitcher button:active:not(:disabled){scale:.95 .89;transition-duration:.085s}
.juTeamSwitcher button:disabled{scale:1}
.juTeamSwitcher button.darkJ:hover{background:color-mix(in srgb,var(--inkJ) 88%,var(--paperJ))}
.juTeamSwitcher button.softJ:hover{background:color-mix(in srgb,var(--inkJ) 11%,transparent)}
.juTeamSwitcher .jr>svg,.juTeamSwitcher button>svg{flex-shrink:0}
.juTeamSwitcher button{gap:10px;padding-inline:11px}.juTeamSwitcher button[aria-expanded]>*:last-child{transition:rotate .39s var(--give)}.juTeamSwitcher button[aria-expanded=true]>*:last-child{rotate:180deg}.juTeamSwitcher .popJ button:hover{background:#977aff19}
.juTeamSwitcher>div{min-width:0}.juTeamSwitcher .popJ button{overflow-wrap:anywhere}.juTeamSwitcher div.popJ{max-height:min(44vh,240px);overflow:auto;overscroll-behavior:contain}
@media(prefers-reduced-motion:reduce){.juTeamSwitcher,.juTeamSwitcher *,.juTeamSwitcher *::after,.juTeamSwitcher *::before{transition:none!important;animation:none!important}}`}</style>
      <div
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
        }}
        onKeyDown={(e) => {
          if (open && ["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {
            const buttons = Array.from(
              e.currentTarget.querySelectorAll<HTMLButtonElement>(
                "button:enabled",
              ),
            ).slice(1);
            if (!buttons.length) return;
            e.preventDefault();
            const from = buttons.indexOf(e.target as HTMLButtonElement),
              last = buttons.length - 1;
            const index =
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? last
                  : e.key === "ArrowDown"
                    ? (from + 1) % buttons.length
                    : from <= 0
                      ? last
                      : from - 1;
            buttons[index].focus({ preventScroll: false });
          }
          if (open && e.key === "Escape") {
            e.stopPropagation();
            toggle(false);
            trigger.current?.focus({ preventScroll: true });
          }
        }}
      >
        <button
          type="button"
          aria-expanded={open}
          ref={trigger}
          onClick={() => toggle(!open)}
        >
          {icon(selected)}
          <span className="growJ">{teams[selected] ?? "Choose team"}</span>
          <JellyChevron trigger="manual" size={16} />
        </button>
        {open && (
          <div className="popJ">
            {teams.map((x, i) => (
              <button
                type="button"
                key={i}
                aria-pressed={i === selected}
                onClick={() => {
                  set(x);
                  toggle(false);
                  trigger.current?.focus({ preventScroll: true });
                  onChange?.(i);
                }}
              >
                {icon(i)}
                <span className="growJ">{x}</span>
                {i === selected && <JellyCheck size={17} />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
