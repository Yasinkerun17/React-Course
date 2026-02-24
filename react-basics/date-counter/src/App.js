import { useState } from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  );
}

function Counter() {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(0);
  const date = new Date();
  date.setDate(date.getDate() + count);

  function handleStepinc() {
    setStep(step + 1);
  }
  function handleStepdec() {
    if (step >= 1) {
      setStep(step - 1);
    }
  }

  function handleCountinc() {
    setCount(count + step);
  }
  function handleCountdec() {
    setCount(count - step);
  }

  return (
    <div>
      Test
      <div>
        <button onClick={handleStepdec}>-</button>
        <span>step {step}</span>
        <button onClick={handleStepinc}>+</button>
      </div>
      <div>
        <button onClick={handleCountdec}>-</button>
        <span>Count {count}</span>
        <button onClick={handleCountinc}>+</button>
      </div>
      <p>
        {/* <span>{count} days</span> */}
      <span>
        {count < 0 && `${count} days from today was ` }
        {count === 0 && "today is "}
        {count > 0 && `${Math.abs(count)} days from today is `}</span>
      <span>{date.toDateString()}</span>
      </p>
    </div>
  );
}

export default App;
