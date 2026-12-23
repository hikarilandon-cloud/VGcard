import {
  g as _,
  a as Q,
  u as y,
  c as C,
  b as M,
  d as W,
  q as k,
  w as N,
  e as D,
  f as E,
  o as P,
  s as F,
  l as L,
  h as R,
  i as v,
  j as A,
  k as H,
  m as x,
  n as O
} from './BYbSh2Mr.js'
import { d as Y, w as q, g as p } from './B8yPOvsN.js'
import { c as J } from './D_lxRUZs.js'
const U = q([]),
  w = q(!1),
  u = q(null),
  B = q('new'),
  $ = new Map(),
  T = 'pannawidh2000@gmail.com',
  se = () => {
    const e = p(y)
    return e && e.email === T
  },
  g = _()
Q()
async function b (e) {
  if ($.has(e)) return $.get(e)
  try {
    const r = C(g, m),
      t = k(r, N('id', '==', e)),
      c = await D(t)
    if (!c.empty) {
      const n = c.docs[0].id
      return (
        $.set(e, n),
        console.log(`Mapped internal ID ${e} to document ID ${n}`),
        n
      )
    }
    return console.log(`Could not find document with internal ID: ${e}`), null
  } catch (r) {
    return console.error('Error finding document ID:', r), null
  }
}
const K = async () => {
    console.log('Starting cleanup of duplicate cards...'), w.set(!0)
    try {
      const e = C(g, m),
        r = await D(e)
      if (r.empty) return console.log('No cards found to clean up'), !0
      console.log(`Found ${r.size} total documents`)
      const t = {}
      r.docs.forEach(a => {
        const i = a.data(),
          d = i.id
        if (!d) {
          console.log(`Card ${a.id} has no internal ID, skipping`)
          return
        }
        t[d] || (t[d] = []),
          t[d].push({
            docId: a.id,
            createdAt: i.createdAt?.toDate() || new Date(0),
            data: i
          })
      })
      const c = Object.keys(t).length
      console.log(`Found ${c} unique cards by internal ID`)
      const n = []
      for (const [a, i] of Object.entries(t))
        if (!(i.length <= 1)) {
          i.sort((d, l) => l.createdAt - d.createdAt),
            console.log(
              `Card ${a} has ${i.length} versions, keeping newest (${i[0].docId})`
            )
          for (let d = 1; d < i.length; d++)
            n.push({
              docId: i[d].docId,
              internalId: a,
              createdAt: i[d].createdAt.toISOString()
            })
        }
      if (n.length > 0) {
        console.log(`Deleting ${n.length} duplicate cards:`, n)
        const a = n.map(i =>
          E(R(g, m, i.docId))
            .then(() => console.log(`Successfully deleted ${i.docId}`))
            .catch(d => console.error(`Failed to delete ${i.docId}:`, d))
        )
        await Promise.all(a),
          console.log(`Deleted ${n.length} duplicate cards`),
          n.forEach(i => {
            if ($.has(i.internalId)) {
              const d = t[i.internalId][0].docId
              $.set(i.internalId, d)
            }
          })
      } else console.log('No duplicates found, everything is clean')
      return { success: !0, duplicatesFound: n.length, uniqueCards: c }
    } catch (e) {
      return (
        console.error('Error cleaning up duplicate cards:', e),
        u.set('Failed to clean up duplicate cards: ' + e.message),
        { success: !1, error: e.message }
      )
    } finally {
      w.set(!1)
    }
  },
  X = async e => {
    const r = p(y)
    if (!r) return u.set('You must be logged in to publish cards'), !1
    try {
      if (!e.id)
        return (
          console.error('Card must have an ID to publish'),
          u.set('Card is missing required ID'),
          !1
        )
      const t = r.photoURL || null
      console.log('User photo URL:', t), await Z(e.id)
      const c = C(g, m),
        n = {
          ...e,
          userId: r.uid,
          username: p(M)?.username || 'Anonymous',
          userPhotoURL: t,
          createdAt: new Date(),
          likes: 0,
          likedBy: [],
          commentCount: 0,
          comments: []
        },
        a = await W(c, n)
      return (
        console.log(`Published card ${e.id} as document ${a.id}`),
        $.set(e.id, a.id),
        await j(p(B)),
        !0
      )
    } catch (t) {
      return (
        console.error('Error publishing card:', t),
        u.set('Failed to publish card: ' + t.message),
        !1
      )
    }
  },
  ne = X,
  ae = async () => {
    console.log('Starting card owner photoURL migration...'), w.set(!0)
    try {
      const e = p(y)
      if (!e) return { success: !1, error: 'No user logged in' }
      const r = e.uid,
        t = e.photoURL || null,
        c = C(g, m),
        n = k(c, N('userId', '==', r)),
        a = await D(n)
      if (a.empty)
        return (
          console.log('No cards found for current user'),
          { success: !0, cardsProcessed: 0, updated: 0 }
        )
      let i = 0,
        d = 0
      const l = []
      for (const o of a.docs) {
        if (o.data().userPhotoURL) {
          i++
          continue
        }
        d++
        const f = R(g, m, o.id)
        l.push(
          v(f, { userPhotoURL: t })
            .then(() => console.log(`Updated card ${o.id} with user photo`))
            .catch(h => console.error(`Failed to update card ${o.id}:`, h))
        ),
          i++
      }
      return (
        await Promise.all(l),
        console.log(
          `Card photo migration completed: Processed ${i} cards, updated ${d}`
        ),
        { success: !0, cardsProcessed: i, updated: d }
      )
    } catch (e) {
      return (
        console.error('Error during card photoURL migration:', e),
        { success: !1, error: e.message }
      )
    } finally {
      w.set(!1)
    }
  }
