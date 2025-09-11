export function scrollToId(id, { behavior = "smooth", offset = 0 } = {}) {
  const el = document.getElementById(id);
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const top = window.scrollY + rect.top - offset;

  // убрал smooth по умолчанию, пусть будет auto
  window.scrollTo({ top, behavior });
}
