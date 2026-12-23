import {
  g as m,
  d as L,
  P as D,
  h as P,
  j as T,
  k as b,
  m as B,
  D as Y,
  n as h,
  o as x,
  v as M,
  u as N,
  w as U,
  x as w,
  y as z,
  z as $,
  A as j,
  S as q,
  L as y
} from './CUMay01z.js'
import { c as C } from './DGSIHObI.js'
function F (r, a, t, s) {
  var f = !U || (t & w) !== 0,
    v = (t & M) !== 0,
    A = (t & $) !== 0,
    n = s,
    l = !0,
    g = () => (l && ((l = !1), (n = A ? N(s) : s)), n),
    u
  if (v) {
    var E = q in r || y in r
    u = m(r, a)?.set ?? (E && a in r ? e => (r[a] = e) : void 0)
  }
  var _,
    I = !1
  v ? ([_, I] = C(() => r[a])) : (_ = r[a]),
    _ === void 0 && s !== void 0 && ((_ = g()), u && (f && L(), u(_)))
  var i
  if (
    (f
      ? (i = () => {
          var e = r[a]
          return e === void 0 ? g() : ((l = !0), e)
        })
      : (i = () => {
          var e = r[a]
          return e !== void 0 && (n = void 0), e === void 0 ? n : e
        }),
    f && (t & D) === 0)
  )
    return i
  if (u) {
    var O = r.$$legacy
    return function (e, S) {
      return arguments.length > 0
        ? ((!f || !S || O || I) && u(S ? i() : e), e)
        : i()
    }
  }
  var c = !1,
    d = ((t & z) !== 0 ? h : x)(() => ((c = !1), i()))
  v && P(d)
  var R = B
  return function (e, S) {
    if (arguments.length > 0) {
      const o = S ? P(d) : f && v ? T(e) : e
      return b(d, o), (c = !0), n !== void 0 && (n = o), e
    }
    return (j && c) || (R.f & Y) !== 0 ? d.v : P(d)
  }
}
export { F as p }
