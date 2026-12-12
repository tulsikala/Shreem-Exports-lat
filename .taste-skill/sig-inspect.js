(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 150));
  }
  await new Promise((r) => setTimeout(r, 1200));
  const imgs = [...document.querySelectorAll('article img')].filter((i) => i.naturalWidth > 0);
  const sig = (i) => {
    const c = document.createElement('canvas'); c.width = 32; c.height = 32;
    const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high';
    x.fillStyle = '#808080'; x.fillRect(0, 0, 32, 32); x.drawImage(i, 0, 0, 32, 32);
    return x.getImageData(0, 0, 32, 32).data;
  };
  const out = [];
  for (const i of imgs) out.push({ alt: i.alt, nat: i.naturalWidth + 'x' + i.naturalHeight, sig: sig(i) });
  const pairs = [];
  for (let a = 0; a < out.length; a++) for (let b = a + 1; b < out.length; b++) {
    let strong = 0, sum = 0;
    for (let k = 0; k < 1024; k++) {
      const d = Math.max(Math.abs(out[a].sig[k * 4] - out[b].sig[k * 4]), Math.abs(out[a].sig[k * 4 + 1] - out[b].sig[k * 4 + 1]), Math.abs(out[a].sig[k * 4 + 2] - out[b].sig[k * 4 + 2]));
      sum += d; if (d > 40) strong++;
    }
    pairs.push({ a: out[a].alt, b: out[b].alt, strong, mean: +(sum / 1024).toFixed(1), match: strong <= 6 && sum / 1024 <= 8 });
  }
  return JSON.stringify({ imgs: out.map(({ alt, nat }) => ({ alt, nat })), pairs }, null, 1);
})()
