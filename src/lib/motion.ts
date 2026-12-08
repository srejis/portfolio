
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealItems = document.querySelectorAll<HTMLElement>('[data-motion-reveal]');

if (revealItems.length && !motionPreference.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    const groupIndices = new Map<Element, number>();

    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);

      const item = target as HTMLElement;
      if (motionPreference.matches || item.contains(document.activeElement)) continue;

      const group = item.closest('[data-motion-group]');
      if (group) {
        const index = groupIndices.get(group) ?? 0;
        item.style.setProperty('--motion-reveal-index', String(index));
        groupIndices.set(group, index + 1);
      }

      item.classList.add('is-revealing');
    }
  }, { threshold: 0.1 });

  revealItems.forEach((item) => observer.observe(item));

  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) {
      document.querySelectorAll('.is-revealing').forEach((item) => item.classList.remove('is-revealing'));
    }
  });
}
