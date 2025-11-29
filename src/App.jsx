import { useState, useRef } from "react";
import "./App.css";

function App() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e) {
    e.preventDefault();
    setResult((result) => result + Number(inputRef.current.value));
  }

  function minus(e) {
    e.preventDefault();
    setResult((result) => result - Number(inputRef.current.value));
  }

  function times(e) {
    e.preventDefault();
    setResult((result) => result * Number(inputRef.current.value));
  }

  function divide(e) {
    e.preventDefault();

    const value = Number(inputRef.current.value);
    if (value === 0) {
      alert("Cannot divide by zero!");
      return;
    }

    setResult((result) => result / value);
  }

  function resetInput(e) {
    e.preventDefault();
    inputRef.current.value = null;
  }

  function resetResult(e) {
    e.preventDefault();
    setResult(0);
  }

  return (
    <div className="App">
      <h1>React Calculator</h1>

      <form>
        <p ref={resultRef}>Result: {result}</p>

        <input
          pattern="[0-9]*"
          ref={inputRef}
          type="number"
          placeholder="Enter a number"
        />

        <div style={{ marginTop: "20px" }}>
          <button onClick={plus}>Add</button>
          <button onClick={minus}>Subtract</button>
          <button onClick={times}>Multiply</button>
          <button onClick={divide}>Divide</button>
        </div>

        <div style={{ marginTop: "20px" }}>
          <button onClick={resetInput}>Reset Input</button>
          <button onClick={resetResult}>Reset Result</button>
        </div>
      </form>
    </div>
  );
}

export default App;
