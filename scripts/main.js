const toggleButton = document.getElementById('darkModeToggle');
const icon = document.getElementById('modeIcon');
const images = document.querySelectorAll('.profile-carousel .carousel-item');
const menuButton = document.getElementById('toggleMenu');
const dropdown = document.getElementById('dropdown');
const heroStats = document.getElementById('heroStats');
const factList = document.getElementById('factList');
const formMessage = document.getElementById('formMessage');
let current = 0;

const stats = [
    { label: 'Kecamatan', value: '22' },
    { label: 'Desa & Kelurahan', value: '267' }
];

const facts = [
    'Boyolali berada di antara Gunung Merapi dan Merbabu.',
    'Daerah ini populer dengan julukan Kota Susu.',
    'Memiliki potensi wisata alam, budaya, dan kuliner lokal.'
];

stats.forEach((item) => {
    const statCard = document.createElement('div');
    statCard.className = 'stat-card';
    statCard.innerHTML = `<strong>${item.value}</strong><span>${item.label}</span>`;
    heroStats.appendChild(statCard);
});

facts.forEach((fact) => {
    const listItem = document.createElement('li');
    listItem.textContent = fact;
    factList.appendChild(listItem);
});

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        icon.textContent = '☀️';
    } else {
        icon.textContent = '🌙';
    }
});

setInterval(() => {
    images[current].classList.remove('active');
    current = (current + 1) % images.length;
    images[current].classList.add('active');
}, 3000);

menuButton.addEventListener('click', () => {
    const isOpen = dropdown.style.display === 'block';
    dropdown.style.display = isOpen ? 'none' : 'block';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
});

function handleSubmit(event) {
    event.preventDefault();
    formMessage.textContent = 'Terima kasih! Pesan Anda sudah diterima.';
    event.target.reset();
}