async function Z (e) {
  try {
    const r = C(g, m),
      t = k(r, N('id', '==', e)),
      c = await D(t)
    if (c.empty) {
      console.log(`No existing versions found for card ${e}`)
      return
    }
    console.log(`Found ${c.docs.length} existing versions of card ${e}`)
    const n = c.docs.map(
      a => (console.log(`Deleting old version: ${a.id}`), E(a.ref))
    )
    await Promise.all(n),
      console.log(`Deleted ${n.length} old versions of card ${e}`)
  } catch (r) {
    throw (console.error(`Error deleting old versions of card ${e}:`, r), r)
  }
}
const m = 'publicCards',
  z = async () => {
    console.log('Checking collection:', m)
    try {
      const e = C(g, m),
        r = k(e, L(1)),
        t = await D(r)
      if ((console.log('Collection exists:', !t.empty), t.empty))
        console.log('Collection is empty')
      else {
        const c = t.docs[0]
        console.log('First card found:', c.id),
          console.log('First card data:', c.data())
        const n = c.data()
        n.id
          ? (console.log('Card has internal ID field:', n.id),
            console.log('ID matches Firestore ID:', n.id === c.id))
          : console.log('Card does NOT have internal ID field')
      }
      return !t.empty
    } catch (e) {
      return console.error('Error checking collection:', e), !1
    }
  },
  j = async (e = 'new', r = null, t = 20, c = !1) => {
    try {
      console.log('Loading public cards with sort order:', e),
        w.set(!0),
        u.set(null),
        B.set(e),
        c && (console.log('Running automatic duplicate cleanup...'), await K()),
        await z()
      const n = C(g, m)
      let a
      e === 'popular'
        ? r
          ? (a = k(n, P('likes', 'desc'), F(r.likes), L(t)))
          : (a = k(n, P('likes', 'desc'), L(t)))
        : r
        ? (a = k(n, P('createdAt', 'desc'), F(r.createdAt), L(t)))
        : (a = k(n, P('createdAt', 'desc'), L(t)))
      const i = await D(a)
      console.log(`Query returned ${i.size} documents`)
      const d = new Set(),
        l = i.docs
          .map(o => {
            const s = o.data(),
              f = s.id || null
            return (
              f && $.set(f, o.id),
              {
                id: f || o.id,
                firestoreId: o.id,
                ...s,
                createdAt: s.createdAt?.toDate() || new Date()
              }
            )
          })
          .filter(o => (o.id ? (d.has(o.id) ? !1 : (d.add(o.id), !0)) : !0))
      return (
        console.log(
          `Processed ${l.length} unique cards from ${i.docs.length} documents`
        ),
        U.set(l),
        l
      )
    } catch (n) {
      return (
        console.error('Error loading public cards:', n),
        u.set('Failed to load gallery. Please try again.'),
        U.set([]),
        []
      )
    } finally {
      w.set(!1)
    }
  },
  ce = async (e = 20) => {
    try {
      const r = p(U)
      if (r.length === 0) return []
      const t = r[r.length - 1]
      if (!t) return []
      const c = p(B)
      w.set(!0)
      const n = C(g, m)
      let a
      c === 'popular'
        ? (a = k(n, P('likes', 'desc'), F(t.likes), L(e)))
        : (a = k(n, P('createdAt', 'desc'), F(t.createdAt), L(e)))
      const i = await D(a)
      if (i.empty) return []
      const d = new Set(),
        l = i.docs
          .map(o => {
            const s = o.data(),
              f = s.id || null
            return (
              f && $.set(f, o.id),
              {
                id: f || o.id,
                firestoreId: o.id,
                ...s,
                createdAt: s.createdAt?.toDate() || new Date()
              }
            )
          })
          .filter(o =>
            r.some(s => s.id === (o.id || o.firestoreId))
              ? !1
              : o.id
              ? d.has(o.id)
                ? !1
                : (d.add(o.id), !0)
              : !0
          )
      return U.update(o => [...o, ...l]), l
    } catch (r) {
      return console.error('Error loading more cards:', r), []
    } finally {
      w.set(!1)
    }
  },
  de = async e => {
    console.log('Attempting to like card (internal ID):', e)
    const r = p(y)
    if (!r)
      return (
        console.log('Like card failed: No user logged in'),
        u.set('You must be logged in to like cards'),
        !1
      )
    try {
      const t = await b(e)
      if (!t)
        return (
          console.error('Could not find Firestore document ID for card:', e),
          u.set('Card not found'),
          !1
        )
      console.log(`Found Firestore document ID: ${t} for internal ID: ${e}`)
      const c = R(g, m, t),
        n = await A(c)
      if (!n.exists())
        return (
          console.log('Card document not found:', t),
          u.set('Card not found'),
          !1
        )
      const a = n.data(),
        d = (a.likedBy || []).includes(r.uid)
      console.log('Current like status:', d, 'for user:', r.uid)
      const l = d ? (a.likes || 1) - 1 : (a.likes || 0) + 1
      return (
        await v(c, { likedBy: d ? H(r.uid) : x(r.uid), likes: l }),
        !d && a.userId !== r.uid && (await J({ ...a, id: e }, l)),
        U.update(o =>
          o.map(s => {
            if (s.id !== e) return s
            const f = d
              ? (s.likedBy || []).filter(h => h !== r.uid)
              : [...(s.likedBy || []), r.uid]
            return { ...s, likedBy: f, likes: l }
          })
        ),
        console.log('Like operation successful. New like status:', !d),
        !0
      )
    } catch (t) {
      return (
        console.error('Error liking card:', t),
        u.set('Failed to like card: ' + (t.message || 'Unknown error')),
        !1
      )
    }
  },
  ie = async (e, r) => {
    const t = p(y),
      c = p(M)
    if (!t) return u.set('You must be logged in to comment'), !1
    try {
      const n = await b(e)
      if (!n) return u.set('Card not found'), !1
      const a = R(g, m, n)
      if (!(await A(a)).exists()) return u.set('Card not found'), !1
      const d = t.photoURL || null
      console.log(`Adding comment with user photo: ${d}`)
      const l = {
        id: Date.now().toString(),
        userId: t.uid,
        username: c?.username || 'Anonymous',
        photoURL: d,
        text: r,
        createdAt: new Date()
      }
      return (
        await v(a, { comments: x(l), commentCount: O(1) }),
        U.update(o =>
          o.map(s =>
            s.id !== e
              ? s
              : {
                  ...s,
                  comments: [...(s.comments || []), l],
                  commentCount: (s.commentCount || 0) + 1
                }
          )
        ),
        !0
      )
    } catch (n) {
      return (
        console.error('Error adding comment:', n),
        u.set('Failed to add comment: ' + (n.message || 'Unknown error')),
        !1
      )
    }
  },
  le = async () => {
    try {
      w.set(!0), console.log('Starting comprehensive avatar repair process')
      const e = C(g, m),
        r = await D(e)
      if (r.empty) return { success: !0, cardsProcessed: 0, updated: 0 }
      const t = new Map()
      let c = new Set(),
        n = []
      console.log(
        `Processing ${r.docs.length} cards to identify missing avatars...`
      )
      for (const l of r.docs) {
        const o = l.data()
        let s = !1
        o.userId && !o.userPhotoURL && (c.add(o.userId), (s = !0)),
          o.comments &&
            o.comments.length > 0 &&
            o.comments.forEach(f => {
              f.userId && !f.photoURL && (c.add(f.userId), (s = !0))
            }),
          s && n.push({ id: l.id, data: o })
      }
      console.log(`Found ${c.size} unique users needing avatar updates`),
        console.log(`Found ${n.length} cards that need avatar updates`),
        console.log('Looking for existing avatar URLs in other cards...')
      for (const l of r.docs) {
        const o = l.data()
        o.userId &&
          o.userPhotoURL &&
          c.has(o.userId) &&
          (t.has(o.userId) ||
            (t.set(o.userId, o.userPhotoURL),
            console.log(
              `Found avatar for user ${o.userId} from card ${l.id}`
            ))),
          o.comments &&
            o.comments.length > 0 &&
            o.comments.forEach(s => {
              s.userId &&
                s.photoURL &&
                c.has(s.userId) &&
                (t.has(s.userId) ||
                  (t.set(s.userId, s.photoURL),
                  console.log(
                    `Found avatar for user ${s.userId} from comment in card ${l.id}`
                  )))
            })
      }
      console.log('Generating placeholder avatars for remaining users...')
      for (const l of c)
        if (!t.has(l)) {
          const o = `https://ui-avatars.com/api/?name=${l.substring(
            0,
            2
          )}&background=random&color=fff`
          t.set(l, o), console.log(`Generated placeholder avatar for user ${l}`)
        }
      console.log('Updating cards with found avatars...')
      let a = 0,
        i = 0,
        d = 0
      for (const l of n) {
        let o = !1
        const s = l.data
        if (
          (s.userId &&
            !s.userPhotoURL &&
            t.has(s.userId) &&
            ((s.userPhotoURL = t.get(s.userId)), (o = !0), i++),
          s.comments && s.comments.length > 0)
        ) {
          let f = !1
          ;(s.comments = s.comments.map(h =>
            h.userId && !h.photoURL && t.has(h.userId)
              ? (d++, (f = !0), { ...h, photoURL: t.get(h.userId) })
              : h
          )),
            f && (o = !0)
        }
        o && (await v(R(e, l.id), s), a++)
      }
      return (
        await j(p(B)),
        console.log(
          `Avatar repair completed: ${a} cards updated, ${i} user photos updated, ${d} comments updated`
        ),
        {
          success: !0,
          cardsProcessed: r.docs.length,
          cardsUpdated: a,
          userPhotosUpdated: i,
          commentsUpdated: d
        }
      )
    } catch (e) {
      return (
        console.error('Error repairing avatars:', e),
        { success: !1, error: e.message }
      )
    } finally {
      w.set(!1)
    }
  },
  ue = async () => {
    console.log('Starting comment photoURL migration...'), w.set(!0)
    try {
      const e = p(y)
      if (!e)
        return (
          console.error('No authenticated user'),
          { success: !1, error: 'You must be logged in' }
        )
      const r = e.uid,
        t = e.photoURL || null
      console.log(`Current user: ${r} with photo: ${t}`),
        t || console.warn('Current user has no profile picture')
      const c = C(g, m),
        n = await D(c)
      if (n.empty)
        return (
          console.log('No cards found'),
          { success: !0, cardsProcessed: 0, commentsUpdated: 0 }
        )
      let a = 0,
        i = 0,
        d = 0,
        l = 0
      const o = []
      for (const s of n.docs) {
        const f = s.data()
        if (!f.comments || f.comments.length === 0) {
          a++
          continue
        }
        const h = f.comments.filter(I => I.userId === r && !I.photoURL)
        if (h.length === 0) {
          a++
          continue
        }
        i++,
          console.log(
            `Processing card ${s.id} with ${h.length} comments by current user`
          )
        let S = !1
        const G = f.comments.map(
          I => (
            d++,
            I.userId === r && !I.photoURL && t
              ? (l++,
                (S = !0),
                console.log(
                  `Updating comment ${I.id} with current user's photo`
                ),
                { ...I, photoURL: t })
              : I
          )
        )
        if (S) {
          const I = R(g, m, s.id)
          o.push(
            v(I, { comments: G })
              .then(() => console.log(`Updated comments for card ${s.id}`))
              .catch(V => console.error(`Failed to update card ${s.id}:`, V))
          )
        }
        a++
      }
      return (
        await Promise.all(o),
        console.log(
          `Migration completed: Processed ${a} cards, updated ${l} comments`
        ),
        {
          success: !0,
          cardsProcessed: a,
          cardsWithComments: i,
          commentsProcessed: d,
          commentsUpdated: l
        }
      )
    } catch (e) {
      return (
        console.error('Error during comment photoURL migration:', e),
        { success: !1, error: e.message }
      )
    } finally {
      w.set(!1)
    }
  },
  fe = async (e, r) => {
    const t = p(y)
    if (!t) return u.set('You must be logged in to delete comments'), !1
    try {
      const c = await b(e)
      if (!c) return u.set('Card not found'), !1
      const n = R(g, m, c),
        a = await A(n)
      if (!a.exists()) return u.set('Card not found'), !1
      const i = a.data(),
        d = i.comments || [],
        l = d.find(o => o.id === r)
      return l
        ? l.userId !== t.uid && !ee({ ...i, id: e })
          ? (u.set('You can only delete your own comments'), !1)
          : (await v(n, {
              comments: d.filter(o => o.id !== r),
              commentCount: O(-1)
            }),
            U.update(o =>
              o.map(s =>
                s.id !== e
                  ? s
                  : {
                      ...s,
                      comments: (s.comments || []).filter(f => f.id !== r),
                      commentCount: Math.max((s.commentCount || 0) - 1, 0)
                    }
              )
            ),
            !0)
        : (u.set('Comment not found'), !1)
    } catch (c) {
      return (
        console.error('Error deleting comment:', c),
        u.set('Failed to delete comment: ' + (c.message || 'Unknown error')),
        !1
      )
    }
  },
  me = async (e, r) => {
    const t = p(y)
    if (!t) return u.set('You must be logged in to make cards private'), !1
    try {
      const c = await b(e)
      if (!c) return u.set('Card not found'), !1
      const n = R(g, m, c),
        a = await A(n)
      return a.exists()
        ? a.data().userId !== t.uid
          ? (u.set('You can only make your own cards private'), !1)
          : (await E(n), U.update(d => d.filter(l => l.id !== e)), !0)
        : (u.set('Card not found'), !1)
    } catch (c) {
      return (
        console.error('Error making card private:', c),
        u.set('Failed to make card private: ' + (c.message || 'Unknown error')),
        !1
      )
    }
  },
  ge = async e => {
    const r = p(y)
    if (!r) return u.set('You must be logged in to make cards private'), !1
    if (r.email !== T) return u.set('Only admins can perform this action'), !1
    try {
      const t = await b(e)
      if (!t) return u.set('Card not found'), !1
      const c = R(g, m, t)
      return (await A(c)).exists()
        ? (await E(c),
          U.update(a => a.filter(i => i.id !== e)),
          console.log(`Admin removed card ${e} from public gallery`),
          !0)
        : (u.set('Card not found'), !1)
    } catch (t) {
      return (
        console.error('Error making card private (admin):', t),
        u.set('Failed to make card private: ' + (t.message || 'Unknown error')),
        !1
      )
    }
  },
  ee = e => {
    const r = p(y)
    return !r || !e ? !1 : e.userId === r.uid
  },
  pe = e => {
    const r = p(y)
    return !r || !e || !e.likedBy
      ? !1
      : Array.isArray(e.likedBy) && e.likedBy.includes(r.uid)
  },
  he = Y([U, y], ([e, r]) =>
    r ? e.filter(t => t.likedBy && t.likedBy.includes(r.uid)) : []
  ),
  ye = Y([U, y], ([e, r]) => (r ? e.filter(t => t.userId === r.uid) : []))
export {
  ae as a,
  se as b,
  de as c,
  ge as d,
  me as e,
  ie as f,
  w as g,
  pe as h,
  ee as i,
  fe as j,
  ye as k,
  j as l,
  ue as m,
  B as n,
  u as o,
  U as p,
  K as q,
  le as r,
  ce as s,
  ne as t,
  he as u
}
