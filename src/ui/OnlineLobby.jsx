import React from "react";

export function OnlineLobby() {
  return (
    <>
      <div id="online" className="screen hidden">
        <h1>PLAY WITH A FRIEND</h1>
        <p className="on-tip">📶 Tip: play on the same Wi-Fi for the least lag.</p>
        <div id="on-home" className="on-panel">
          <button id="on-host" className="big" type="button">HOST A ROOM</button>
          <div className="on-or">or enter your friend's room code</div>
          <form id="on-join-form" className="on-join">
            <input id="on-code" maxLength={6} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="CODE" aria-label="Room code" />
            <button className="big" type="submit">JOIN</button>
          </form>
        </div>
        <div id="on-hosting" className="on-panel hidden">
          <div className="on-label">ROOM CODE</div>
          <div id="on-room-code" className="on-code">····</div>
          <div className="on-share">
            <button id="on-wa" type="button">Share on WhatsApp</button>
            <button id="on-copy" type="button">Copy link</button>
          </div>
          <div className="on-wait">
            <span className="dot" />
            {" Waiting for your friend to join…"}
          </div>
        </div>
        <div id="on-connecting" className="on-panel hidden">
          <div className="on-wait">
            <span className="dot" />
            {" "}
            <span id="on-connecting-text">Connecting…</span>
          </div>
        </div>
        <div id="on-error" className="on-panel hidden">
          <div id="on-error-label" className="on-label">COULDN'T CONNECT</div>
          <p id="on-error-text" />
        </div>
        <button id="on-back" className="on-back" type="button">BACK</button>
      </div>
    </>
  );
}
