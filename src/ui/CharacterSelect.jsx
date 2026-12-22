import React from "react";

export function CharacterSelect() {
  return (
    <>
      <div id="select" className="screen hidden">
        <header className="cs-head">
          <h1>SELECT YOUR FIGHTER</h1>
        </header>
        <button id="support-btn" type="button" aria-label="Support the game with UPI">
          <span className="cup">☕</span>
          <span>Buy me a chai · Support</span>
        </button>
        <div className="sel-vs">VS</div>
        <button id="plate-p1" className="plate p1" type="button" aria-label="Choose your fighter">
          <span className="plate-tag">1P · YOU</span>
          <span className="plate-name" />
          <span className="plate-party" />
          <span className="plate-super" />
          <span className="plate-desc" />
        </button>
        <button id="plate-p2" className="plate p2" type="button" aria-label="Choose the opponent">
          <span className="plate-tag">CPU</span>
          <span className="plate-name" />
          <span className="plate-party" />
          <span className="plate-super" />
          <span className="plate-desc" />
        </button>
        <div className="cs-panel">
          <div className="cs-side" role="tablist" aria-label="Pick a fighter for">
            <button type="button" role="tab" className="cs-side-btn p1" data-side="p1">
              <small>1P</small>
              {"PLAY AS"}
            </button>
            <button type="button" role="tab" className="cs-side-btn p2" data-side="p2">
              <small id="cs-side-tag">CPU</small>
              {"FIGHT AGAINST"}
            </button>
          </div>
          <div id="pick-prompt" className="sr-only" aria-live="polite">PICK YOUR FIGHTER</div>
          <div id="neta-download" className="neta-download hidden">
            <div className="dl-info">
              <span id="dl-title">DOWNLOADING FIGHTER…</span>
              <span id="dl-pct">0%</span>
            </div>
            <div className="dl-track">
              <div id="dl-fill" className="dl-fill" />
            </div>
          </div>
          <div id="bapu-quest" className="hidden" />
          <div id="cs-roster" className="cs-roster" />
          <div className="options">
            <div className="difficulty stage-pick">
              <span>ARENA</span>
              <button data-stage="pcce" type="button">PCCE GOA</button>
              <button data-stage="pool" type="button">POOL</button>
              <button data-stage="devfest" type="button">DEVFEST</button>
            </div>
            <div className="difficulty cpu-level">
              <span>CPU</span>
              <button data-diff="easy">EASY</button>
              <button data-diff="normal">NORMAL</button>
              <button data-diff="hard">HARD</button>
            </div>
          </div>
          <div className="sel-actions">
            <button id="online-btn" className="online-btn" type="button">🌐 PLAY WITH A FRIEND</button>
            <button id="fight-btn" className="big">FIGHT!</button>
          </div>
          <div id="online-bar" className="online-bar">
            <span id="rk-pick" className="rk-pick" />
            <span id="online-status" />
            <button id="online-leave" type="button">LEAVE ROOM</button>
          </div>
          <div id="vs-line" className="sr-only" aria-live="polite" />
          <small id="stage-sub" className="sr-only" />
        </div>
        <button id="cs-help-btn" className="cs-help-btn" type="button" aria-label="How to play">? HOW TO PLAY</button>
        <div id="cs-help" className="cs-help hidden" role="dialog" aria-modal="true" aria-label="How to play">
          <div className="cs-help-card">
            <h2>HOW TO PLAY</h2>
            <div className="controls">
              <b>Pick</b>
              {" PLAY AS / FIGHT AGAINST, then tap a face · ←/→ you · ↑/↓ CPU   "}

              <b>CPU</b>
              {" 1/2/3   "}
              <b>Fight</b>
              {" Enter"}
              <br />
              <b>Move</b>
              {" A/D or ←/→ · "}
              <b>Jump</b>
              {" W or ↑ · "}
              <b>Crouch</b>
              {" S or ↓ · "}
              <b>Block</b>
              {" hold back · "}
              <b>Punch</b>
              {" J · "}
              <b>Kick</b>
              {" K · "}
              <b>Grab</b>
              {" I or J+K · "}
              <b>Super</b>
              {" L / Space · "}
              <b>Super Style</b>
              {" O (if you own one) · "}
              <b>Pause</b>
              {" Esc · "}
              <b>Music</b>
              {" M · "}
              <b>Mute</b>
              {" N"}
              <br />
              <b>Specials</b>
              {" →J, →K, ↓K sweep · "}
              <b>Combos</b>
              {" J,J,J · J,J,K · J,K,K · K,K · ↓J,J · ↓J,K "}
            </div>
            <div className="touch-help">
              <b>Stick</b>
              {" move · ↑ jump · ↓ crouch · hold back to block  |  "}
              <b>PUNCH · KICK · GRAB · SUPER</b>
              {" (when SUPER CHARGE is full) · "}
              <b>✨</b>
              {" your Super Style, if you own one"}
              <br />
              <b>Specials</b>
              {" →PUNCH · →KICK · ↓KICK sweep  |  "}
              <b>Combos</b>
              {" P,P,P · P,P,K · P,K,K · K,K "}
            </div>
            <p className="cs-help-story">
              <b>💎 Operation Kohinoor</b>
              {" · Beat Missile Mama, Melodi, Tel Tsar and the Vault Guardian for the four vault keys, then take the Kohinoor back from the Angrezi Rani. Every boss you beat becomes playable."}
            </p>
            <button id="cs-help-close" className="cs-help-close" type="button">GOT IT</button>
          </div>
        </div>
      </div>
    </>
  );
}
