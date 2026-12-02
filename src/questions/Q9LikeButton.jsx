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
  const [likes,setLikes] = useState(0);
  function handleClick(){
    setLikes(likes+1);
  }

  return (
    <div>
      <p>Likes: {likes}</p>
      <button onClick={handleClick}>👍</button>
    </div>
  );
}

export default LikeButton;
