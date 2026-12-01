// You don't need to change this file.
// Solve each question in its own file inside src/questions/

import Question from "./Question";
import Q1 from "./questions/Q1Hello";
import Q2 from "./questions/Q2Stars";
import Q3 from "./questions/Q3FruitCard";
import Q4 from "./questions/Q4MyInfo";
import Q5 from "./questions/Q5PassFail";
import Q6 from "./questions/Q6ColorList";
import Q7 from "./questions/Q7EvenNumbers";
import Q8 from "./questions/Q8AlertButton";
import Q9 from "./questions/Q9LikeButton";
import Q10 from "./questions/Q10ShowHide";
import Q11 from "./questions/Q11Greeting";

function App() {
  return (
    <div className="app">
      <h1>React revision questions</h1>
      <p className="intro">
        Open each file in src/questions, follow the TODO, and watch your output appear here.
        The questions get a little harder as you go.
      </p>

      <Question number={1} title="Your first component" file="Q1Hello.jsx"
        task='Make the Hello component show a heading that says "Hello, React!"'>
        <Q1 />
      </Question>

      <Question number={2} title="Reuse a component" file="Q2Stars.jsx"
        task="Make a Star component that shows ⭐. Use it 5 times inside StarRating.">
        <Q2 />
      </Question>

      <Question number={3} title="Props" file="Q3FruitCard.jsx"
        task='Make FruitCard show "Apple costs ₹50" using the name and price props. Show 3 different fruits.'>
        <Q3 />
      </Question>

      <Question number={4} title="JSX with { }" file="Q4MyInfo.jsx"
        task="Show your name, your city, and your age next year using the variables and { }.">
        <Q4 />
      </Question>

      <Question number={5} title="Conditions" file="Q5PassFail.jsx"
        task='Show "Pass ✅" if marks are 35 or more, otherwise show "Fail ❌".'>
        <Q5 />
      </Question>

      <Question number={6} title="Lists with map()" file="Q6ColorList.jsx"
        task="Show every colour in the colors array as a list item.">
        <Q6 />
      </Question>

      <Question number={7} title="filter() and map()" file="Q7EvenNumbers.jsx"
        task="Show only the even numbers from the numbers array.">
        <Q7 />
      </Question>

      <Question number={8} title="Click event" file="Q8AlertButton.jsx"
        task='When the button is clicked, show an alert that says "Button clicked!"'>
        <Q8 />
      </Question>

      <Question number={9} title="State: counter" file="Q9LikeButton.jsx"
        task='Show "Likes: 0". Each click on the 👍 button adds 1.'>
        <Q9 />
      </Question>

      <Question number={10} title="State: show and hide" file="Q10ShowHide.jsx"
        task="A button shows and hides a secret message. The button text changes between Show and Hide.">
        <Q10 />
      </Question>

      <Question number={11} title="Bonus: input + state" file="Q11Greeting.jsx"
        task='As you type your name in the box, show "Hello, [your name]!" below it.'>
        <Q11 />
      </Question>
    </div>
  );
}

export default App;
