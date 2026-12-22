import React from "react";

// src/engine/runtime/campus-story.js fills this in and handles its buttons.
export function ChapterSelect() {
  return (
    <div id="chapters" className="chapters hidden" role="dialog" aria-modal="true" aria-labelledby="chapters-title">
      <div className="chapters-box">
        <button id="chapters-close" className="chapters-close" type="button" aria-label="Close chapters">✕</button>
        <h2 id="chapters-title">CAMPUS CHAPTERS</h2>
        <p id="chapters-sub" />
        <div id="chapters-list" className="chapters-list" />
        <div id="chapters-brief" className="chapters-brief hidden">
          <p id="chapters-intro" />
          <div className="chapters-rival">
            <img id="chapters-face" alt="" />
            <div>
              <small>NEXT OPPONENT</small>
              <b id="chapters-rival" />
              <span id="chapters-party" />
              <p id="chapters-line" />
            </div>
          </div>
          <div className="chapters-actions">
            <button id="chapters-back" type="button">CHAPTERS</button>
            <button id="chapters-fight" className="go" type="button">FIGHT!</button>
          </div>
        </div>
      </div>
    </div>
  );
}
