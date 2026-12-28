/* Language links and the story work without scripts; persistence is optional. */
(() => {
  try { localStorage.setItem('portfolio-language', document.documentElement.lang); }
  catch { /* Blocked storage does not prevent reading or navigating the case. */ }

  // Both translations share section IDs, including the video links in the READMEs.
  const links = document.querySelectorAll('.case-language a');
  function keepSection() {
    const hash = document.getElementById(location.hash.slice(1)) ? location.hash : '';
    for (const link of links) link.hash = hash;
  }
  keepSection();
  window.addEventListener('hashchange', keepSection);
})();
