const $ = selector => document.querySelector(selector);
const menu = $('dialog');
$('#open').onclick = () => menu.showModal();
menu.onclick = event => {
  if (event.target.closest('a') || event.target === menu) menu.close();
};
const chapters = [...document.querySelectorAll('[data-song]')];
const audio = $('audio');
const sound = $('#sound');
let active, enabled = false, token = 0;
function label() {
  sound.setAttribute('aria-pressed', String(enabled));
  $('#sound span').textContent = enabled ? 'Звук вкл.' : 'Звук выкл.';
}
async function play() {
  const request = ++token;
  $('output').textContent = '';
  if (!enabled) return audio.pause();
  const url = 'media/' + active.dataset.song + '.mp3';
  if (audio.getAttribute('src') !== url) audio.src = url;
  try {
    await audio.play();
  } catch {
    if (request !== token) return;
    enabled = false;
    label();
    $('output').textContent = 'Не удалось включить звук. Попробуйте ещё раз.';
  }
}
sound.onclick = () => { enabled = !enabled; label(); play(); };
let frame;
function update() {
  frame = 0;
  let next = chapters[0];
  for (const chapter of chapters) {
    if (chapter.getBoundingClientRect().top > innerHeight * .48) break;
    next = chapter;
  }
  if (next !== active) {
    active = next;
    $('#current').textContent = active.dataset.title;
    if (enabled && !document.hidden) play();
  }
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = 'scaleX(' + Math.max(0,Math.min(1,scrollY / max)) + ')';
}
function schedule(){ if (!frame) frame = requestAnimationFrame(update); }
addEventListener('scroll', schedule, {passive:true});
addEventListener('resize', schedule);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { token++; audio.pause(); }
  else if (enabled) play();
});
update();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('seen');
      observer.unobserve(entry.target);
    }
  }, {rootMargin:"0px 0px -14% 0px"});
  chapters.forEach(el => observer.observe(el));
}
