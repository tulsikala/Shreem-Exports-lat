(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
  await new Promise((r) => setTimeout(r, 800));
  const imgs = [...document.querySelectorAll('img')];
  const bad = [];
  for (const im of imgs) {
    const r = im.getBoundingClientRect();
    if (r.width === 0) continue;
    if (im.naturalWidth < r.width) {
      bad.push({
        alt: im.alt,
        src: (im.currentSrc || im.src).slice(0, 140),
        natural: im.naturalWidth + 'x' + im.naturalHeight,
        shown: Math.round(r.width) + 'x' + Math.round(r.height),
      });
    }
  }
  return JSON.stringify(bad, null, 1);
})()
