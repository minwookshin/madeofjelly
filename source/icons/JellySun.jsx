/*!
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
import { useMemo, forwardRef, useEffect, useImperativeHandle, useRef } from "react";

// Render inside your own button. The button keeps its label and existing handlers.
// For manual playback, call ref.current.play() after the action succeeds.
const artwork = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" data-color=\"#FFC544\" viewBox=\"-12 -12 24 24\" style=\"overflow:visible\"><g xmlns=\"http://www.w3.org/2000/svg\" fill=\"#FFC544\">\n<g stroke=\"#FFC544\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M0-9.31v-1.26\" transform=\"rotate(0)\"/><path d=\"M0-9.33v-.06\" transform=\"rotate(45)\"/><path d=\"M0-9.31v-1.26\" transform=\"rotate(90)\"/><path d=\"M0-9.33v-.06\" transform=\"rotate(135)\"/><path d=\"M0-9.31v-1.26\" transform=\"rotate(180)\"/><path d=\"M0-9.33v-.06\" transform=\"rotate(225)\"/><path d=\"M0-9.31v-1.26\" transform=\"rotate(270)\"/><path d=\"M0-9.33v-.06\" transform=\"rotate(315)\"/></g>\n<circle r=\"6.53\"/><g><path d=\"M-3.32 -0.42q1-1.85 2 0\" fill=\"none\" stroke=\"#241535\" stroke-width=\"1.54\" stroke-linecap=\"round\"/><rect x=\"1.33\" y=\"-2.41\" width=\"1.99\" height=\"3.08\" rx=\".99\" fill=\"#241535\"/></g></g></svg>";
export const JellySun = forwardRef(function JellySun(
  { color = "#FFC544", size = 24, speed = 1, trigger = "click", cutout = false, sound = "off", ...props }, ref
) {
  const slot = useRef(null);
  const motion = useRef(null);
  useImperativeHandle(ref, () => ({
    play: () => motion.current?.play(),
    reset: () => motion.current?.reset()
  }), []);
  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    const button = el.closest('button,[role="button"],a[href]') || el;
    const previous = button.getAttribute("aria-pressed");
    el.innerHTML = artwork;
    const svg = el.firstElementChild;
    svg.setAttribute("width", size);
    svg.setAttribute("height", size);
    if (/^#[0-9a-f]{6}$/i.test(color)) {
      for (const part of svg.querySelectorAll("[fill],[stroke]")) {
        for (const key of ["fill", "stroke"]) {
          if (part.getAttribute(key) === "#FFC544") part.setAttribute(key, color);
        }
      }
      svg.setAttribute("data-color", color);
    }
    const api = animate(el, Math.max(0.1, Math.min(4, Number(speed) || 1)), trigger, button, cutout ? punch : undefined,
      sound === 'soft' || sound === 'crisp' ? () => playSound(["bell",587,148], sound, samples) : undefined);
    motion.current = api;
    return () => {
      api.destroy();
      motion.current = null;
      if (api.toggle && previous === null) button.removeAttribute("aria-pressed");
      if (api.toggle && previous !== null) button.setAttribute("aria-pressed", previous);
      
    };
  }, [color, size, speed, trigger, cutout, sound]);
  const initial = useMemo(() => {
   let html = artwork.replace(/(width|height)="64"/g,(_,key)=>key+'="'+(Number(size)||24)+'"');
   if(typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)) html=html.replaceAll("#FFC544",color);
   return {__html:html};
  }, [size, color]);
  return <span {...props} children={undefined} dangerouslySetInnerHTML={initial} ref={slot} aria-hidden="true" style={{display:"inline-flex", flex:"none", width:size, height:size, ...props.style}} />;
});

function animate(slot, speed = 1, mode = "click", button = slot, cut, sound) {
  const svg = slot.querySelector("svg"), root = svg.firstElementChild, ns = svg.namespaceURI, reduce = matchMedia("(prefers-reduced-motion:reduce)"), paths = [ ...root.children ];
  function add(tag, attrs, parent = root) {
    const n = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) n.setAttribute(key, value);
    return parent.append(n), n;
  }
  const stroke = (d, width, color = "#fff") => add("path", {
    d: d,
    fill: "none",
    stroke: color,
    "stroke-width": width,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  });
  let smile, joy, star, on = !1, tick = 0;
  const box = svg.getAttribute("data-color") || "#339CFF", clamp = n => Math.min(1, Math.max(n, 0)), ease = n => (n = clamp(n)) * n * (3 - 2 * n), scale = (x, y = x) => "scale(" + x + " " + y + ")", move = (x, y) => "translate(" + x + " " + y + ")", rot = a => "rotate(" + a + ")", set = (node, v) => node.setAttribute("transform", v), opacity = (node, x) => node.setAttribute("opacity", clamp(x)), windowed = (t, start, end, ramp = .14) => ease((t - start) / ramp) * ease((end - t) / ramp), beat = (t, a, b, c) => ((t, p = .4) => t < p ? ease(t / p) : 1 - ease((t - p) / (1 - p)))((t - a) / (c - a), (b - a) / (c - a));
  joy = add("g", {
    fill: "#332237"
  }), add("path", {
    d: "M-6-1.9Q-6-2.6-5-2.6H5Q6-2.6 6-1.9Q5.8 1.5 3.2 1.5Q.9 1.5.6-1H-.6Q-.9 1.5-3.2 1.5Q-5.8 1.5-6-1.9"
  }, joy), smile = stroke("M-1 2.7Q.45 3.9 2 2.1", 1, "#462A14"), star = add("path", {
    d: "M0-3Q.45-.45 3 0Q.45.45 0 3Q-.45-.45-3 0Q-.45-.45 0-3Z",
    fill: "white"
  }), joy.append(star), joy.firstChild.setAttribute("d", "M-6.08-1.82Q-6.08-2.58-5-2.58H5Q6.08-2.58 6.08-1.82Q5.88 1.58 3.21 1.58Q1.03 1.58.62-.93Q0-1.36-.62-.93Q-1.03 1.58-3.21 1.58Q-5.88 1.58-6.08-1.82Z"), 
  joy.append(stroke("M-4.55-.32l.96-1", .61, "#ffffffaa"));
  const colorMap = {
    Sun: "#FFAA15"
  }, parts = [];
  for (const node of [ root, ...root.querySelectorAll("[fill],[stroke]") ]) for (const key of [ "fill", "stroke" ]) node.getAttribute(key) === box && parts.push([ node, key ]);
  const from = [ 1, 3, 5 ].map(i => parseInt(box.slice(i, i + 2), 16)), to = from.map((c, k) => "#FFC544" === box ? parseInt(colorMap.Sun.slice(1 + 2 * k, 3 + 2 * k), 16) : Math.round(.91 * c));
  let previous = "";
  const restoreFrame = [], pigments = new Map;
  function clearFrame() {
    for (let i = restoreFrame.length - 1; i >= 0; i--) {
      const [n, k, x] = restoreFrame[i];
      null == x ? n.removeAttribute(k) : n.setAttribute(k, x);
    }
    restoreFrame.length = 0;
  }
  let frameTime = 1, frameState = 0;
  function paint(t, v) {
    clearFrame(), function(t) {
      beat(t, 0, .193, .46), beat(t, .407, .557, .765);
      {
        const show = windowed(t, .074, .94, .18), nod = beat(t, .209, .288, .425), grin = windowed(t, .242, .874, .123);
        set(paths[0], rot(90 * ease((t - .012) / .926))), [ ...paths[0].children ].forEach((ray, i) => {
          const u = t - .019 * i;
          set(ray, rot(45 * i) + move(0, -1.64 * beat(u, 0, .18, .41) + .38 * beat(u, .379, .484, .656)));
        }), set(joy, move(0, -7.4 * (1 - show) + .72 * nod - .24 * beat(t, .38, .437, .57)) + rot(-13 * (1 - show) + 3 * nod) + scale(.86 + .14 * show)), 
        opacity(joy, windowed(t, .127, .884, .092)), opacity(paths[2], 1 - windowed(t, .15, .871, .081)), 
        opacity(smile, grin), set(star, move(4.7 - 2.41 * ease((t - .371) / .256), -1.58) + rot(90 * t) + scale(.68 * beat(t, .36, .47, .644))), 
        set(root, rot(9 * grin - 2 * nod) + scale(1 + .066 * show));
      }
    }(t), frameTime = t, frameState = v;
  }
  function tint(amount) {
    clearFrame(), function(amount) {
      const color = amount <= 0 ? box : "#" + from.map((c, k) => Math.round(c + (to[k] - c) * amount).toString(16).padStart(2, "0")).join("");
      if (previous !== color) for (const [node, key] of parts) node.setAttribute(key, color);
      previous = color;
    }(amount);
    const t = frameTime, v = frameState, B = (a, b, c) => beat(t, a, b, c), p = B(.015, .33, .8), q = B(.16, .49, .87), hit = B(.55, .71, .91), orange = (clamp(v), 
    "#FF783C"), change = (el, key, value) => {
      restoreFrame.push([ el, key, el.getAttribute(key) ]), el.setAttribute(key, value);
    }, shift = (i, x, y, r = 0, sx = 1, sy = sx, cx = 0, cy = 0) => {
      if (!x && !y && !r && 1 === sx && 1 === sy) return;
      const el = i < 0 ? root : paths[i];
      change(el, "transform", move(x, y) + ((x, y, tr) => move(x, y) + tr + move(-x, -y))(cx, cy, rot(r) + scale(sx, sy)) + (el.getAttribute("transform") || ""));
    };
    ((i, c, k) => {
      if (k <= 0) return;
      const el = paths[0];
      let nodes = pigments.get(el);
      nodes || (nodes = [ el, ...el.querySelectorAll("[fill],[stroke]") ], pigments.set(el, nodes));
      for (const node of nodes) for (const key of [ "fill", "stroke" ]) {
        const raw = node.getAttribute(key) || (void 0 === key && node === el ? box : "");
        if (!/^#[a-f0-9]{6}$/i.test(raw) || "#ffffff" === raw.toLowerCase()) continue;
        const mid = void 0, src = mid > 1 ? void 0 : raw, dst = mid && mid <= 1 ? void 0 : c, f = mid ? mid > 1 ? mid - 1 : mid : clamp(k), value = "#" + [ 1, 3, 5 ].map(j => {
          const h = parseInt(src.slice(j, j + 2), 16), l = parseInt(dst.slice(j, j + 2), 16);
          return Math.round(h + (l - h) * f).toString(16).padStart(2, "0");
        }).join("");
        change(node, key, value);
      }
    })(0, orange, p), shift(0, 0, 0, 22 * p, 1 + .18 * q), shift(-1, 0, -1.16 * p + .45 * hit, 0);
  }
  const wrap = document.createElementNS(ns, "g");
  svg.append(wrap), wrap.append(root);
  const syncCuts = cut?.(svg);
  let pressure = 0, velocity = 0, down = !1, until = 0, clock = 0, position = 1, again = !1, rate = 1, travel = 0, latchV = 0, heldId = null, age = 1 / 0, contactTime = -1 / 0;
  const fade = {
    Bell: 700,
    Camera: 650,
    Mail: 900,
    Lock: 850,
    Music: 890,
    Timer: 1880
  }.Sun ?? 1380 * .59;
  let tail = 0, tailV = 0, phase = 0, phaseV = 0, follow = 0, followV = 0, accent = 1;
  function advance(h, pushing) {}
  function renderContact() {
    {
      const p = .95 * pressure;
      return void set(wrap, move(0, 1.12 * p) + rot(-2.2 * p) + scale(1 - .048 * p, 1 - .159 * p));
    }
  }
  function rest() {
    pressure = velocity = latchV = travel = 0, age = 1 / 0, again = !1, phase = follow = Number(on), 
    accent = 1, tail = tailV = phaseV = followV = 0, position = 1, renderContact(), 
    paint(position, Number(on)), tint(Number(on)), syncCuts?.();
  }
  function step(time) {
    tick = 0;
    const dt = Math.min(.05, Math.max(1e-4, 1e-9 * Math.round(1e6 * (time - clock))));
    if (clock = time, reduce.matches) return void rest();
    age += 1e3 * dt * speed, again && (age = Math.min(age, fade));
    const pushing = down || time < until, target = pushing ? 1 : 0;
    for (let k = 0; k < 8; k++) {
      const h = dt / 8;
      velocity += ((target - pressure) * (pushing ? 1700 : 690) - velocity * (pushing ? 69 : 26)) * h, 
      pressure += velocity * h, advance();
    }
    Math.abs(pressure - target) + Math.abs(velocity) < .007 && (pressure = target, velocity = 0), 
    Math.abs(tail - target) + Math.abs(tailV) < .004 && pressure === target && (tail = target, 
    tailV = 0), renderContact(), position < 1 && (rate += ((again ? 1.36 : 1) - rate) * (1 - Math.exp(18 * -dt)), 
    position = clamp(position + 1e3 * dt * speed * rate / 1380), paint(position, 0), 
    1 === position && again && (position = 0, again = !1, rate = 1, age = Math.min(age, fade)));
    const t = age;
    tint(ease(t / 255) * (1 - ease((t - fade) / 510))), syncCuts?.(), (velocity || pressure !== target || !down && pushing || position < 1 || age < fade + 510 || latchV) && (tick = requestAnimationFrame(step));
  }
  function start() {
    tick || (clock = performance.now(), tick = requestAnimationFrame(step));
  }
  function release(e) {
    !down || null != e.pointerId && e.pointerId !== heldId || (heldId = null, down = !1, 
    start());
  }
  function trigger(event) {
    if ("hover" !== mode && sound?.(), event?.isTrusted && 0 === event.detail) return cancelAnimationFrame(tick), 
    tick = 0, void rest();
    reduce.matches ? rest() : (1 === position ? (position = 0, rate = 1, age = 0) : position > .1 && (again = !0, 
    age > fade && (age = 255 * (1 - clamp((age - fade) / 510)))), start());
  }
  function reset() {
    cancelAnimationFrame(tick), tick = 0, on = down = !1, heldId = null, rate = 1, until = 0, 
    rest();
  }
  const pairs = "manual" === mode ? [] : [ [ "pointerdown", function(e) {
    0 === e.button && !1 !== e.isPrimary && null === heldId && (heldId = e.pointerId, 
    down = !0, contactTime = performance.now(), until = contactTime + 68, reduce.matches || start());
  } ], ...[ "pointercancel", "pointerleave", "pointerup", "blur", "lostpointercapture" ].map(event => [ event, release ]) ];
  if ("click" === mode && pairs.push([ "click", trigger ]), "hover" === mode) {
    let inside = !1;
    const enter = e => {
      "touch" === e.pointerType || inside || e.buttons || (inside = !0, trigger());
    }, leave = () => {
      inside = !1;
    };
    pairs.push([ "pointerenter", enter ], [ "pointerleave", leave ], [ "pointercancel", leave ], [ "blur", leave ], [ "click", e => {
      inside || trigger(e);
    } ]);
  }
  for (const [key, f] of pairs) button.addEventListener(key, f);
  return reset(), {
    play: trigger,
    reset: reset,
    toggle: !1,
    destroy() {
      cancelAnimationFrame(tick);
      for (const [key, f] of pairs) button.removeEventListener(key, f);
    }
  };
}

function punch(svg,id){
 const ns=svg.namespaceURI
 const create=tag=>svg.ownerDocument.createElementNS(ns,tag)
 const sync=[],mask=create('mask'),base=create('rect'),outer=create('g')
 mask.id=id||'jelly'+Math.random().toString(36).slice(2)
 mask.setAttribute('maskUnits','userSpaceOnUse')
 for(const el of [base,mask])for(const [k,v] of Object.entries({x:-60,y:-60,width:120,height:120}))el.setAttribute(k,v)
 base.setAttribute('fill','white')
 mask.append(base)
 let cutting=false
 function mirror(el){
  if(['defs','clipPath','mask'].includes(el.localName))return
  const keys=['fill','stroke'].filter(k=>el.getAttribute(k)==='white')
  if(!cutting&&!keys.length&&!el.querySelector('[fill="white"],[stroke="white"]'))return
  if(keys.length)cutting=true
  const copy=el.cloneNode(false)
  for(const k of ['fill','stroke'])if(el.hasAttribute(k)&&el.getAttribute(k)!=='none')copy.setAttribute(k,'white')
  copy.removeAttribute('id')
  for(const child of el.children){const node=mirror(child);if(node)copy.append(node)}
  for(const k of keys){copy.setAttribute(k,'black');el.setAttribute(k,'none')}
  if(keys.length&&!keys.includes('fill'))copy.setAttribute('fill','none')
  sync.push(()=>{for(const k of ['transform','opacity','d','x','y','cx','cy','r','rx','ry','width','height','stroke-dashoffset','stroke-width','fill-opacity','stroke-opacity']){
   const v=el.getAttribute(k)
   if(copy.getAttribute(k)!==v)v==null?copy.removeAttribute(k):copy.setAttribute(k,v)
  }})
  return copy
 }
 const root=svg.firstElementChild,cut=mirror(root)
 if(!cut)return ()=>{}
 mask.append(cut)
 outer.setAttribute('mask','url(#'+mask.id+')')
 outer.append(root)
 svg.append(outer,mask)
 return ()=>{for(const update of sync)update()}
}
function samples([type,f,d],style){
 const sharp=style==='crisp',tau=Math.PI*2
 f*=sharp?1.24:1
 const data=new Float32Array(Math.ceil(d*(sharp?.81:1)*48))
 let seed=1927,low=0,high=0
 for(let i=0;i<data.length;i++){
  const t=i/48000,u=i/data.length
  const next=((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648-1)
  low+=.09*(next-low);high+=(sharp?.49:.29)*(next-high)
  const noise=high-low
  const tone=(delay,p,glide,decay)=>{
   const x=t-delay
   return x>0?Math.sin(tau*f*(p*x+glide*.014*(1-Math.exp(-x/.014))))*(1-Math.exp(-x*1500))*Math.exp(-x/decay):0
  }
  let v
  if(type==='paper')v=noise*(.85*Math.sin(Math.PI*u)**2+.36*Math.sin(2*Math.PI*u)**4)+.22*tone(.013,1,.4,.022)
  else if(type==='snap')v=.7*tone(0,1.6,.6,.009)+tone(.029,1,.35,.016)+noise*(Math.exp(-t*165)+1.7*Math.exp(-Math.abs(t-.029)*235))
  else if(type==='bell')v=.63*tone(0,1,0,.048)+.36*tone(.023,1.5,0,.043)
  else v=tone(0,1,type==='pop'?-.61:.83,.026)+.18*tone(.005,2,.4,.012)
  data[i]=v*.14*Math.min(1,i/70,(1-u)*6)
 }
 return data
}
function playSound(preset,style,generate){
 try{
  const key=Symbol.for('madeofjelly.audio')
  const state=window[key]??={ctx:new AudioContext()}
  const ctx=state.ctx
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  const now=ctx.currentTime
  if(state.last!=null&&now-state.last<.055)return
  state.last=now
  const data=generate(preset,style),b=ctx.createBuffer(1,data.length,48000)
  b.copyToChannel(data,0)
  const src=ctx.createBufferSource()
  src.buffer=b;src.connect(ctx.destination);src.start()
 }catch{}
}