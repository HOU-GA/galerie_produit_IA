// Bascule de thème
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Vérifie le thème stocké
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
    themeToggle.textContent = '☀️ Mode Clair';
}

// Gestion du clic
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    
    themeToggle.textContent = isDark ? '☀️ Mode Clair' : '🌙 Mode Sombre';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Animation des cartes au chargement
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.style.opacity = '0';
    });
});