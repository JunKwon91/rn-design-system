/* rn-design-system 문서 전용 스크립트
   1) <figure class="fig"><img ...></figure> : 이미지가 없으면 자리 표시
   2) <figure class="pair" data-name="Button" data-figma="…" data-figma-light="…" data-code="…" data-code-light="…">
      Figma 컴포넌트 시트와 example 앱 캡처를 나란히 두고 [다크 | 라이트]를 함께 바꾼다. */
{
  const holder = (txt) => { const d = document.createElement('div'); d.className = 'ph'; d.textContent = txt; return d; };

  const miss = (im) => {
    const fig = im.closest('figure');
    const bar = fig && fig.querySelector(':scope > .bar');
    if (bar) bar.remove();
    im.replaceWith(holder('Figma 이미지 준비 중'));
  };
  document.querySelectorAll('figure.fig img').forEach(im => {
    if (im.complete && im.naturalWidth === 0) setTimeout(() => miss(im));
    else im.addEventListener('error', () => miss(im), { once: true });
  });


  // 다크/라이트 전환: <figure class="fig"><img src="다크" data-light="라이트"></figure>
  document.querySelectorAll('figure.fig').forEach(fig => {
    const im = fig.querySelector('img[data-light]');
    if (!im) return;
    const dark = im.getAttribute('src'), light = im.dataset.light;
    const cap = fig.querySelector('figcaption');
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.innerHTML = '<div class="seg" role="group" aria-label="다크와 라이트 전환"><button type="button" data-t="dark" aria-pressed="true">다크</button><button type="button" data-t="light" aria-pressed="false">라이트</button></div>';
    fig.insertBefore(bar, fig.firstChild);
    bar.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      const lt = b.dataset.t === 'light';
      const cur = fig.querySelector('img');
      if (cur) cur.src = lt ? light : dark;
      if (cap) cap.textContent = cap.textContent.replace(/ · (다크|라이트)$/, ' · ' + (lt ? '라이트' : '다크'));
      bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    }));
  });

  // 번호 표식: <figure class="fig" data-marks="x,y;x,y"> (이미지 기준 %), 설명 표의 번호와 맞춘다
  document.querySelectorAll('figure.fig[data-marks]').forEach(fig => {
    const im = fig.querySelector('img');
    if (!im) return;
    const pos = document.createElement('div');
    pos.className = 'pos';
    im.replaceWith(pos);
    pos.appendChild(im);
    fig.dataset.marks.split(';').filter(Boolean).forEach((p, n) => {
      if (p === '-') return;
      const [x, y] = p.split(',').map(Number);
      const m = document.createElement('i');
      m.className = 'no';
      m.textContent = n + 1;
      m.style.left = 'clamp(12px, ' + x + '%, calc(100% - 12px))';
      m.style.top = 'clamp(12px, ' + y + '%, calc(100% - 12px))';
      m.setAttribute('aria-hidden', 'true');
      pos.appendChild(m);
    });
  });

  document.querySelectorAll('figure.pair').forEach(fig => {
    const d = fig.dataset;
    fig.textContent = '';
    const hasLight = !!(d.figmaLight || d.codeLight);
    const bar = document.createElement('div');
    bar.className = 'bar';
    if (hasLight) {
      bar.innerHTML = '<div class="seg" role="group" aria-label="다크와 라이트 전환"><button type="button" data-t="dark" aria-pressed="true">다크</button><button type="button" data-t="light" aria-pressed="false">라이트</button></div>';
      fig.appendChild(bar);
    }
    const two = document.createElement('div');
    two.className = 'two';
    const fg = document.createElement('div'); fg.className = 'side';
    fg.innerHTML = '<b class="plabel">Figma</b><div class="fg"></div><p></p>';
    const cd = document.createElement('div'); cd.className = 'side cd';
    cd.innerHTML = '<b class="plabel">코드 (example 앱)</b><div class="phone"><div class="view still"></div></div><p></p>';
    two.append(fg, cd);
    fig.appendChild(two);

    const put = (box, src, alt) => {
      box.textContent = '';
      if (!src) { box.appendChild(holder('이미지 없음')); return; }
      const im = document.createElement('img');
      im.src = src; im.alt = alt;
      im.addEventListener('error', () => im.replaceWith(holder('Figma 이미지 준비 중')), { once: true });
      box.appendChild(im);
    };
    const render = (t) => {
      const lt = t === 'light';
      put(fg.querySelector('.fg'), lt && d.figmaLight ? d.figmaLight : d.figma, d.name + ' Figma 컴포넌트');
      put(cd.querySelector('.view'), lt && d.codeLight ? d.codeLight : d.code, d.name + ' example 앱 화면');
      cd.querySelector('.view').classList.toggle('light', lt);
      fg.querySelector('p').textContent = 'Figma 컴포넌트 · ' + (lt && d.figmaLight ? '라이트' : '다크');
      cd.querySelector('p').textContent = 'iOS 시뮬레이터 캡처 · ' + (lt && d.codeLight ? '라이트' : '다크');
      bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === t)));
    };
    bar.querySelectorAll('button').forEach(b => b.addEventListener('click', () => render(b.dataset.t)));
    render('dark');
  });
}
