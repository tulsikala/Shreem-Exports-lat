(async function () {
  var links = Array.prototype.slice.call(document.querySelectorAll("a"));
  var target = links.filter(function (a) {
    var t = a.textContent || "";
    return t.indexOf("More about the company") >= 0 || t.indexOf("See the collection") >= 0;
  });
  var out = [];
  for (var k = 0; k < target.length; k++) {
    var a = target[k];
    a.focus();
    await new Promise(function (r) { setTimeout(r, 300); });
    var cs = getComputedStyle(a);
    var r = a.getBoundingClientRect();
    out.push({
      text: (a.textContent || "").trim(),
      outline: cs.outlineStyle + " " + cs.outlineWidth + " " + cs.outlineColor,
      active: document.activeElement === a,
      top: Math.round(r.top),
      visible: r.top >= 0 && r.bottom <= window.innerHeight
    });
  }
  return JSON.stringify(out);
})()
