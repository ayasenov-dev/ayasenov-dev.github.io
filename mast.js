// Draws the lattice mast beside the page. Each painted band is one section.
(function () {
  var mast = document.querySelector('.mast'), svg = mast.querySelector('svg');
  var sections = document.querySelectorAll('main section');
  function draw() {
    var W = mast.clientWidth, H = mast.clientHeight, c = W / 2, small = W < 100;
    var top = small ? 84 : 120, w0 = small ? 6 : 17, w1 = W / 2 - (small ? 5 : 12);
    var origin = mast.getBoundingClientRect().top;
    function half(y) { return w0 + (w1 - w0) * (y - top) / (H - top); }
    var cuts = [top];
    for (var i = 1; i < sections.length; i++)
      cuts.push(sections[i].getBoundingClientRect().top - origin + (small ? 50 : 70));
    cuts.push(H);
    var out = '';
    for (i = 0; i < cuts.length - 1; i++) {
      var y0 = cuts[i], y1 = cuts[i + 1], k = i % 2 ? 'b' : 'a', d = '';
      var n = Math.max(1, Math.round((y1 - y0) / (half((y0 + y1) / 2) * 1.9))), s = (y1 - y0) / n;
      for (var j = 0; j < n; j++) {
        var a = y0 + j * s, b = a + s, p = half(a), q = half(b);
        d += 'M' + (c - p) + ' ' + a + 'H' + (c + p) + 'L' + (c - q) + ' ' + b + 'M' + (c - p) + ' ' + a + 'L' + (c + q) + ' ' + b;
      }
      out += '<path class="' + k + '" d="' + d + '"/><path class="leg ' + k + '" d="M' +
        (c - half(y0)) + ' ' + y0 + 'L' + (c - half(y1)) + ' ' + y1 + 'M' + (c + half(y0)) + ' ' + y0 + 'L' + (c + half(y1)) + ' ' + y1 + '"/>';
    }
    var u = small ? 0.38 : 1, t = top;
    function box(x, y, w, h) { return '<rect class="kit" x="' + (c + x * u) + '" y="' + (t + y * u) + '" width="' + w * u + '" height="' + h * u + '" rx="' + 3 * u + '"/>'; }
    // rod, light, sector antennas, microwave dish
    out += '<path class="rod" d="M' + c + ' ' + t + 'V' + (t - 62 * u) + 'M' + (c - 48 * u) + ' ' + (t + 40 * u) + 'H' + (c + 48 * u) + '"/>' +
      box(-64, -8, 18, 96) + box(46, -8, 18, 96) +
      '<circle class="halo" cx="' + c + '" cy="' + (t - 66 * u) + '" r="' + 22 * u + '"/><circle class="lamp" cx="' + c + '" cy="' + (t - 66 * u) + '" r="' + 8 * u + '"/>' +
      '<circle class="kit" cx="' + (c + 30 * u) + '" cy="' + (t + 150 * u) + '" r="' + 27 * u + '"/><circle class="kit" cx="' + (c + 30 * u) + '" cy="' + (t + 150 * u) + '" r="' + 5 * u + '"/>';
    svg.innerHTML = out;
  }
  draw();
  new ResizeObserver(draw).observe(mast);
  if (document.fonts) document.fonts.ready.then(draw);
})();
