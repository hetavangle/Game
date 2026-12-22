// Campus chapters: the dialog on the select and result screens, and the state
// of the chapter being played. Rules and text live in rules/campus-chapters.js.
var chapterDialog = q(`#chapters`),
  chapterList = q(`#chapters-list`),
  chapterBrief = q(`#chapters-brief`),
  chapterProgress = readChapterProgress(chapterStore()),
  chapterRun = null,
  chapterPending = null,
  chapterReturnFocus = null;
function chapterStore(text) {
  try {
    if (text === void 0) return localStorage.getItem(CHAPTER_STORAGE_KEY);
    localStorage.setItem(CHAPTER_STORAGE_KEY, text);
  } catch {}
  return null;
}
var chaptersOpen = () => !chapterDialog.classList.contains(`hidden`);
function showChapterView(view) {
  const wasOpen = chaptersOpen();
  if (!wasOpen) chapterReturnFocus = document.activeElement;
  chapterDialog.classList.remove(`hidden`);
  chapterList.classList.toggle(`hidden`, view !== `list`);
  chapterBrief.classList.toggle(`hidden`, view !== `brief`);
  // The Enter press that opened the dialog must not also press its button.
  requestAnimationFrame(() => {
    if (!chaptersOpen()) return;
    (view === `brief` ? q(`#chapters-fight`) : chapterList.querySelector(`.next`) ?? chapterList.querySelector(`button:not(:disabled)`))?.focus();
  });
}
function hideChapters() {
  if (!chaptersOpen()) return;
  chapterDialog.classList.add(`hidden`);
  chapterReturnFocus?.isConnected && chapterReturnFocus.focus();
  chapterReturnFocus = null;
}
function openChapterList() {
  if (Z || Q || oA || mj) return;
  const cleared = CHAPTERS.filter((_, i) => isChapterDone(chapterProgress, i)).length,
    current = CHAPTERS.findIndex((_, i) => !isChapterDone(chapterProgress, i));
  q(`#chapters-title`).textContent = `CAMPUS CHAPTERS`;
  q(`#chapters-sub`).textContent = `${cleared} of ${CHAPTERS.length} cleared · Playing as ${fighterProfiles[Y].name}`;
  chapterList.replaceChildren(...CHAPTERS.map((chapter, index) => {
    const open = isChapterOpen(chapterProgress, index),
      done = isChapterDone(chapterProgress, index),
      wins = chapterProgress[chapter.id],
      card = K(`button`, `chapter-card${done ? ` done` : ``}${index === current ? ` next` : ``}`);
    card.type = `button`;
    card.disabled = !open;
    card.dataset.chapter = chapter.id;
    card.append(
      K(`small`, ``, `CHAPTER ${index + 1} · ${arenaLabels[chapter.stage].name}`),
      K(`b`, ``, chapter.title),
      K(`span`, ``, done ? `✓ CLEARED · REPLAY` : !open ? `🔒 CLEAR CHAPTER ${index} FIRST` : wins ? `CONTINUE · ${wins}/${chapter.fights.length} WON` : `START · ${chapter.fights.length} FIGHTS`)
    );
    card.addEventListener(`click`, () => {
      J.uiSelect();
      openChapterBrief(index, nextChapterFight(chapterProgress, index));
    });
    return card;
  }));
  showChapterView(`list`);
}
function openChapterBrief(index, fightIndex) {
  const chapter = CHAPTERS[index],
    fight = chapter.fights[fightIndex],
    opponent = chapterOpponent(index, fightIndex, Y),
    rival = fighterProfiles[opponent];
  chapterPending = {
    index,
    fightIndex
  };
  // Start the model download while the player reads.
  void Yp(opponent);
  q(`#chapters-title`).textContent = `CHAPTER ${index + 1}: ${chapter.title}`;
  q(`#chapters-sub`).textContent = `Fight ${fightIndex + 1} of ${chapter.fights.length} · ${arenaLabels[chapter.stage].name} · ${fight.level.toUpperCase()}`;
  q(`#chapters-intro`).textContent = chapter.intro;
  q(`#chapters-face`).src = fighterPortraits[opponent];
  q(`#chapters-rival`).textContent = rival.name;
  q(`#chapters-party`).textContent = rival.party;
  // A stand-in has no line of its own; the written one is about someone else.
  q(`#chapters-line`).textContent = opponent === fight.id ? fight.line : `${rival.name} steps in, because you can't fight yourself.`;
  showChapterView(`brief`);
}
function startChapterFight() {
  if (!chapterPending || Z || Q || oA || mj || rM.active) return;
  const {
      index,
      fightIndex
    } = chapterPending,
    chapter = CHAPTERS[index];
  chapterRun = {
    index,
    fightIndex,
    won: null,
    prev: chapterRun?.prev ?? {
      opponent: zk,
      difficulty: Bk,
      stage: Vk
    }
  };
  zk = chapterOpponent(index, fightIndex, Y);
  Bk = chapter.fights[fightIndex].level;
  Vk = chapter.stage;
  chapterReturnFocus = null;
  hideChapters();
  fk.setStage(Vk);
  A(`chapter_fight_start`, {
    chapter: chapter.id,
    fight: fightIndex + 1,
    player: Y
  });
  Bj();
}
// Leaving for a menu puts the player's own match choices back.
function endChapterRun() {
  hideChapters();
  if (!chapterRun) return;
  ({
    opponent: zk,
    difficulty: Bk,
    stage: Vk
  } = chapterRun.prev);
  chapterRun = null;
}
function chapterTag() {
  const {
      index,
      fightIndex
    } = chapterRun,
    chapter = CHAPTERS[index];
  return `CH ${index + 1} · ${chapter.title} · ${fightIndex + 1}/${chapter.fights.length}`;
}
function decideChapterFight(won) {
  if (!chapterRun || chapterRun.won !== null) return;
  chapterRun.won = won;
  if (!won) return;
  // Another tab may have moved on since this one loaded.
  chapterProgress = recordChapterWin(readChapterProgress(chapterStore()), chapterRun.index, chapterRun.fightIndex);
  chapterStore(JSON.stringify(chapterProgress));
}
function paintChapterResult(won) {
  decideChapterFight(won);
  const {
      index,
      fightIndex
    } = chapterRun,
    chapter = CHAPTERS[index],
    last = fightIndex + 1 === chapter.fights.length,
    left = chapter.fights.length - fightIndex - 1;
  q(`#result-sub`).textContent = !won ? `Chapter ${index + 1}, fight ${fightIndex + 1}. Your progress is saved, so try again.` : last ? chapter.outro : `${left} ${left === 1 ? `fight` : `fights`} left in ${chapter.title}.`;
  q(`#rematch-btn`).textContent = !won ? `↻ TRY AGAIN` : !last ? `NEXT FIGHT` : index + 1 < CHAPTERS.length ? `NEXT CHAPTER` : `ALL CHAPTERS`;
}
function continueChapter() {
  const {
    index,
    fightIndex,
    won
  } = chapterRun;
  if (!won) {
    chapterPending = {
      index,
      fightIndex
    };
    startChapterFight();
  } else if (fightIndex + 1 < CHAPTERS[index].fights.length) openChapterBrief(index, fightIndex + 1);
  else if (index + 1 < CHAPTERS.length) openChapterBrief(index + 1, nextChapterFight(chapterProgress, index + 1));
  else openChapterList();
}
q(`#chapters-btn`).addEventListener(`click`, () => {
  J.unlock(), J.uiTap(), openChapterList();
});
q(`#chapters-fight`).addEventListener(`click`, startChapterFight);
q(`#chapters-back`).addEventListener(`click`, () => {
  J.uiBack(), openChapterList();
});
q(`#chapters-close`).addEventListener(`click`, () => {
  J.uiBack(), hideChapters();
});
chapterDialog.addEventListener(`click`, e => {
  e.target === chapterDialog && hideChapters();
});
chapterDialog.addEventListener(`keydown`, e => {
  if (e.key !== `Tab`) return;
  const stops = [...chapterDialog.querySelectorAll(`button:not(:disabled)`)].filter(b => b.offsetParent),
    first = stops[0],
    last = stops.at(-1);
  if (e.shiftKey && document.activeElement === first) e.preventDefault(), last.focus();else if (!e.shiftKey && document.activeElement === last) e.preventDefault(), first.focus();
});
