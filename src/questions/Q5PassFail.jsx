// Q5. Conditions  (Topic: JSX)
//
// TASK:
// Show "Pass ✅" if marks is 35 or more.
// Otherwise show "Fail ❌".
//
// Change marks to 20 and then 80 to test both answers.
//
// HINT: condition ? "this" : "that"

function PassFail() {
  const marks = 60;

  return (
    <div>
      <p>Marks: {marks}</p>
      {/* TODO: show Pass or Fail here */}
    </div>
  );
}

export default PassFail;
