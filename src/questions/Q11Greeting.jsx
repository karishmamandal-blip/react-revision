// Q11. BONUS: input + state  (Topic: everything!)
//
// TASK:
// 1. Make a state variable called name that starts as "" (empty).
// 2. When the user types in the input, save the text in name.
// 3. Below the input show:  Hello, [name]!
//
// EXTRA: if name is empty, show "Please type your name" instead.
//
// HINT: onChange={(event) => setName(event.target.value)}

import { useState } from "react";

function Greeting() {
  // TODO: create the name state here
  const[starts,setStarts] = useState ("");
  function  handleChange(text){
    setStarts(text);
  }

  return (
    <div>
      <input placeholder="Type your name" onChange={((e)=>handleChange(e.target.value))} />
      <p>Hello,{starts}!</p>
    </div>
  );
}

export default Greeting;
