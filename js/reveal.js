// Shows each .reveal section when 8% of it enters the screen, only once.
export function revealOnScroll({ document, IntersectionObserver }) {
  const observer = new IntersectionObserver(
    entries => {
      entries
        .filter(entry => entry.isIntersecting)
        .forEach(({ target }) => {
          target.classList.add('in');
          observer.unobserve(target);
        });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
