(() => {
  const tracks = [
    ['책갈피', '펠트 피아노'], ['여백', '재즈 트리오'], ['볕 드는 서가', '보사노바'],
    ['한지', '국악'], ['숲길', '어쿠스틱 포크'], ['회전 서가', '현악 왈츠'],
    ['연필 자국', '로파이 힙합'], ['파란 링크', '일렉트로니카'], ['숨은 문서', '칩튠'],
    ['야간 버스', '시티팝'], ['새벽 두 시', 'R&B'], ['마지막 색인', '탱고'],
  ];
  const key = 'hwikipedia.album.v1';
  const audio = new Audio();
  const album = document.querySelector('#album');
  const trigger = document.querySelector('#bgm');
  const play = album.querySelector('#play');
  const repeat = album.querySelector('#repeat');
  const now = album.querySelector('#now');
  const list = album.querySelector('.tracks');
  const [seek, volume] = album.querySelectorAll('input');
  const [elapsed, total] = album.querySelectorAll('time');
  const pad = n => String(n).padStart(2, '0');
  const clock = t => Math.floor(t / 60) + ':' + pad(Math.floor(t % 60));
  let index = 0;
  const rows = tracks.map(([title, genre], i) => {
    const row = document.createElement('button');
    row.innerHTML = `<span>${pad(i + 1)}</span><b>${title}</b><span>${genre}</span>`;
    row.onclick = () => select(i, 0, true);
    list.append(row);
    return row;
  });

  function render() {
    const active = !audio.paused;
    play.classList.toggle('playing', active);
    play.setAttribute('aria-label', active ? '일시정지' : '재생');
    trigger.classList.toggle('playing', active);
    trigger.querySelector('span').textContent = active ? tracks[index][0] : 'BGM';
    repeat.textContent = audio.loop ? '한 곡 반복' : '전체 반복';
    now.textContent = pad(index + 1) + ' · ' + tracks[index][0];
    rows.forEach((row, i) => row.setAttribute('aria-current', String(i === index)));
  }

  // Keep the current track in view on skip, reopen and rotation without scrolling the page.
  function revealTrack() {
    if (!list.clientHeight) return;
    const row = rows[index];
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
    }
  }
  new ResizeObserver(revealTrack).observe(list);

  function start() {
    audio.play().catch(error => {
      if (error.name === 'AbortError') return;
      render();
      now.textContent += error.name === 'NotAllowedError' ? ' · 재생을 눌러 주세요' : ' · 불러오기 실패';
    });
  }

  function select(i, time, autoplay) {
    index = (i + tracks.length) % tracks.length;
    audio.src = '/music/' + pad(index + 1) + '.mp3';
    audio.currentTime = time;
    seek.disabled = true;
    seek.value = 0;
    elapsed.textContent = clock(time);
    total.textContent = '0:00';
    render();
    revealTrack();
    if (autoplay) start();
  }

  audio.preload = 'none';
  audio.onloadedmetadata = () => {
    seek.disabled = false;
    seek.max = audio.duration;
    total.textContent = clock(audio.duration);
  };
  audio.ontimeupdate = () => {
    seek.value = audio.currentTime;
    elapsed.textContent = clock(audio.currentTime);
  };
  seek.oninput = () => { audio.currentTime = seek.valueAsNumber; };
  volume.oninput = () => { audio.volume = volume.valueAsNumber; };
  audio.onplay = audio.onpause = render;
  play.onclick = () => audio.paused ? start() : audio.pause();
  album.querySelector('#prev').onclick = () => select(index - 1, 0, true);
  audio.onended = album.querySelector('#next').onclick = () => select(index + 1, 0, true);
  repeat.onclick = () => { audio.loop = !audio.loop; render(); };

  // The static wiki loads a new document on navigation, including back/forward cache restores.
  window.addEventListener('pagehide', () => {
    const state = { index, time: audio.currentTime, playing: !audio.paused,
      volume: volume.value, loop: audio.loop };
    audio.pause();
    try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
  });
  function restore() {
    let state;
    try { state = JSON.parse(sessionStorage.getItem(key)); } catch {}
    if (!tracks[state?.index]) state = {};
    volume.value = state.volume ?? '0.35';
    audio.volume = volume.valueAsNumber;
    audio.loop = !!state.loop;
    select(state.index ?? 0, state.time || 0, state.playing);
  }
  restore();
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });
})();
