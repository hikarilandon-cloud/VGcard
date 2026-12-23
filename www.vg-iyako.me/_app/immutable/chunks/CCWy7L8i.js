import { at as _, ar as t, i as p, aA as m, w as v, u } from './CUMay01z.js'
function o (e) {
  throw new Error('https://svelte.dev/e/lifecycle_outside_component')
}
function d (e) {
  t === null && o(),
    v && t.l !== null
      ? r(t).m.push(e)
      : _(() => {
          const n = u(e)
          if (typeof n == 'function') return n
        })
}
function b (e) {
  t === null && o(), d(() => () => u(e))
}
function y (e, n, { bubbles: a = !1, cancelable: l = !1 } = {}) {
  return new CustomEvent(e, { detail: n, bubbles: a, cancelable: l })
}
function w () {
  const e = t
  return (
    e === null && o(),
    (n, a, l) => {
      const c = e.s.$$events?.[n]
      if (c) {
        const f = p(c) ? c.slice() : [c],
          s = y(n, a, l)
        for (const i of f) i.call(e.x, s)
        return !s.defaultPrevented
      }
      return !0
    }
  )
}
function x (e) {
  t === null && o(), t.l === null && m(), r(t).a.push(e)
}
function r (e) {
  var n = e.l
  return (n.u ??= { a: [], b: [], m: [] })
}
export { b as a, x as b, w as c, d as o }
