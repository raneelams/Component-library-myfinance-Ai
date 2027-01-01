import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Scroll-into-view trigger for chart/progress entrance animation.
 * Reduced motion (or animated=false): shown immediately, no animation.
 * Bind `root` to the component's outer element; gate animated styles on `shown`.
 */
export function useInView(animated = true) {
  const reduced = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const shown = ref(!animated || reduced)
  const root = ref<HTMLElement | null>(null)
  let io: IntersectionObserver | undefined
  onMounted(() => {
    if (shown.value) return
    if (!('IntersectionObserver' in window) || !root.value) { shown.value = true; return }
    io = new IntersectionObserver((entries) => {
      if (entries.some(e => e.isIntersecting)) { shown.value = true; io?.disconnect() }
    }, { threshold: 0.3 })
    io.observe(root.value)
  })
  onBeforeUnmount(() => io?.disconnect())
  return { root, shown }
}
