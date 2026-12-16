const slides = [
  { title: 'We create<br><em>impactful campaigns</em>', description: 'Strategic advertising, creative communication and media solutions for stronger brands.', image: 'images/hero-workspace.jpg', alt: 'Creative workspace and advertising concept' },
  { title: 'Make your brand<br><em>stand out</em>', description: 'Clear brand stories and thoughtful creative ideas for meaningful connections.', image: 'images/outdoor-advertising.jpg', alt: 'Outdoor advertising concept' },
  { title: 'Ideas across<br><em>every medium</em>', description: 'Explore print, outdoor and audio-visual campaign possibilities.', image: 'images/video-campaign.jpg', alt: 'Audio visual campaign production' }
];
let currentSlide = 0;
const title = document.querySelector('#hero-title');
const description = document.querySelector('#hero-description');
const heroImage = document.querySelector('#hero-image');
const dots = [...document.querySelectorAll('.dot')];
function showSlide(index) {
  currentSlide = index;
  const slide = slides[index];
  title.innerHTML = slide.title;
  description.textContent = slide.description;
  heroImage.src = slide.image;
  heroImage.alt = slide.alt;
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}
dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.slide))));
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Website enquiry from ' + data.get('name'));
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\n\nMessage:\n${data.get('message')}`);
  window.location.href = `mailto:YOUR-EMAIL@example.com?subject=${subject}&body=${body}`;
});
