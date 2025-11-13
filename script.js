// -------------------------
// Skill Project Toggle
// -------------------------
const skills = document.querySelectorAll('.skill'); // All skill buttons
const projects = document.querySelectorAll('.project'); // All project sections
const scroll_down = document.querySelectorAll('.scroll_down'); // Scroll down new layers showing up

skills.forEach(skill => {
  skill.addEventListener('click', () => {
    const projectId = skill.getAttribute('data-project'); // Get linked project id

    projects.forEach(p => {
      if (p.id === projectId) {
        // Toggle current project section
        p.style.display = p.style.display === 'block' ? 'none' : 'block';
      } else {
        // Hide all other project sections
        p.style.display = 'none';
      }
    });
  });
});


