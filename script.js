// Animación de entrada al hacer scroll
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.style.opacity = 1;
  });
});
sections.forEach(section => observer.observe(section));

// carga dinámica de proyectos
fetch('data.json')
  .then(res => res.json())
  .then(projects => {
    const list = document.getElementById('project-list');
    projects.forEach(p => {
      const el = document.createElement('div');
      el.className = 'project';
      el.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3 style="color: var(--accent-yellow)">${p.name}</h3>
        <p style="color: var(--accent-orange)">${p.description}</p>
        <a href="${p.link}" target="_blank" style="color: var(--accent-green)">Ver proyecto</a>
      `;
      list.appendChild(el);
    });
  });
