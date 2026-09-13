const sidebarLinks = document.querySelectorAll('.sidebar a');
const sections = [...document.querySelectorAll('.content section')];

window.addEventListener('scroll', () => {
  let active = null;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top < 160) active = section;
  });
  if (!active) return;
  sidebarLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${active.id}`);
  });
});
