import React from "react";

export function DeviceControls() {
  return (
    <>
      <div id="touch">
        <div className="stick" aria-label="Move">
          <div className="ring" />
          <div className="knob" />
        </div>
        <div className="actions">
          <button data-touch="grab" className="grab" type="button">GRAB</button>
          <button data-touch="super" className="super" type="button" aria-label="Super">
            <span className="super-txt">SUPER</span>
            <small className="super-sub" aria-hidden="true" />
          </button>
          <button data-touch="super2" className="super super2" type="button" hidden aria-label="Super 2">
            <span className="super-txt">SUPER 2</span>
            <small />
          </button>
          <button data-touch="punch" className="punch" type="button">PUNCH</button>
          <button data-touch="kick" className="kick" type="button">KICK</button>
          <button id="touch-budget" className="touch-budget" type="button" hidden aria-label="Use the budget">
            {"📕"}
            <small>BUDGET</small>
          </button>
        </div>
      </div>
      <div id="rotate" aria-live="polite">
        <div className="phone-icon" />
        <h2>ROTATE YOUR PHONE</h2>
        <p>PCCE Showdown is played in landscape.</p>
      </div>
      <div id="ios-swipe" className="hidden" aria-live="polite">
        <div className="swipe-hand" />
        <h2>SWIPE UP FOR FULL SCREEN</h2>
        <p>
          {"Tip: Share → "}
          <b>Add to Home Screen</b>
          {" to always play full screen."}
        </p>
        <button type="button" className="swipe-skip">Play with toolbar</button>
      </div>
    </>
  );
}
