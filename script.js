// বিভাগের বিস্তারিত পপ-আপ খোলে
document.querySelectorAll('[data-open]').forEach((button) => {
  const dialog = document.getElementById(button.dataset.open);
  button.addEventListener('click', () => dialog.showModal());
  // বাইরে ক্লিক করলে বন্ধ হবে
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
});

// বাংলা ⇄ ইংরেজি (পেজ সবসময় বাংলায় শুরু হয়)
const items = Object.entries(EN).flatMap(([selector, texts]) =>
  [...document.querySelectorAll(selector)].map((el, i) => ({ el, en: texts[i] })));
items.forEach((item) => { item.bn = item.el.innerHTML; });

const langButton = document.querySelector('.lang');
langButton.addEventListener('click', () => {
  const toEnglish = document.documentElement.lang === 'bn';
  document.documentElement.lang = toEnglish ? 'en' : 'bn';
  // উল্টো ক্রমে ফেরানো হয়, যাতে ভেতরের ও বাইরের এলিমেন্ট ঠিক থাকে
  (toEnglish ? items : [...items].reverse()).forEach(({ el, en, bn }) => {
    if (en !== undefined) el.innerHTML = toEnglish ? en : bn;
  });
  langButton.textContent = toEnglish ? 'বাংলা' : 'English';
  langButton.lang = toEnglish ? 'bn' : 'en';
});

// মোবাইল মেনু
const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
const setMenu = (open) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

// ভিডিও: শুরুতে mute, বাটনে sound চালু/বন্ধ
const video = document.querySelector('.video video');
const sound = document.querySelector('.sound');
sound.addEventListener('click', () => {
  video.muted = !video.muted;
  sound.textContent = video.muted ? '🔇' : '🔊';
  sound.setAttribute('aria-pressed', !video.muted);
  if (!video.muted) video.play();
});
// স্ক্রল করে সরে গেলে ভিডিও থামবে, ফিরলে আবার চলবে
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) video.play().catch(() => {});
  else video.pause();
}, { threshold: 0.25 }).observe(video);

// স্ক্রল: প্রগ্রেস বার, হেডারের ছায়া, উপরে যাওয়ার বাটন, চলতি মেনু
const header = document.querySelector('.header');
const bar = document.querySelector('.progress');
const toTop = document.querySelector('.float__top');
const links = [...nav.querySelectorAll('a')];
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  header.classList.toggle('scrolled', scrollY > 10);
  toTop.classList.toggle('shown', scrollY > 500);
  const current = links.filter((a) => document.querySelector(a.hash).getBoundingClientRect().top < 160).pop();
  links.forEach((a) => a.classList.toggle('active', a === current));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Esc চাপলে মোবাইল মেনু বন্ধ
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// স্ক্রল করে আসলে কার্ডগুলো ভেসে ওঠে
const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('shown');
  reveal.unobserve(entry.target);
  // অ্যানিমেশন শেষে ক্লাস সরাই, যাতে hover ঠিক থাকে
  setTimeout(() => entry.target.classList.remove('reveal', 'shown'), 700);
}), { threshold: 0.1 });
document.querySelectorAll('.principal, .grant, .course, .info-list li, .map').forEach((el) => {
  el.classList.add('reveal');
  reveal.observe(el);
});

// PC-তে কল করা যায় না, তাই নম্বর দেখানো হয়; ফোনে সরাসরি কল যাবে
const callBox = document.getElementById('info-call');
document.querySelectorAll('.hero__actions a[href^="tel:"], .float__call').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    e.preventDefault();
    callBox.showModal();
  });
});
callBox.addEventListener('click', (e) => { if (e.target === callBox) callBox.close(); });
document.querySelectorAll('.copy').forEach((button) => {
  button.addEventListener('click', () => {
    navigator.clipboard.writeText(button.dataset.number)
      .then(() => { button.textContent = 'Copied ✓'; })
      .catch(() => { button.textContent = 'Select & copy'; });
  });
});
