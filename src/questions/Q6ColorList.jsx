// Q6. Lists with map()  (Topic: JSX)
//
// TASK:
// Show every colour from the colors array inside a list.
//
// EXPECTED OUTPUT:
//   • Red
//   • Green
//   • Blue
//   • Yellow
//
// HINT: {colors.map((color) => <li key={color}>...</li>)}

function ColorList() {
  const colors = ["Red", "Green", "Blue", "Yellow"];

  return (
    <ul>
      {colors.map((c) =><li>{c}</li>)}
    </ul>
  );
}

export default ColorList;
