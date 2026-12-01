// Q9. State: counter  (Topic: State + Event handlers)
//
// TASK:
// 1. Make a state variable called likes that starts at 0.
// 2. Show:  Likes: 0
// 3. Each click on the 👍 button adds 1.
//
// HINT: const [likes, setLikes] = useState(0);

import { useState } from "react";

function LikeButton() {
  // TODO: create the likes state here

  return (
    <div>
      <p>Likes: ?</p>
      <button>👍</button>
    </div>
  );
}

export default LikeButton;
