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

  // function handleStepinc() {
  //   setStep(step + 1);
  // }
  // function handleStepdec() {
  //   if (step >= 1) {
  //     setStep(step - 1);
  //   }
  // }

  function handleCountinc() {
    setCount(count + step);
  }
  function handleCountdec() {
    setCount(count - step);
  }

  function handleReset() {
    setStep(1);
    setCount(0);
  }

  return (
    <div>
      Test
      <div>
        <input
          type="range"
          min={0}
          max={10}
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />

        <span> {step}</span>
      </div>
      <div>
        <button onClick={handleCountdec}>-</button>
        <input type="text " value={count} onChange={e => setCount(Number(e.target.value))}/>
        <button onClick={handleCountinc}>+</button>
      </div>
      <p>
        <span>
          {count === 0 ? "today is " : count > 0 ? `${count} days from today is` : `${count} days ago was`}
        </span>

        <span>{date.toDateString()}</span>
      </p>
        {count !== 0 || step !== 1 ? <button onClick={handleReset}>reset</button> : ""}
    </div>
  );
}

export default App;
