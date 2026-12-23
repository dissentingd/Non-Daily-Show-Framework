for (const b of document.querySelectorAll('[data-share]')) {
  b.hidden = false;
  b.addEventListener('click', async () => {
    const url = document.querySelector('link[rel=canonical]').href;
    try {
      if (navigator.share) await navigator.share({ title: document.title, url });
      else { await navigator.clipboard.writeText(url); b.textContent = 'Link copied'; }
    } catch (e) { if (e.name !== 'AbortError') b.textContent = url; }
  });
}
