// ========== PROJECT DATA ==========
// DITO MO ILALAGAY ANG MGA PROJECTS MO
const projects = [
  {
    title: "Cafe Luna Logo",
    category: "branding",
    categoryLabel: "Branding",
    year: 2024,
    image: "https://picsum.photos/seed/logo1/800/600" // Placeholder image muna
  },
  {
    title: "Music Fest Poster",
    category: "poster",
    categoryLabel: "Poster",
    year: 2024,
    image: "https://picsum.photos/seed/poster1/800/600"
  },
  {
    title: "Character Illustration",
    category: "illustration",
    categoryLabel: "Illustration",
    year: 2023,
    image: "https://picsum.photos/seed/art1/800/600"
  },
  {
    title: "Brand Identity Design",
    category: "branding",
    categoryLabel: "Branding",
    year: 2023,
    image: "https://picsum.photos/seed/logo2/800/600"
  }
];

// ========== RENDER GALLERY ==========
const gallery = document.getElementById('gallery');

function renderProjects(filter = 'all') {
  const filtered = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  gallery.innerHTML = filtered.map(p => `
    <div class="artwork">
      <img src="${p.image}" alt="${p.title}" loading="lazy">
      <div class="overlay">
        <div>
          <h3>${p.title}</h3>
          <p>${p.categoryLabel} · ${p.year}</p>
        </div>
      </div>
    </div>
  `).join('');
}

// Initial render
renderProjects();

// ========== FILTER BUTTONS ==========
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});