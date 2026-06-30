/* ============================================================
   EDIT EVERYTHING BELOW THIS LINE — this is where the real
   content goes. Leave the rest of the file alone.
   ============================================================ */
const CONTENT = {
  page1Text: `[Write here how you and her mom met...]`,

  page2Text: `[Write here about her first four years...]`,
  earlyYearsPhotos: [
    // "images/photo1.jpg",
    // "images/photo2.jpg",
  ],

  letters: [
    // { date: "March 2011", text: "Dear ..." },
  ],

  videos: [
    // { src: "videos/clip1.mp4", caption: "Birthday, 2012" },
  ],

  audioRecordings: [
    // { src: "audio/voicemail1.mp3", label: "Voicemail, June 2013" },
  ],

  closingText: `[Your closing words to her...]`,
};
/* ============================================================
   END OF EDITABLE CONTENT
   ============================================================ */

function injectContent() {
  document.querySelector('[data-edit="page1-text"]').textContent = CONTENT.page1Text;
  document.querySelector('[data-edit="page2-text"]').textContent = CONTENT.page2Text;
  document.querySelector('[data-edit="closing-text"]').textContent = CONTENT.closingText;

  const photoGrid = document.querySelector('[data-gallery="early-years"]');
  if (CONTENT.earlyYearsPhotos.length) {
    photoGrid.innerHTML = CONTENT.earlyYearsPhotos
      .map(src => `<img class="photo" src="${src}" alt="">`)
      .join('');
  }

  const letterStack = document.getElementById('letterStack');
  letterStack.innerHTML = CONTENT.letters.length
    ? CONTENT.letters.map(l => `
        <div class="letter">
          <span class="letter-date">${l.date}</span>
          ${l.text}
        </div>`).join('')
    : `<p class="placeholder">[No letters added yet]</p>`;

  const videoGrid = document.getElementById('videoGrid');
  videoGrid.innerHTML = CONTENT.videos.length
    ? CONTENT.videos.map(v => `
        <div>
          <video controls src="${v.src}"></video>
          <p class="chapter-note" style="margin-top:6px;font-size:.85rem">${v.caption || ''}</p>
        </div>`).join('')
    : `<p class="placeholder">[No videos added yet]</p>`;

  const audioList = document.getElementById('audioList');
  audioList.innerHTML = CONTENT.audioRecordings.length
    ? CONTENT.audioRecordings.map(a => `
        <div class="audio-item">
          <span class="audio-label">${a.label}</span>
          <audio controls src="${a.src}"></audio>
        </div>`).join('')
    : `<p class="placeholder">[No recordings added yet]</p>`;
}

/* ---------- page-turning logic, no need to touch ---------- */
const pages = Array.from(document.querySelectorAll('.page'));
let current = 0;

function showPage(i) {
  pages.forEach(p => p.classList.remove('active'));
  pages[i].classList.add('active');
  current = i;
  document.getElementById('pageIndicator').textContent =
    i === 0 ? '' : `${i} / ${pages.length - 1}`;
  document.getElementById('prevBtn').style.visibility = i === 0 ? 'hidden' : 'visible';
  document.getElementById('nextBtn').style.visibility = i === pages.length - 1 ? 'hidden' : 'visible';
}

document.getElementById('startBtn').addEventListener('click', () => showPage(1));
document.getElementById('nextBtn').addEventListener('click', () => current < pages.length - 1 && showPage(current + 1));
document.getElementById('prevBtn').addEventListener('click', () => current > 0 && showPage(current - 1));

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') current < pages.length - 1 && showPage(current + 1);
  if (e.key === 'ArrowLeft') current > 0 && showPage(current - 1);
});

injectContent();
showPage(0);
