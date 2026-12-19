import React from "react";

export function FightHud() {
  return (
    <>
      <div id="hud" className="hidden">
        <div className="top">
          <div className="side left">
            <img className="portrait" alt="" />
            <div className="bar-wrap">
              <div className="name" />
              <div className="hp">
                <div className="hp-trail" />
                <div className="hp-fill" />
              </div>
              <div className="wins">
                <span className="win" />
                <span className="win" />
              </div>
            </div>
          </div>
          <div id="timer">60</div>
          <div id="daily-tag" hidden />
          <div className="side right">
            <img className="portrait" alt="" />
            <div className="bar-wrap">
              <div className="name" />
              <div className="hp">
                <div className="hp-trail" />
                <div className="hp-fill" />
              </div>
              <div className="wins">
                <span className="win" />
                <span className="win" />
              </div>
            </div>
          </div>
        </div>
        <div className="combo left" />
        <div className="combo right" />
        <div className="bottom">
          <div className="meter left">
            <div className="meter-label">SUPER CHARGE</div>
            <div className="meter-bar">
              <div className="meter-fill" />
            </div>
          </div>
          <div className="meter right">
            <div className="meter-label">SUPER CHARGE</div>
            <div className="meter-bar">
              <div className="meter-fill" />
            </div>
          </div>
        </div>
        <button id="pause-btn" title={"Pause (Esc)"}>II</button>
        <div id="newsdesk">
          <div className="desk">
            <div className="live">● CAMPUS LIVE</div>
            <div className="anchor godi">
              <img alt="" />
              <div className="meta">
                <span className="channel" />
                <span className="who" />
                <span className="line" />
              </div>
            </div>
            <div className="vs-mini" aria-hidden="true">·</div>
            <div className="anchor troll">
              <img alt="" />
              <div className="meta">
                <span className="channel" />
                <span className="who" />
                <span className="line" />
              </div>
            </div>
          </div>
          <div className="ticker">
            <span className="tag">CAMPUS WIRE</span>
            <div className="ticker-window">
              <div className="ticker-track" />
            </div>
          </div>
        </div>
      </div>
      <div id="announce" />
      <button id="budget-meter" type="button" aria-label="Use the budget">
        <span className="hint" aria-hidden="true">
          <span className="hint-key">
            {"PRESS "}
            <kbd>B</kbd>
          </span>
          <span className="hint-touch">TAP 📕</span>
          {" FOR NIRMALA'S BUDGET!"}
        </span>
        <b>📕</b>
        <span className="label">BUDGET</span>
        <div className="track">
          <i />
        </div>
        <span className="key">B</span>
      </button>
      <div id="cinema">
        <div id="cine-fade" />
        <div className="cine-bar top" />
        <div className="cine-bar bottom" />
        <p id="cine-caption" />
        <div id="cine-title">
          <small />
          <h1 />
        </div>
        <div id="cine-stamps" />
        <button id="cine-skip" type="button">SKIP ›</button>
      </div>
      <div id="super-banner" />
    </>
  );
}
