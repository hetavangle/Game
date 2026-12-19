import React from "react";

export function ConnectionStatus() {
  return (
    <>
      <div id="net-away" className="hidden">
        <div className="net-away-msg">
          <div className="dot" />
          <span>Waiting for your friend…</span>
        </div>
        <div id="net-away-count" className="hidden" />
        <div id="net-away-hint" className="hidden" />
        <button id="net-away-leave" type="button">LEAVE ROOM</button>
      </div>
      <div id="net-badge" className="hidden" />
      <div id="match-wait" className="hidden" role="status">
        <div className="dot" />
        <span />
      </div>
    </>
  );
}
