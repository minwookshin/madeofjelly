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
const artwork = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" data-color=\"#339CFF\" viewBox=\"-12 -12 24 24\" style=\"overflow:visible\"><g xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"0\" cy=\"0\" r=\"10.63\" fill=\"#339CFF\"/><path fill=\"white\" d=\"M-3.64-3.82Q-3.64-6.41-1.19-5.08L5.02-1.56Q7.57 0 5.02 1.56L-1.19 5.08Q-3.64 6.41-3.64 3.82Z\"/><g opacity=\"0\"><rect x=\"-4.2\" y=\"-4.89\" width=\"3.12\" height=\"9.78\" rx=\"1.55\" fill=\"white\"/></g><g opacity=\"0\"><rect x=\"1.08\" y=\"-4.89\" width=\"3.12\" height=\"9.78\" rx=\"1.55\" fill=\"white\"/></g></g></svg>";
export const JellyPlay = forwardRef(function JellyPlay(
  { color = "#339CFF", size = 24, speed = 1, trigger = "click", cutout = false, sound = "off", ...props }, ref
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
          if (part.getAttribute(key) === "#339CFF") part.setAttribute(key, color);
        }
      }
      svg.setAttribute("data-color", color);
    }
    const api = animate(el, Math.max(0.1, Math.min(4, Number(speed) || 1)), trigger, button, cutout ? punch : undefined,
      sound === 'soft' || sound === 'crisp' ? () => playSound(["tap",497,85], sound, samples) : undefined);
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
   if(typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)) html=html.replaceAll("#339CFF",color);
   return {__html:html};
  }, [size, color]);
  return <span {...props} children={undefined} dangerouslySetInnerHTML={initial} ref={slot} aria-hidden="true" style={{display:"inline-flex", flex:"none", width:size, height:size, ...props.style}} />;
});

