import { w as i } from './B8yPOvsN.js'
import { h as a, v as r, j as o, x as n, f as l } from './BYbSh2Mr.js'
const t = i({ hasAccess: !1, isLoading: !0, isPublicRelease: !1 })
async function u () {
  try {
    const s = a(r, 'config', 'releaseStatus'),
      e = await o(s)
    return e.exists() ? e.data().isPublicRelease : !1
  } catch (s) {
    return console.error('Error checking public release status:', s), !1
  }
}
async function A (s) {
  try {
    const e = await u()
    if (!s)
      return t.set({ hasAccess: !1, isLoading: !1, isPublicRelease: e }), !1
    const c = e || (await f(s.email))
    return t.set({ hasAccess: c, isLoading: !1, isPublicRelease: e }), c
  } catch (e) {
    return (
      console.error('Error checking access:', e),
      t.set({ hasAccess: !1, isLoading: !1, isPublicRelease: !1 }),
      !1
    )
  }
}
async function d (s) {
  try {
    const e = a(r, 'config', 'releaseStatus')
    return (
      await n(e, { isPublicRelease: s }),
      t.update(c => ({ ...c, isPublicRelease: s })),
      !0
    )
  } catch (e) {
    return console.error('Error setting public release status:', e), !1
  }
}
async function f (s) {
  try {
    const e = a(r, 'betaAccess', s)
    return (await o(e)).exists()
  } catch (e) {
    return console.error('Error checking beta access:', e), !1
  }
}
async function h (s) {
  try {
    const e = a(r, 'betaAccess', s)
    return await n(e, { email: s, dateAdded: new Date().toISOString() }), !0
  } catch (e) {
    return console.error('Error adding beta access:', e), !1
  }
}
async function R (s) {
  try {
    const e = a(r, 'betaAccess', s)
    return await l(e), !0
  } catch (e) {
    return console.error('Error removing beta access:', e), !1
  }
}
export { h as a, t as b, A as c, R as r, d as s }
