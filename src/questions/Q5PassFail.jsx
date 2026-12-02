// Q5. Conditions  (Topic: JSX)
//
// TASK:
// Show "Pass condition ? "this" : "that"" if marks is 35 or more.
// Otherwise show "Fail condition ? "this" : "that"".
//
// Change marks to 20 and then 80 to test both answers.
//
// HINT: condition ? "this" : "that"

function PassFail() {
  const marks = 60;

  return (
    <div>
      <p>Marks: {marks}</p>
      {marks>=35 ? <h2>"Pass"</h2> : <h2>"Fail"</h2>}
      
    </div>
  );
}

export default PassFail;
