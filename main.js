const yearNode = document.querySelector('.footer-year');
if (yearNode) yearNode.textContent = new Date().getFullYear();

// 一次只播一支影片。
const videos = [...document.querySelectorAll('video')];
videos.forEach((video) => {
  video.addEventListener('play', () => {
    videos.forEach((other) => other !== video && other.pause());
  });
});

// 經文直欄跟著影片逐句上墨；點一句就從那一句開始播。
const beads = document.querySelector('#beads-video');
const lines = [...document.querySelectorAll('#sutra button')];

if (beads && lines.length) {
  const starts = lines.map((line) => Number(line.dataset.at));

  const mark = () => {
    const time = beads.currentTime + 0.05;
    const current = starts.findLastIndex((start) => time >= start);
    lines.forEach((line, index) => {
      line.classList.toggle('is-read', index < current);
      if (index === current) line.setAttribute('aria-current', 'true');
      else line.removeAttribute('aria-current');
    });
  };

  const seekAndPlay = (time) => {
    beads.currentTime = time;
    mark();
    beads.play().catch(() => {});
  };

  beads.addEventListener('timeupdate', mark);
  beads.addEventListener('seeked', mark);

  lines.forEach((line, index) => {
    line.addEventListener('click', () => {
      if (beads.readyState >= 1) {
        seekAndPlay(starts[index]);
      } else {
        beads.addEventListener('loadedmetadata', () => seekAndPlay(starts[index]), { once: true });
        beads.load();
        beads.play().catch(() => {});
      }
    });
  });
}
