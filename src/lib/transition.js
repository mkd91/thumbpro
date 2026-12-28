// Przejście między stronami (@view-transition w index.html): nazwy dla teczki, którą ktoś właśnie otwiera.
// Każda nazwa może być w dokumencie tylko raz, dlatego dostaje je dopiero kliknięta teczka: jej miniatury lecą na swoje
// miejsca na stronie twórcy. Przy powrocie nadaje je skrypt w index.html.
export const flyFrom = (folder) => {
  document.querySelectorAll('[data-land], [data-fly]').forEach((el) => (el.style.viewTransitionName = 'none'));
  folder.querySelectorAll('[data-fly]').forEach((el) => (el.style.viewTransitionName = el.dataset.fly));
};
