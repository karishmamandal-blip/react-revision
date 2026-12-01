// Q10. State: show and hide  (Topic: State + Event handlers + JSX conditions)
//
// TASK:
// 1. Make a state variable called isVisible that starts as false.
// 2. When isVisible is true, show:  "The secret is: React is fun! 🎉"
// 3. Clicking the button flips isVisible (true → false, false → true).
// 4. The button says "Show" when the message is hidden,
//    and "Hide" when it is visible.
//
// HINT: !isVisible flips true/false

import { useState } from "react";

function ShowHide() {
  // TODO: create the isVisible state here

  return (
    <div>
      <button>Show</button>
      {/* TODO: show the secret only when isVisible is true */}
    </div>
  );
}

export default ShowHide;
