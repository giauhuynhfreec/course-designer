/* Bản đồ mặt máy: bấm một nút để xem tên và công dụng cạnh hình */
(function () {
  // Nút Paste lưu ảnh qua serve.sh, nên trên web thì ẩn đi.
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) document.documentElement.classList.add('no-paste');

  // Điện thoại: hình cửa sổ OBS rộng hơn màn hình, cuộn sẵn tới khung cần nhìn.
  Array.prototype.forEach.call(document.querySelectorAll('figure > svg[data-focus]'), function (s) {
    var f = s.parentNode;
    f.scrollLeft = s.dataset.focus * (f.scrollWidth - f.clientWidth);
  });

  var map = document.querySelector('.hotmap');
  if (!map) return;
  var svg = map.querySelector('svg'), info = map.querySelector('.hot-info');
  var items = Array.prototype.slice.call(svg.querySelectorAll('.hot'));
  var groups = { need: '✅ Cần cho live OBS', opt: '🟡 Tuỳ trường hợp', no: '⚪ Không dùng' };
  var photo = map.querySelector('.hot-photo svg'), marks = Array.prototype.slice.call(photo.querySelectorAll('.photo-marks > g'));
  var current = -1;

  function add(parent, tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  info.textContent = '';
  var body = add(info, 'div');
  add(body, 'p', 'hot-hint', '👆 Bấm vào một số trên bản vẽ để xem tên, công dụng và chỗ của nó trên máy thật.');
  var nav = add(info, 'div', 'hot-nav');
  add(nav, 'button', '', '← Trước').addEventListener('click', function () { show(current < 0 ? items.length - 1 : current - 1); });
  add(nav, 'button', '', 'Tiếp →').addEventListener('click', function () { show(current + 1); });
  Array.prototype.forEach.call(nav.children, function (b) { b.type = 'button'; });

  function show(i) {
    current = (i + items.length) % items.length;
    items.forEach(function (g, k) { g.classList.toggle('on', k === current); });
    var d = items[current].dataset;
    var mark = null;
    marks.forEach(function (g) { var on = g.dataset.n === d.n; g.classList.toggle('on', on); if (on) mark = g; });
    body.textContent = '';
    if (mark) body.appendChild(crop(mark));
    add(body, 'p', 'hot-name', d.n + '. ' + d.name);
    add(add(body, 'p'), 'span', 'hot-group ' + d.group, groups[d.group]);
    add(body, 'p', '', d.desc + (mark ? '' : ' (Ở mặt sau máy, không có trong ảnh.)'));
  }

  // Điện thoại: ảnh thật nằm dưới bản vẽ, ngoài màn hình, nên hiện phần ảnh quanh nút ngay trong thẻ.
  function crop(mark) {
    var b = mark.getBBox(), size = Math.max(b.width, b.height, 90) + 40;
    var c = photo.cloneNode(true);
    c.setAttribute('class', 'hot-crop');
    c.setAttribute('viewBox', [b.x + b.width / 2 - size / 2, b.y + b.height / 2 - size / 2, size, size].join(' '));
    c.removeAttribute('style');
    c.removeAttribute('role');
    c.removeAttribute('aria-label');
    c.setAttribute('aria-hidden', 'true');
    return c;
  }

  // Đi bằng bàn phím: cuộn lên nếu thẻ dính đang che nút được chọn.
  svg.addEventListener('focusin', function (e) {
    if (!e.target.matches(':focus-visible')) return;
    var over = info.getBoundingClientRect().bottom + 8 - e.target.getBoundingClientRect().top;
    if (over > 0) window.scrollBy(0, -over);
  });

  // Nút nhỏ khó bấm trúng trên điện thoại, nên chọn nút gần điểm bấm nhất.
  svg.addEventListener('click', function (e) {
    e.stopPropagation();
    var best = -1, min = 28;
    items.forEach(function (g, i) {
      Array.prototype.forEach.call(g.querySelectorAll('circle, rect'), function (s) {
        var r = s.getBoundingClientRect();
        var dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
        var dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < min) { min = dist; best = i; }
      });
    });
    if (best >= 0) show(best);
  });
  svg.addEventListener('keydown', function (e) {
    var i = items.indexOf(e.target);
    if (i >= 0 && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(i); }
  });
})();
