// Q3. Props  (Topic: Components + Props)
//
// TASK:
// 1. FruitCard receives two props: name and price.
//    It should show:  Apple costs ₹50
// 2. In FruitShop, show 3 fruits:
//      Apple  ₹50
//      Banana ₹20
//      Mango  ₹80
//
// HINT: use it like this:  <FruitCard name="Apple" price={50} />

function FruitCard(props) {
  // TODO: use props.name and props.price
  return <p>Not done yet</p>;
}

function FruitShop() {
  return (
    <div>
      {/* TODO: add 3 FruitCards here */}
      <FruitCard />
    </div>
  );
}

export default FruitShop;