function animate(slot, speed = 1, mode = "click", button = slot, cut, sound) {
  const svg = slot.querySelector("svg"), root = svg.firstElementChild, ns = svg.namespaceURI, reduce = matchMedia("(prefers-reduced-motion:reduce)"), paths = [ ...root.children ];
  let on = !1, tick = 0;
  const box = svg.getAttribute("data-color") || "#339CFF", clamp = n => Math.min(1, Math.max(n, 0)), ease = n => (n = clamp(n)) * n * (3 - 2 * n), scale = (x, y = x) => "scale(" + x + " " + y + ")", move = (x, y) => "translate(" + x + " " + y + ")", rot = a => "rotate(" + a + ")", set = (node, v) => node.setAttribute("transform", v);
  button.setAttribute("aria-pressed", "false");
  const around = (x, y, tr) => move(x, y) + tr + move(-x, -y), colorMap = {}, original = {}, parts = [];
  for (const node of [ root, ...root.querySelectorAll("[fill],[stroke]") ]) for (const key of [ "fill", "stroke" ]) node.getAttribute(key) === box && parts.push([ node, key ]);
  const from = [ 1, 3, 5 ].map(i => parseInt(box.slice(i, i + 2), 16)), to = from.map((c, k) => original.Play === box ? parseInt(colorMap.Play.slice(1 + 2 * k, 3 + 2 * k), 16) : Math.round(.91 * c));
  let previous = "";
  function tint(amount) {
    const color = amount <= 0 ? box : "#" + from.map((c, k) => Math.round(c + (to[k] - c) * amount).toString(16).padStart(2, "0")).join("");
    if (previous !== color) for (const [node, key] of parts) node.setAttribute(key, color);
    previous = color;
  }
  function paint(t, v) {
    return function(t, v) {
      const S = (i, tr = "", alpha = 1) => {
        var x;
        set(paths[i], tr), x = alpha, paths[i].setAttribute("opacity", clamp(x));
      }, lead = clamp(v), spring = (clamp(follow), v - follow);
      switch ("Play") {
       case "Play":
        {
          S(0, scale(1 + .195 * spring, 1 + .137 * spring));
          const L = (a, b, q = lead) => a + (b - a) * q, x = L(-3.64, -4.2), y = L(3.82, 3.33), z = L(-1.19, -2.64), h = L(5.08, 4.89), right = L(5.02, -1.08), r = L(1.56, 3.33), tip = L(7.57, -1.08);
          paths[1].setAttribute("d", "M" + x + " " + -y + "Q" + x + " " + -L(6.41, 4.89) + " " + z + " " + -h + "Q" + L(1.92, -1.08) + " " + -L(3.32, 4.89) + " " + right + " " + -r + "Q" + tip + " 0 " + right + " " + r + "Q" + L(1.92, -1.08) + " " + L(3.32, 4.89) + " " + z + " " + h + "Q" + x + " " + L(6.41, 4.89) + " " + x + " " + y + "Z"), 
          S(1, around(-2.64, 0, scale(1, 1 + .18 * spring))), S(2, "", 0);
          const u = ease((lead - .09) / .83);
          S(3, move(-.91 * (1 - u), 0) + around(2.64, 0, scale(.16 + .84 * u, .19 + .81 * u + .35 * spring)), ease(lead / .47));
          break;
        }
      }
    }(0, v);
  }
  const wrap = document.createElementNS(ns, "g");
  svg.append(wrap), wrap.append(root);
  const syncCuts = cut?.(svg);
  let pressure = 0, velocity = 0, down = !1, until = 0, clock = 0, position = 0, again = !1, rate = 1, travel = 0, latchV = 0, heldId = null, age = 1 / 0, contactTime = -1 / 0;
  const weight = {
    Reply: 1,
    Repost: .86,
    Like: 1.08,
    Views: .81,
    Bookmark: 1,
    Share: .94,
    Bell: .92,
    Camera: .86,
    Mail: 1.04,
    Lock: .92,
    Music: 1,
    Timer: .86,
    Cloud: 1.16,
    Sun: .95,
    Moon: 1.03
  }.Play ?? 1, material = [ .89, 0 ];
  let tail = 0, tailV = 0, phase = 0, phaseV = 0, follow = 0, followV = 0, accent = 1;
  function advance(h, pushing) {
    if (!material) return;
    tailV += (720 * (pressure - tail) - 37 * tailV) * h, tail += h * tailV;
    const k = 215 * (on ? 1 : 1.12), dt = h * speed;
    phaseV += ((Number(on) - phase) * k - 1.54 * Math.sqrt(k) * phaseV) * dt, phase += dt * phaseV, 
    followV += (575 * (phase - follow) - 41 * followV) * dt, follow += dt * followV;
  }
  function renderContact() {
    if (!material) {
      const p = pressure * weight;
      return void set(wrap, move(0, 1.12 * p) + rot(-2.2 * p) + scale(1 - .048 * p, 1 - .159 * p));
    }
    const p = material[0] * pressure, lag = material[0] * (pressure - tail);
    if (material[2]) {
      const spread = .066 * p - .041 * lag;
      return void set(wrap, around(0, material[3], rot(material[1] * (pressure - .56 * lag)) + scale(1 + spread, 1 - .173 * p + .034 * lag)));
    }
    set(wrap, around(0, 7.7, rot(material[1] * (pressure - .44 * lag)) + scale(1 + .044 * p - .044 * lag, 1 - .161 * p + .027 * lag)));
  }
  function rest() {
    pressure = velocity = latchV = travel = 0, age = 1 / 0, again = !1, phase = follow = Number(on), 
    accent = 1, tail = tailV = phaseV = followV = 0, position = Number(on), renderContact(), 
    paint(0, Number(on)), tint(Number(on)), syncCuts?.();
  }
  function step(time) {
    tick = 0;
    const dt = Math.min(.05, Math.max(1e-4, .001 * (time - clock)));
    if (clock = time, reduce.matches) return void rest();
    age += 1e3 * dt * speed;
    const pushing = down || time < until, target = pushing ? 1 : 0;
    for (let k = 0; k < 8; k++) {
      const h = dt / 8;
      if (material && material[2]) {
        const stiffness = pushing ? 846 : material[2];
        velocity += ((target - pressure) * stiffness - velocity * (pushing ? 48 : 1.13 * Math.sqrt(stiffness))) * h;
      } else velocity += material ? ((target - pressure) * (pushing ? 1300 : 448) - velocity * (pushing ? 60 : 23.5)) * h : ((target - pressure) * (pushing ? 1700 : 690) - velocity * (pushing ? 69 : 26)) * h;
      pressure += velocity * h, advance(h);
    }
    if (Math.abs(pressure - target) + Math.abs(velocity) < .007 && (pressure = target, 
    velocity = 0), Math.abs(tail - target) + Math.abs(tailV) < .004 && pressure === target && (tail = target, 
    tailV = 0), renderContact(), material) accent = clamp(accent + 1e3 * dt * speed / 910), 
    Math.abs(phase - Number(on)) + Math.abs(phaseV) + Math.abs(follow - Number(on)) + Math.abs(followV) < .001 && (phase = follow = Number(on), 
    phaseV = followV = 0), position = phase, paint(0, phase), tint(ease(phase)); else {
      position = clamp(position + 1e3 * dt * speed * (on ? 1 / 910 : -1 / 540));
      const v = ease(position / .335);
      paint(0, v), tint(v);
    }
    syncCuts?.(), (material && (tailV || tail !== target || phaseV || followV || accent < 1) || velocity || pressure !== target || !down && pushing || position !== Number(on) || latchV) && (tick = requestAnimationFrame(step));
  }
  function start() {
    tick || (clock = performance.now(), tick = requestAnimationFrame(step));
  }
  function release(e) {
    !down || null != e.pointerId && e.pointerId !== heldId || (heldId = null, down = !1, 
    start());
  }
  function trigger() {
    on = !on, material && on && 1 === accent && (accent = 0), button.setAttribute("aria-pressed", String(on)), 
    "hover" !== mode && sound?.(), reduce.matches ? rest() : start();
  }
  function reset() {
    cancelAnimationFrame(tick), tick = 0, on = down = !1, heldId = null, rate = 1, until = 0, 
    button.setAttribute("aria-pressed", "false"), rest();
  }
  const pairs = [ [ "pointerdown", function(e) {
    0 === e.button && !1 !== e.isPrimary && null === heldId && (heldId = e.pointerId, 
    down = !0, contactTime = performance.now(), until = contactTime + (material ? material[4] || 78 : 68), 
    reduce.matches || start());
  } ], ...[ "pointercancel", "pointerleave", "pointerup", "blur", "lostpointercapture" ].map(event => [ event, release ]) ];
  if ("click" === mode && pairs.push([ "click", trigger ]), "hover" === mode) {
    const hover = () => {
      on || trigger();
    };
    pairs.push([ "pointerenter", hover ], [ "focus", hover ], [ "pointerleave", () => {
      on && trigger();
    } ], [ "blur", () => {
      on && trigger();
    } ], [ "click", e => {
      0 !== e.detail && "touch" !== e.pointerType || trigger();
    } ]);
  }
  for (const [key, f] of pairs) button.addEventListener(key, f);
  return reset(), {
    play: trigger,
    reset: reset,
    toggle: !0,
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