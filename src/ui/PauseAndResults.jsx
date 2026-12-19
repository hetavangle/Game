import React from "react";

export function PauseAndResults() {
  return (
    <>
      <div id="pause" className="screen hidden">
        <h1>CHAI BREAK ☕</h1>
        <p className="pause-sub">The campus clash is on a break.</p>
        <button id="resume-btn" className="big">RESUME</button>
        <button id="pause-sound-btn">SOUND: ON</button>
        <button id="pause-music-btn" type="button">MUSIC: ON</button>
        <button id="pause-gfx-btn" type="button" title="Battery saver draws 30 frames a second and keeps the phone cool">
          {"GRAPHICS: AUTO"}
        </button>
        <button id="quit-btn">QUIT TO SELECT</button>
      </div>
      <div id="result" className="screen hidden">
        <div className="paper">
          <div id="paper-masthead" className="masthead">THE CAMPUS CHRONICLE</div>
          <div id="paper-date" className="dateline" />
          <div id="paper-byline" className="byline hidden">
            <img alt="" />
            <span />
          </div>
          <div id="paper-headline" className="headline" />
          <div className="paper-body">
            <figure>
              <img id="paper-photo" alt="" />
              <figcaption id="paper-caption" />
            </figure>
            <div className="cols">
              <p id="paper-sub" className="paper-sub" />
              <p id="paper-excuse" className="excuse" />
              <p className="filler">
                {"Sources say the chai bhaiya in the stands has demanded compensation for broken cups. A stray cow that halted the fight was later seen eating a placard. Exit polls, as usual, were wrong."}
              </p>
            </div>
          </div>
          <div id="result-title" className="stamp">YOU WIN!</div>
        </div>
        <p id="result-sub" />
        <div id="rank-result" className="hidden" />
        <div id="daily-result" className="hidden" />
        <div id="bapu-stats" className="hidden" />
        <div className="result-buttons">
          <button id="rematch-btn" className="big">REMATCH</button>
          <button id="select-btn">CHARACTER SELECT</button>
        </div>
      </div>
      <button id="settings-btn" type="button" aria-label="Settings" title="Settings">⚙️</button>
      <button id="account-btn" type="button" hidden aria-label="Sign in to save your progress">
        <span className="ico" aria-hidden="true">👤</span>
        <span className="label">Sign in</span>
      </button>
    </>
  );
}
