// Nuxt 2 middleware/authority.js karsiligi.
// Nuxt 2: context.req / context.$cookie / context.redirect
// Nuxt 3+: defineNuxtRouteMiddleware + useCookie (SSR+client ayrimi gereksiz)
const BLOCKED = [48, 54, 56, 62]

/*
 * Engelli kullanicilara SAYFA BAZINDA verilen istisnalar.
 * 48/54/56: Sale Customers -- musteri ekleyebilsinler (menulerinde zaten
 * vardi, ama tiklayinca ana sayfaya donuyordu). 62'nin menusunde yok, ona
 * acilmadi. Diger korumali sayfalar kapali kalir.
 */
const ALLOWED_PATHS: Record<number, string[]> = {
  48: ["/customer/mekmar"],
  54: ["/customer/mekmar"],
  56: ["/customer/mekmar"],
}

export default defineNuxtRouteMiddleware((to) => {
  const userId = Number(useCookie<string>("userId").value)
  if (!BLOCKED.includes(userId)) return

  const path = to.path.replace(/\/+$/, "")
  if (ALLOWED_PATHS[userId]?.includes(path)) return

  return navigateTo("/")
})
