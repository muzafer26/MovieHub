import { createCard } from './card.js';

export function createRow(title, items) {
  const section = document.createElement('section');
  section.className = 'section container';

  const header = document.createElement('div');
  header.className = 'section-header';
  
  const h2 = document.createElement('h2');
  h2.className = 'section-title';
  h2.textContent = title;

  const scrollContainer = document.createElement('div');
  scrollContainer.className = 'horizontal-scroll';

  items.forEach(item => {
    const card = createCard(item);
    // Adjust card style for row
    card.style.flex = '0 0 var(--card-width)';
    scrollContainer.appendChild(card);
  });

  header.appendChild(h2);
  section.appendChild(header);
  section.appendChild(scrollContainer);

  return section;
}
