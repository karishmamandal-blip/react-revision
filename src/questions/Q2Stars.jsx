// Q2. Reuse a component  (Topic: Components)
//
// TASK:
// 1. Make a Star component that shows ⭐
// 2. Use <Star /> 5 times inside StarRating
//
// EXPECTED OUTPUT: ⭐⭐⭐⭐⭐

// TODO: write the Star component here
// function Star() { ... }
function Star(){
    
  return(
    <span>⭐</span>
  )
}

function StarRating() {
  // TODO: use <Star /> 5 times inside the <div>
  return <div>
    <Star/>
    <Star/>
    <Star/>
    <Star/>
    <Star/>
     </div>;
}

export default StarRating;
