// Keep the selected chapter visible when the previous phone screenshot collapses.
const chapters = [...document.querySelectorAll('.story details')];
for (const chapter of chapters) {
  chapter.querySelector('summary').addEventListener('click', event => {
    event.preventDefault();
    if (chapter.open) return;
    for (const item of chapters) item.open = item === chapter;
    if (matchMedia('(max-width:720px)').matches) chapter.scrollIntoView({block:'start'});
  });
}
