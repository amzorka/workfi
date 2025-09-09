export function scrollToId(id, { behavior = "smooth", offset = 0 } = {}) {
  const el = document.getElementById(id);
  if (!el) return;

  // поддержка смещения (если будет fixed-header)
  const rect = el.getBoundingClientRect();
  const top = window.pageYOffset + rect.top - offset;

  window.scrollTo({ top, behavior });
}
