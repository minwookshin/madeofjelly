import {opticalBox} from './optical.js'
import {paintSvg} from './palette.js'
import {license,notice} from './license.js'
import {samples,voices,playSound} from './sound.js'
import {punch} from './detail.js'
export function format(item, kind, engine, svg) {
 const {name,color,size,speed}=item
 const sized=s=>s.replace(/viewBox="[^"]+"/,'viewBox="'+opticalBox(name,size)+'"')
 svg=sized(svg)
 const click=item.trigger||'click'
 const spec={name,color,size,speed,trigger:click}
 if(item.partColors)spec.partColors=Object.fromEntries(Object.entries(item.partColors).flatMap(([id,value])=>{
   const pair=typeof value==='string'?[value,value]:value
   if(!/^[pm][0-9]{1,3}$/.test(id)||!Array.isArray(pair)||pair.length!==2||!pair.every(x=>typeof x==='string'&&/^#[a-f0-9]{6}$/i.test(x)))return []
   return [[id,pair[0]===pair[1]?pair[0]:pair]]
 }))
 const end=item.endColor==='same'?color:item.endColor
 if(/^#[0-9a-f]{6}$/i.test(end))spec.endColor=item.endColor
 else delete spec.color
 if(item.cutout)spec.cutout=true
 if(click!=='hover'&&item.sound&&item.sound!=='off')spec.sound=item.sound
 let bind=engine[name]
 if(kind==='svg')return paintSvg(item.cutout&&item.cutSvg?sized(item.cutSvg):svg,name,spec.color,spec.partColors).replace('</svg>','<metadata>'+license+'</metadata></svg>')
 if(spec.cutout||spec.sound){
  const cut=spec.cutout?(typeof punchSource==='string'?punchSource:punch.toString()):'undefined'
  const sound=spec.sound?'()=>('+(typeof playSoundSource==='string'?playSoundSource:playSound.toString())+')('+JSON.stringify(voices[name])+','+JSON.stringify(spec.sound)+','+(typeof samplesSource==='string'?samplesSource:samples.toString())+')':'undefined'
  bind='function animate(...args){return ('+bind+')(args[0],args[1],args[2],args[3],'+cut+','+sound+')}'
 }
 if(kind==='html'&&spec.endColor)svg=svg.replace('<svg ','<svg data-start-color="'+color+'" data-end-color="'+end+'" ')
 if(kind==='html'&&spec.partColors)svg=svg.replace('<svg ',"<svg data-part-colors='"+JSON.stringify(spec.partColors)+"' ")
 const button='<button aria-label="'+name+'" type="button" style="display:inline-flex;background:none;border:0;padding:8px;cursor:pointer;touch-action:manipulation;color:inherit">'+svg+'</button>'
 if(kind==='html')return '<!--\n'+license+'\n-->\n'+button+'\n<script>\nconstMotionPlaceholder\n</script>'.replace('constMotionPlaceholder',click==='manual'?'document.currentScript.previousElementSibling.jelly = ('+bind+')(document.currentScript.previousElementSibling, '+speed+', "manual");': '('+bind+')(document.currentScript.previousElementSibling, '+speed+', "'+click+'");')
 const component='Jelly'+name
 const jsx=notice+`"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

// Render inside your own button. The button keeps its label and existing handlers.
// For manual playback, call ref.current.play() after the action succeeds.
const sizeBox = ${opticalBox.toString()};
const artwork = ${JSON.stringify(svg)};
const defaultParts = ${JSON.stringify(spec.partColors)||'undefined'};
export const ${component} = forwardRef(function ${component}(
  { color${spec.endColor?' = "'+color+'"':''}, endColor = ${spec.endColor?JSON.stringify(spec.endColor):'color ? "same" : undefined'}, partColors = defaultParts, size = ${size}, speed = ${speed}, trigger = "${click}", ...props }, ref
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
    svg.setAttribute("viewBox", sizeBox("${name}",size));
    svg.setAttribute("width", size);
    svg.setAttribute("height", size);
    const valid = value => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
    const start = valid(color) ? color : svg.getAttribute("data-color");
    const finish = valid(endColor) ? endColor : valid(color) ? start : undefined;
    if (finish) {
      svg.setAttribute("data-start-color", start);
      svg.setAttribute("data-end-color", finish);
    }
    if (partColors) svg.setAttribute("data-part-colors", JSON.stringify(partColors));
    const api = animate(el, Math.max(0.1, Math.min(4, Number(speed) || 1)), trigger, button);
    motion.current = api;
    return () => {
      api.destroy();
      motion.current = null;
      if (api.toggle && previous === null) button.removeAttribute("aria-pressed");
      if (api.toggle && previous !== null) button.setAttribute("aria-pressed", previous);
      el.replaceChildren();
    };
  }, [color, endColor, partColors, size, speed, trigger]);
  return <span {...props} ref={slot} aria-hidden="true" style={{display:"inline-flex", flex:"none", width:size, height:size, ...props.style}} />;
});

${bind}
`
 if(kind==='react')return jsx
 if(kind==='ai')return `Use the Jelly ${name} icon in the existing UI. Settings: ${JSON.stringify(spec)}.
If the Jelly MCP server is available${spec.partColors?" and supports partColors":spec.endColor?" and supports endColor":""}, call get_icon with these settings and format "react" or "html" as appropriate. Otherwise use the self-contained React source below. Keep the existing control, accessible label, state and handlers. Put the decorative icon inside the control. ${click==='manual'?'Call ref.current.play() only after the action succeeds.':'Preserve the '+click+' trigger.'} Keep reduced motion support and retain the MIT notice. Do not add an extra button.

${jsx}`
 throw Error(kind)
}
