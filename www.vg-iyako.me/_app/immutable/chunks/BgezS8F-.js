import {
  M as G,
  N as re,
  O as K,
  Q as X,
  H,
  R as ne,
  I as fe,
  h as Z,
  o as ie,
  T as le,
  U as se,
  V as $,
  W as B,
  X as O,
  Y as ue,
  Z as te,
  _ as Q,
  $ as ve,
  a0 as q,
  a1 as V,
  c as de,
  a2 as g,
  J as _e,
  a3 as z,
  a4 as P,
  i as oe,
  a5 as k,
  a6 as ce,
  a7 as he,
  a8 as F,
  q as me,
  a9 as y,
  aa as pe,
  ab as Ee,
  ac as Te,
  ad as Ae,
  ae as Ie,
  m as Ne
} from './CUMay01z.js'
function Me (l, r) {
  return r
}
function we (l, r, e) {
  for (var u = l.items, v = [], d = r.length, s = 0; s < d; s++)
    Te(r[s].e, v, !0)
  var h = d > 0 && v.length === 0 && e !== null
  if (h) {
    var T = e.parentNode
    Ae(T), T.append(e), u.clear(), w(l, r[0].prev, r[d - 1].next)
  }
  Ie(v, () => {
    for (var E = 0; E < d; E++) {
      var o = r[E]
      h || (u.delete(o.k), w(l, o.prev, o.next)), y(o.e, !h)
    }
  })
}
function De (l, r, e, u, v, d = null) {
  var s = l,
    h = { flags: r, items: new Map(), first: null },
    T = (r & K) !== 0
  if (T) {
    var E = l
    s = H ? X(ne(E)) : E.appendChild(G())
  }
  H && fe()
  var o = null,
    C = !1,
    A = new Map(),
    M = ie(() => {
      var _ = e()
      return oe(_) ? _ : _ == null ? [] : P(_)
    }),
    n,
    t
  function i () {
    xe(t, n, h, A, s, v, r, u, e),
      d !== null &&
        (n.length === 0
          ? o
            ? k(o)
            : (o = Q(() => d(s)))
          : o !== null &&
            ce(o, () => {
              o = null
            }))
  }
  re(() => {
    ;(t ??= Ne), (n = Z(M))
    var _ = n.length
    if (C && _ === 0) return
    C = _ === 0
    let p = !1
    if (H) {
      var I = le(s) === se
      I !== (_ === 0) && ((s = $()), X(s), B(!1), (p = !0))
    }
    if (H) {
      for (var x = null, c, a = 0; a < _; a++) {
        if (O.nodeType === ue && O.data === te) {
          ;(s = O), (p = !0), B(!1)
          break
        }
        var f = n[a],
          m = u(f, a)
        ;(c = W(O, h, x, null, f, m, a, v, r, e)), h.items.set(m, c), (x = c)
      }
      _ > 0 && X($())
    }
    if (H) _ === 0 && d && (o = Q(() => d(s)))
    else if (ve()) {
      var R = new Set(),
        b = de
      for (a = 0; a < _; a += 1) {
        ;(f = n[a]), (m = u(f, a))
        var D = h.items.get(m) ?? A.get(m)
        D
          ? (r & (q | V)) !== 0 && j(D, f, a, r)
          : ((c = W(null, h, null, null, f, m, a, v, r, e, !0)), A.set(m, c)),
          R.add(m)
      }
      for (const [N, L] of h.items) R.has(N) || b.skipped_effects.add(L.e)
      b.oncommit(i)
    } else i()
    p && B(!0), Z(M)
  }),
    H && (s = O)
}
function xe (l, r, e, u, v, d, s, h, T) {
  var E = (s & pe) !== 0,
    o = (s & (q | V)) !== 0,
    C = r.length,
    A = e.items,
    M = e.first,
    n = M,
    t,
    i = null,
    _,
    p = [],
    I = [],
    x,
    c,
    a,
    f
  if (E)
    for (f = 0; f < C; f += 1)
      (x = r[f]),
        (c = h(x, f)),
        (a = A.get(c)),
        a !== void 0 && (a.a?.measure(), (_ ??= new Set()).add(a))
  for (f = 0; f < C; f += 1) {
    if (((x = r[f]), (c = h(x, f)), (a = A.get(c)), a === void 0)) {
      var m = u.get(c)
      if (m !== void 0) {
        u.delete(c), A.set(c, m)
        var R = i ? i.next : n
        w(e, i, m), w(e, m, R), J(m, R, v), (i = m)
      } else {
        var b = n ? n.e.nodes_start : v
        i = W(b, e, i, i === null ? e.first : i.next, x, c, f, d, s, T)
      }
      A.set(c, i), (p = []), (I = []), (n = i.next)
      continue
    }
    if (
      (o && j(a, x, f, s),
      (a.e.f & F) !== 0 &&
        (k(a.e), E && (a.a?.unfix(), (_ ??= new Set()).delete(a))),
      a !== n)
    ) {
      if (t !== void 0 && t.has(a)) {
        if (p.length < I.length) {
          var D = I[0],
            N
          i = D.prev
          var L = p[0],
            Y = p[p.length - 1]
          for (N = 0; N < p.length; N += 1) J(p[N], D, v)
          for (N = 0; N < I.length; N += 1) t.delete(I[N])
          w(e, L.prev, Y.next),
            w(e, i, L),
            w(e, Y, D),
            (n = D),
            (i = Y),
            (f -= 1),
            (p = []),
            (I = [])
        } else
          t.delete(a),
            J(a, n, v),
            w(e, a.prev, a.next),
            w(e, a, i === null ? e.first : i.next),
            w(e, i, a),
            (i = a)
        continue
      }
      for (p = [], I = []; n !== null && n.k !== c; )
        (n.e.f & F) === 0 && (t ??= new Set()).add(n), I.push(n), (n = n.next)
      if (n === null) continue
      a = n
    }
    p.push(a), (i = a), (n = a.next)
  }
  if (n !== null || t !== void 0) {
    for (var S = t === void 0 ? [] : P(t); n !== null; )
      (n.e.f & F) === 0 && S.push(n), (n = n.next)
    var U = S.length
    if (U > 0) {
      var ee = (s & K) !== 0 && C === 0 ? v : null
      if (E) {
        for (f = 0; f < U; f += 1) S[f].a?.measure()
        for (f = 0; f < U; f += 1) S[f].a?.fix()
      }
      we(e, S, ee)
    }
  }
  E &&
    me(() => {
      if (_ !== void 0) for (a of _) a.a?.apply()
    }),
    (l.first = e.first && e.first.e),
    (l.last = i && i.e)
  for (var ae of u.values()) y(ae.e)
  u.clear()
}
function j (l, r, e, u) {
  ;(u & q) !== 0 && g(l.v, r), (u & V) !== 0 ? g(l.i, e) : (l.i = e)
}
function W (l, r, e, u, v, d, s, h, T, E, o) {
  var C = (T & q) !== 0,
    A = (T & he) === 0,
    M = C ? (A ? _e(v, !1, !1) : z(v)) : v,
    n = (T & V) === 0 ? s : z(s),
    t = { i: n, v: M, k: d, a: null, e: null, prev: e, next: u }
  try {
    if (l === null) {
      var i = document.createDocumentFragment()
      i.append((l = G()))
    }
    return (
      (t.e = Q(() => h(l, M, n, E), H)),
      (t.e.prev = e && e.e),
      (t.e.next = u && u.e),
      e === null ? o || (r.first = t) : ((e.next = t), (e.e.next = t.e)),
      u !== null && ((u.prev = t), (u.e.prev = t.e)),
      t
    )
  } finally {
  }
}
function J (l, r, e) {
  for (
    var u = l.next ? l.next.e.nodes_start : e,
      v = r ? r.e.nodes_start : e,
      d = l.e.nodes_start;
    d !== null && d !== u;

  ) {
    var s = Ee(d)
    v.before(d), (d = s)
  }
}
function w (l, r, e) {
  r === null ? (l.first = e) : ((r.next = e), (r.e.next = e && e.e)),
    e !== null && ((e.prev = r), (e.e.prev = r && r.e))
}
export { De as e, Me as i }
