import { useState } from "react";
import "./App.css";

function App() {
  const [amt, setAmt] = useState(0);
  const [per1, setPer1] = useState(0);
  const [per2, setPer2] = useState(0);
  const tip = amt * ((per1 + per2) / 2 / 100);

  function handleReset() {
    setAmt(0);
    setPer1(0);
    setPer2(0);
  }

  return (
    <div>
      <Bill amt={amt} onSetAmt={setAmt} />
      <Tip tip={per1} onsetTip={setPer1}>
        <label>How did you like the service?</label>
      </Tip>
      <Tip tip={per2} onsetTip={setPer2}>
        <label>How did your friend like the service?</label>
      </Tip>
      <Output amt={amt} tip={tip} />
      <Reset onClick={handleReset} />
    </div>
  );
}

function Bill({ amt, onSetAmt }) {
  return (
    <div>
      <label>How much was the Bill?</label>
      <input
        type="text"
        value={amt}
        onChange={(e) => onSetAmt(Number(e.target.value))}
      />
    </div>
  );
}

function Tip({ tip, onsetTip, children }) {
  return (
    <div>
      {children}
      <select value={tip} onChange={(e) => onsetTip(Number(e.target.value))}>
        <option value="0">Not Satisfied 0%</option>
        <option value="5"> Satisfied 5%</option>
        <option value="10">It was good 10%</option>
        <option value="20">Absolutely Amazing 20%</option>
      </select>
    </div>
  );
}

function Output({ amt, tip }) {
  return (
    <div>
      <h2>
        You pay ${amt + tip} (${amt} + ${tip} tip)
      </h2>
    </div>
  );
}

function Reset({ onClick }) {
  return <button onClick={onClick}>Reset</button>;
}

export default App;
