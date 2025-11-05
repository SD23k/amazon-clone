import { useState } from "react";

function intialization() {
  console.log("initalization is executed");
  return Math.random();
}
export default function Counter() {
  //   let [stateVariable,setStateVariable] = useState(0);
  let [count, setCount] = useState(intialization); //intialization
  console.log(`component is rendered = ${count}`);

  let increaseCount = () => {
    setCount((currCount) => {
      return currCount + 1;
    });
  };

  return (
    <div className="counter-container">
      <h3 className="counter-title">Count={count}</h3>
      <button className="counter-button" onClick={increaseCount}>Increase Count</button>
    </div>
  );
}
