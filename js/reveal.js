// Mostra cada seção com .reveal quando 8% dela entra na tela, uma vez só.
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
