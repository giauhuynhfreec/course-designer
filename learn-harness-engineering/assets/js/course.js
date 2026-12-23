/* course-designer — quiz, progress, result export, screenshots, figure zoom, figure copy/save, copy buttons, Mermaid */
(function () {
  var body = document.body;
  // 📋 Paste ghi file qua serve.sh, nên trên web (không phải localhost) thì ẩn đi.
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) document.documentElement.classList.add('no-paste');
  var course = body.getAttribute('data-course') || 'course';
  var lesson = body.getAttribute('data-lesson');
  var prefix = 'cd:' + course + ':';

  var store = {
    get: function (k) { try { return localStorage.getItem(prefix + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(prefix + k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(prefix + k); } catch (e) {} },
    clear: function () {
      try {
        Object.keys(localStorage).forEach(function (k) { if (k.indexOf(prefix) === 0) localStorage.removeItem(k); });
      } catch (e) {}
    }
  };
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function textOf(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function copyText(text, btn, label) {
    var done = function () { btn.textContent = 'Đã copy ✓'; setTimeout(function () { btn.textContent = label; }, 1500); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
  }

  /* Mermaid (loaded from CDN in the page; falls back to showing the source text offline) */
  if (window.mermaid && document.querySelector('.mermaid')) {
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    try {
      window.mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default', securityLevel: 'strict' });
      Promise.resolve(window.mermaid.run({ querySelector: '.mermaid' })).then(markPan, markPan);
    } catch (e) {}
  }

  /* Hình mà chữ còn dưới 8px khi ép vừa khung (sơ đồ rộng, hoặc điện thoại): giữ cỡ gốc và cho vuốt ngang (CSS .pan).
     svg.wide là cách làm riêng của khoá cũ, bỏ qua. */
  function markPan() {
    $all('main figure > svg[viewBox]:not(.wide), main figure .mermaid svg[viewBox]').forEach(function (svg) {
      var w = svg.viewBox.baseVal.width, fig = svg.closest('figure');
      var sizes = $all('text, tspan, .nodeLabel, .edgeLabel', svg).map(function (t) { return parseFloat(getComputedStyle(t).fontSize); });
      if (!w || !sizes.length) return;
      var box = getComputedStyle(fig);
      // Hình trong <details> đang đóng có bề rộng 0: ước theo main trừ lề của khung.
      var room = fig.clientWidth ? fig.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight)
        : document.querySelector('main').clientWidth - 70;
      var pan = Math.min.apply(null, sizes) * Math.min(1, room / w) < 8 && room < w * 0.92;
      svg.classList.toggle('pan', pan);
      fig.classList.toggle('pan', pan);
      svg.style.setProperty('--pan-w', Math.round(w * 0.92) + 'px');
    });
  }
  window.addEventListener('resize', markPan);
  markPan();

  /* Screenshot slots: show a placeholder until the learner drops the image file in place,
     or pastes it from the clipboard (📋 Paste saves the file through serve.sh) */
  function pasteShot(img, btn, label) {
    var src = img.getAttribute('src').split('?')[0];
    var path = new URL(src, location.href).pathname;
    var say = function (t) { btn.textContent = t; setTimeout(function () { btn.textContent = label; }, 3000); };
    if (!navigator.clipboard || !navigator.clipboard.read || !window.isSecureContext) {
      say('Trình duyệt không cho đọc clipboard, mở qua serve.sh (localhost)'); return;
    }
    navigator.clipboard.read().then(function (items) {
      var item = items.filter(function (it) { return it.types.some(function (t) { return t.indexOf('image/') === 0; }); })[0];
      if (!item) throw new Error('Clipboard không có ảnh');
      var type = item.types.filter(function (t) { return t.indexOf('image/') === 0; })[0];
      return item.getType(type);
    }).then(function (blob) {
      btn.textContent = 'Đang lưu…';
      return fetch('/__save-screenshot?path=' + encodeURIComponent(path), { method: 'POST', body: blob });
    }).then(function (res) {
      if (res.status === 404 || res.status === 501) throw new Error('Server chưa hỗ trợ lưu ảnh, chạy lại serve.sh');
      return res.json().then(function (data) { if (!data.ok) throw new Error(data.message); });
    }).then(function () {
      var fresh = img.cloneNode();
      fresh.src = src + '?t=' + Date.now();
      var slot = img.isConnected ? img : img._todo;
      var old = slot.nextElementSibling;
      if (old && old.classList.contains('shot-paste')) old.remove();
      slot.replaceWith(fresh);
      setupShot(fresh, src);
    }).catch(function (e) {
      say('⚠️ ' + (e && e.name === 'NotAllowedError' ? 'Chưa cho phép đọc clipboard' : (e.message || 'Lưu không được')));
    });
  }
  function shotButton(img, label, confirmFirst) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn ghost shot-paste';
    btn.textContent = label;
    btn.addEventListener('click', function () {
      if (confirmFirst && !confirm('Ghi đè ảnh hiện tại bằng ảnh trong clipboard?')) return;
      pasteShot(img, btn, label);
    });
    return btn;
  }
  function setupShot(img, src) {
    function fail() {
      var fig = img.closest('figure');
      var box = document.createElement('div');
      box.className = 'shot-todo';
      var title = document.createElement('strong');
      title.textContent = '📸 Chờ ảnh chụp: ' + (fig.getAttribute('data-todo') || img.alt || '');
      var path = document.createElement('div');
      path.innerHTML = 'Chụp màn hình vào clipboard rồi bấm Paste, hoặc lưu ảnh vào <code></code> rồi tải lại trang.';
      path.querySelector('code').textContent = src;
      box.appendChild(title);
      box.appendChild(path);
      box.appendChild(shotButton(img, '📋 Paste ảnh từ clipboard', false));
      img._todo = box;
      img.replaceWith(box);
    }
    function ready() {
      if (img.nextElementSibling && img.nextElementSibling.classList.contains('shot-paste')) return;
      img.insertAdjacentElement('afterend', shotButton(img, '📋 Paste lại', true));
    }
    if (img.complete) { if (img.naturalWidth === 0) fail(); else ready(); }
    else { img.addEventListener('error', fail); img.addEventListener('load', ready); }
  }
  $all('figure.shot img').forEach(function (img) { setupShot(img, img.getAttribute('src')); });

  /* Figure zoom: click an SVG, a rendered Mermaid diagram or a screenshot to view it full screen.
     Any click on the overlay, ✕ or Esc closes it. Screenshot slots still waiting for an image are skipped. */
  var zoom = null;
  function closeZoom() {
    if (!zoom || zoom.hidden) return;
    zoom.hidden = true;
    zoom.querySelector('.zoom-stage').innerHTML = '';
    document.documentElement.classList.remove('zoom-open');
  }
  function openZoom(visual, fig) {
    if (!zoom) {
      zoom = document.createElement('div');
      zoom.className = 'zoom-overlay';
      zoom.hidden = true;
      zoom.setAttribute('role', 'dialog');
      zoom.setAttribute('aria-modal', 'true');
      zoom.setAttribute('aria-label', 'Hình phóng to');
      zoom.innerHTML = '<button type="button" class="zoom-close" aria-label="Đóng hình phóng to">✕</button>' +
        '<div class="zoom-stage"></div><p class="zoom-caption"></p>';
      zoom.addEventListener('click', closeZoom);
      document.body.appendChild(zoom);
    }
    var copy = visual.cloneNode(true);
    copy.removeAttribute('width');
    copy.removeAttribute('height');
    copy.style.maxWidth = 'none';
    var stage = zoom.querySelector('.zoom-stage');
    stage.innerHTML = '';
    stage.appendChild(copy);
    var cap = fig.querySelector('figcaption');
    zoom.querySelector('.zoom-caption').textContent = cap ? textOf(cap) : '';
    zoom.hidden = false;
    document.documentElement.classList.add('zoom-open');
    zoom.querySelector('.zoom-close').focus();
  }
  document.addEventListener('click', function (e) {
    var fig = e.target.closest('main figure');
    if (!fig || e.target.closest('button, a, .shot-todo, figcaption')) return;
    var visual = fig.querySelector(':scope > svg, .mermaid svg, :scope > img');
    if (!visual || (visual.tagName === 'IMG' && !visual.naturalWidth)) return;
    openZoom(visual, fig);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeZoom(); });

  /* Right-click "Copy Image" for inline SVG and Mermaid figures (browsers only offer it for <img>).
     The SVG is cloned with computed styles inlined (so theme colours from CSS variables survive),
     Mermaid's HTML labels become SVG <text> (a canvas can't export foreignObject everywhere),
     then it is drawn at 2x on a canvas filled with the page background and written to the clipboard as PNG. */
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var STYLE_PROPS = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray',
    'stroke-linecap', 'stroke-linejoin', 'opacity', 'font-family', 'font-size', 'font-weight', 'font-style',
    'text-anchor', 'dominant-baseline', 'letter-spacing', 'visibility', 'display'];
  function isClear(c) { return !c || c === 'transparent' || /rgba\(.*,\s*0\)$/.test(c); }
  // Lines as the browser actually laid them out (covers <br> and CSS wrapping): group words by their top edge.
  function visualLines(root) {
    var lines = [], walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), node, m;
    while ((node = walker.nextNode())) {
      var re = /\S+/g;
      while ((m = re.exec(node.data))) {
        var range = document.createRange();
        range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
        var top = range.getBoundingClientRect().top;
        var line = lines.filter(function (l) { return Math.abs(l.top - top) < 3; })[0];
        if (line) line.words.push(m[0]); else lines.push({ top: top, words: [m[0]] });
      }
    }
    return lines.sort(function (a, b) { return a.top - b.top; }).map(function (l) { return l.words.join(' '); });
  }
  function labelToText(fo, orig) {
    var x = parseFloat(fo.getAttribute('x')) || 0, y = parseFloat(fo.getAttribute('y')) || 0;
    var w = parseFloat(fo.getAttribute('width')) || 0, h = parseFloat(fo.getAttribute('height')) || 0;
    var inner = orig.querySelector('span, div, p') || orig;
    var cs = getComputedStyle(inner);
    var lines = visualLines(orig);
    var size = parseFloat(cs.fontSize) || 14, lh = parseFloat(cs.lineHeight) || size * 1.5;
    // Edge labels ("Có", "Không") sit on a CSS background so the edge line doesn't run through the text.
    var bgEl = [orig].concat($all('*', orig)).filter(function (el) { return !isClear(getComputedStyle(el).backgroundColor); })[0];
    if (bgEl && lines.length) {
      var bgRect = document.createElementNS(SVG_NS, 'rect');
      bgRect.setAttribute('x', x); bgRect.setAttribute('y', y);
      bgRect.setAttribute('width', w); bgRect.setAttribute('height', h);
      bgRect.setAttribute('style', 'fill:' + getComputedStyle(bgEl).backgroundColor);
      fo.parentNode.insertBefore(bgRect, fo);
    }
    var text = document.createElementNS(SVG_NS, 'text');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'central');
    text.setAttribute('style', 'fill:' + cs.color + ';font-family:' + cs.fontFamily + ';font-size:' + size + 'px;font-weight:' + cs.fontWeight);
    lines.forEach(function (line, i) {
      var t = document.createElementNS(SVG_NS, 'tspan');
      t.setAttribute('x', x + w / 2);
      t.setAttribute('y', y + h / 2 + (i - (lines.length - 1) / 2) * lh);
      t.textContent = line;
      text.appendChild(t);
    });
    fo.replaceWith(text);
  }
  function svgToPng(svg) {
    // Size from the viewBox so the PNG is the same whether copied inline, on mobile or from the zoom overlay.
    var vb = svg.viewBox && svg.viewBox.baseVal, rect = svg.getBoundingClientRect();
    var w = Math.ceil(vb && vb.width ? vb.width : rect.width), h = Math.ceil(vb && vb.height ? vb.height : rect.height), scale = 2;
    var copy = svg.cloneNode(true);
    var src = [svg].concat($all('*', svg)), dst = [copy].concat($all('*', copy));
    src.forEach(function (el, i) {
      var cs = getComputedStyle(el);
      dst[i].setAttribute('style', (dst[i].getAttribute('style') || '') + ';' +
        STYLE_PROPS.map(function (p) { return p + ':' + cs.getPropertyValue(p); }).join(';'));
    });
    $all('foreignObject', copy).forEach(function (fo) { labelToText(fo, src[dst.indexOf(fo)]); });
    copy.setAttribute('xmlns', SVG_NS);
    // Declare the final pixel size (not w×h then upscale) so WebKit rasterizes sharp.
    copy.setAttribute('width', w * scale);
    copy.setAttribute('height', h * scale);
    if (!copy.getAttribute('viewBox')) copy.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    copy.style.maxWidth = 'none';
    var url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy));
    var bg = getComputedStyle(svg.closest('figure, .zoom-overlay') || body).backgroundColor;
    if (isClear(bg)) bg = getComputedStyle(body).backgroundColor;
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () {
        var canvas = document.createElement('canvas');
        canvas.width = w * scale; canvas.height = h * scale;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        try { canvas.toBlob(function (b) { b ? resolve(b) : reject(new Error('toBlob trả về rỗng')); }, 'image/png'); }
        catch (e) { reject(e); }
      };
      img.onerror = function () { reject(new Error('Không vẽ được SVG')); };
      img.src = url;
    });
  }
  var toast = null, toastTimer = null;
  function showToast(msg) {
    if (!toast) { toast = document.createElement('div'); toast.className = 'img-toast'; toast.setAttribute('role', 'status'); body.appendChild(toast); }
    toast.textContent = msg; toast.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.hidden = true; }, 2200);
  }
  function copySvgImage(svg) {
    if (!navigator.clipboard || !navigator.clipboard.write || !window.ClipboardItem || !window.isSecureContext) {
      showToast('Trình duyệt không cho ghi ảnh vào clipboard, mở khoá học qua serve.sh (localhost)'); return;
    }
    // Pass a Promise to ClipboardItem so Safari still sees the click as the user gesture.
    var png = new Promise(function (resolve) { resolve(svgToPng(svg)); }); // a sync throw becomes a rejection → toast
    navigator.clipboard.write([new ClipboardItem({ 'image/png': png })])
      .then(function () { showToast('Đã copy hình ✓'); },
        function (e) { showToast('Không copy được hình: ' + (e && e.message || e)); });
  }
  // File name from the SVG <title> (or figure caption), without Vietnamese diacritics, prefixed by the lesson id.
  function imageFileName(svg) {
    var t = svg.querySelector('title'), fig = svg.closest('figure');
    var cap = fig && fig.querySelector('figcaption');
    var name = textOf(t || cap || { textContent: '' }) || (zoom && !zoom.hidden ? textOf(zoom.querySelector('.zoom-caption')) : '');
    var slug = name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (slug.length > 60) slug = slug.slice(0, 61).replace(/-[^-]*$/, ''); // cut at a word boundary
    return [lesson || course, slug || 'hinh'].join('-') + '.png';
  }
  // Saves to the browser's download folder (Downloads by default); browsers don't let a page pick the folder.
  function saveSvgImage(svg) {
    var name = imageFileName(svg);
    new Promise(function (resolve) { resolve(svgToPng(svg)); }).then(function (blob) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name;
      body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
      showToast('Đang tải ' + name + ' về thư mục Downloads');
    }, function (e) { showToast('Không lưu được hình: ' + (e && e.message || e)); });
  }
  var imgMenu = null;
  function closeImgMenu() { if (imgMenu) imgMenu.hidden = true; }
  document.addEventListener('contextmenu', function (e) {
    var svg = e.target.closest('main figure > svg, main figure .mermaid svg, .zoom-stage > svg');
    if (!svg) { closeImgMenu(); return; }
    e.preventDefault();
    if (!imgMenu) {
      imgMenu = document.createElement('div');
      imgMenu.className = 'img-menu'; imgMenu.setAttribute('role', 'menu');
      imgMenu.innerHTML = '<button type="button" role="menuitem" data-act="copy">Copy Image</button>' +
        '<button type="button" role="menuitem" data-act="save">Save Image to Downloads</button>';
      imgMenu.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var btn = ev.target.closest('button');
        if (!btn) return;
        closeImgMenu();
        (btn.getAttribute('data-act') === 'save' ? saveSvgImage : copySvgImage)(imgMenu.target);
      });
      body.appendChild(imgMenu);
    }
    imgMenu.target = svg;
    imgMenu.hidden = false;
    var mw = imgMenu.offsetWidth, mh = imgMenu.offsetHeight;
    imgMenu.style.left = Math.min(e.clientX, innerWidth - mw - 4) + 'px';
    imgMenu.style.top = Math.min(e.clientY, innerHeight - mh - 4) + 'px';
    imgMenu.querySelector('button').focus();
  });
  document.addEventListener('click', closeImgMenu, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeImgMenu(); });
  window.addEventListener('scroll', closeImgMenu, true);
  window.addEventListener('resize', closeImgMenu);

  /* Copy buttons on code and prompt blocks (text is read before the button is added) */
  $all('pre').forEach(function (pre) {
    if (pre.classList.contains('mermaid')) return;
    var text = (pre.querySelector('code') || pre).textContent.replace(/\n+$/, '');
    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () { copyText(text, btn, 'Copy'); });
    pre.appendChild(btn);
  });

  /* Quiz */
  var quizzes = $all('.quiz');
  function readAnswer(q) {
    var saved = store.get('quiz:' + q.getAttribute('data-qid'));
    if (!saved) return null;
    try { return JSON.parse(saved); } catch (e) { return null; }
  }
  function tally() {
    var answered = 0, correct = 0;
    quizzes.forEach(function (q) { var a = readAnswer(q); if (a) { answered++; if (a.ok) correct++; } });
    return { c: correct, a: answered, t: quizzes.length };
  }
  function updateScore() {
    if (!quizzes.length) return;
    var s = tally();
    $all('.quiz-score').forEach(function (el) {
      el.textContent = s.a === s.t ? 'Đúng ' + s.c + '/' + s.t : 'Đã làm ' + s.a + '/' + s.t + ' · đúng ' + s.c;
    });
    if (lesson && s.a) store.set('score:' + lesson, JSON.stringify(s));
  }
  function applyAnswer(q, idx) {
    var opts = $all('.opt', q);
    var picked = opts[idx];
    if (!picked) return false;
    var ok = picked.getAttribute('data-correct') === 'true';
    opts.forEach(function (o) {
      o.disabled = true;
      if (o.getAttribute('data-correct') === 'true') o.classList.add('correct');
    });
    if (!ok) picked.classList.add('wrong');
    q.classList.add('answered');
    if (!q.querySelector('.retry')) {
      var retry = document.createElement('button');
      retry.className = 'retry'; retry.type = 'button'; retry.textContent = 'Làm lại câu này';
      retry.addEventListener('click', function () {
        store.del('quiz:' + q.getAttribute('data-qid'));
        opts.forEach(function (o) { o.disabled = false; o.classList.remove('correct', 'wrong'); });
        q.classList.remove('answered'); retry.remove(); updateScore();
      });
      q.appendChild(retry);
    }
    return ok;
  }
  quizzes.forEach(function (q, qi) {
    if (!q.getAttribute('data-qid')) q.setAttribute('data-qid', (lesson || 'x') + '-q' + (qi + 1));
    var key = 'quiz:' + q.getAttribute('data-qid');
    $all('.opt', q).forEach(function (opt, i) {
      opt.type = 'button';
      opt.addEventListener('click', function () {
        var ok = applyAnswer(q, i);
        store.set(key, JSON.stringify({ i: i, ok: ok }));
        updateScore();
      });
    });
    var saved = readAnswer(q);
    if (saved) applyAnswer(q, saved.i);
  });
  updateScore();

  /* Export this lesson's result as text the learner can paste to the AI */
  $all('.copy-results').forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var s = tally();
      var title = textOf(document.querySelector('h1') || document.createElement('h1'));
      var lines = ['Kết quả bài ' + lesson + ' · ' + title + ' (khoá ' + course + ')'];
      lines.push('Quiz: đúng ' + s.c + '/' + s.t + (s.a < s.t ? ' (mới làm ' + s.a + '/' + s.t + ')' : ''));
      var wrong = [], skipped = [];
      quizzes.forEach(function (q) {
        var a = readAnswer(q);
        var qid = q.getAttribute('data-qid');
        var question = textOf(q.querySelector('.q') || q);
        if (!a) { skipped.push('- ' + qid + ': ' + question); return; }
        if (a.ok) return;
        var opts = $all('.opt', q);
        var right = opts.filter(function (o) { return o.getAttribute('data-correct') === 'true'; })[0];
        wrong.push('- ' + qid + ': ' + question + ' — mình chọn "' + textOf(opts[a.i]) + '", đúng là "' + (right ? textOf(right) : '?') + '"');
      });
      lines.push(wrong.length ? 'Câu sai:\n' + wrong.join('\n') : 'Câu sai: không có');
      if (skipped.length) lines.push('Chưa làm:\n' + skipped.join('\n'));
      lines.push('Hoàn thành bài: ' + (store.get('done:' + lesson) || 'chưa'));
      copyText(lines.join('\n'), btn, label);
    });
  });

  /* Lesson completion */
  $all('.complete-btn').forEach(function (btn) {
    function render() {
      var done = store.get('done:' + lesson);
      btn.classList.toggle('is-done', !!done);
      btn.textContent = done ? '✅ Đã hoàn thành (' + done + ')' : 'Đánh dấu hoàn thành bài';
    }
    btn.addEventListener('click', function () {
      if (store.get('done:' + lesson)) store.del('done:' + lesson);
      else store.set('done:' + lesson, new Date().toISOString().slice(0, 10));
      render(); markJourney();
    });
    render();
  });

  /* Journey map */
  function markJourney() {
    $all('.journey a[data-lesson]').forEach(function (a) {
      var id = a.getAttribute('data-lesson');
      a.classList.toggle('done', !!store.get('done:' + id));
      a.classList.toggle('current', id === lesson);
    });
  }
  markJourney();

  /* Index: lesson list + overall progress */
  function scoreLabel(raw) {
    if (!raw) return '';
    try {
      var s = JSON.parse(raw);
      return s.a === s.t ? ' · quiz ' + s.c + '/' + s.t : ' · quiz đã làm ' + s.a + '/' + s.t;
    } catch (e) { return ''; }
  }
  var items = $all('.lesson-list li[data-lesson]');
  if (items.length) {
    var doneCount = 0;
    items.forEach(function (li) {
      var id = li.getAttribute('data-lesson');
      var done = store.get('done:' + id);
      if (done) doneCount++;
      li.classList.toggle('done', !!done);
      var status = li.querySelector('.status');
      if (status) status.textContent = (done ? '✅ ' + done : '⬜ Chưa học') + scoreLabel(store.get('score:' + id));
    });
    $all('.progress > span').forEach(function (bar) { bar.style.width = Math.round(doneCount * 100 / items.length) + '%'; });
    $all('.progress-label').forEach(function (el) { el.textContent = 'Hoàn thành ' + doneCount + '/' + items.length + ' bài'; });
  }
  $all('#reset-progress').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (confirm('Xoá toàn bộ tiến độ và kết quả quiz của khoá này trên trình duyệt này?')) { store.clear(); location.reload(); }
    });
  });
})();
