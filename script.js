// モバイルメニュー
const menuBtn = document.getElementById('menuBtn');
const navList = document.getElementById('navList');
menuBtn.addEventListener('click', () => navList.classList.toggle('open'));
navList.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navList.classList.remove('open')));

// スクロールでフェードイン
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// 数字カウントアップ
const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target;
    const target = parseFloat(el.dataset.count);
    const decimals = (el.dataset.count.split('.')[1] || '').length;
    const start = target > 1000 ? 1900 : 0;
    const duration = 1400;
    const t0 = performance.now();
    const tick = now => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = start + (target - start) * eased;
      el.textContent = decimals ? v.toFixed(decimals) : (el.hasAttribute('data-raw') ? Math.round(v) : Math.round(v).toLocaleString());
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
});
document.querySelectorAll('[data-count]').forEach(el => countIO.observe(el));

// フォーム（デモ）
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById('formMsg');
  const invalid = [...form.querySelectorAll('[required]')].find(f => !f.value.trim() || !f.checkValidity());
  msg.style.display = 'block';
  if (invalid) {
    msg.style.background = '#fee2e2'; msg.style.color = '#b91c1c';
    msg.textContent = '必須項目を正しく入力してください。';
    invalid.focus();
    return;
  }
  msg.style.background = ''; msg.style.color = '';
  msg.textContent = 'お問い合わせありがとうございます。担当者より2営業日以内にご連絡いたします。（デモ）';
  form.reset();
});
