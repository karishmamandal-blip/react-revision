// Q8. Click event  (Topic: Event handlers)
//
// TASK:
// 1. Write a function called handleClick that shows:
//      alert("Button clicked!")
// 2. Connect it to the button with onClick.
//
// REMEMBER: onClick={handleClick}   ✅
//           onClick={handleClick()} ❌

function AlertButton() {
  // TODO: write handleClick here
  function handleClick(){
      alert("Button clicked!")

  }


  return <button onClick={handleClick}   
       >Click me</button>;
}

export default AlertButton;
