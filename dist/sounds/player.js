export function jellyCue(takes) {
  let next = 0
  const buffers = []
  return function play(options = {}) {
    const key = Symbol.for('madeofjelly.sounds.audio')
    const ctx = globalThis[key] ??= new AudioContext({latencyHint:'interactive'})
    if (ctx.state === 'suspended') void ctx.resume()
    const i = next++ % takes.length
    if (!buffers[i]) {
      const raw = atob(takes[i])
      const buf = ctx.createBuffer(1, raw.length / 2, 48000)
      const out = buf.getChannelData(0)
      for (let j = 0; j < out.length; j++) {
        const n = raw.charCodeAt(j*2) | (raw.charCodeAt(j*2+1)<<8)
        out[j] = (n >= 32768 ? n-65536 : n) / 32768
      }
      buffers[i] = buf
    }
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = buffers[i]
    gain.gain.value = Math.min(1,Math.max(0,options.volume ?? 1))
    source.playbackRate.value = Math.max(.5,Math.min(2,options.speed ?? 1))
    source.connect(gain).connect(ctx.destination)
    source.onended = () => { source.disconnect(); gain.disconnect() }
    source.start(ctx.currentTime + Math.max(0, options.delayMs ?? 0) / 1000)
    return source
  }
}
