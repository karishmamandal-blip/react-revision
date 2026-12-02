// Q4. JSX with { }  (Topic: JSX)
//
// TASK:
// Use the variables below with { } to show:
//   My name is Asha
//   I live in Pune
//   Next year I will be 21
//
// Then change the variables to YOUR name, city and age.
// HINT: you can do maths inside { }, like {age + 1}

function MyInfo() {
  const name = "Asha";
  const city = "Pune";
  const age = 20;

  return (
    <div>
      {}
      <p>My name is {name}</p>
      <p>I live in {city}</p>
      <p>Next year I will be {age+1}</p>
    </div>
  );
}

export default MyInfo;
