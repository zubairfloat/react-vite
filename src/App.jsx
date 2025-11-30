import React, { useState } from "react";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState(0);
  const [history, setHistory] = useState([]);

  const toNum = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };

  const addHistory = (entry) => {
    setHistory((h) => [entry, ...h].slice(0, 10));
  };

  function perform(op) {
    const value = toNum(inputValue);
    let newResult = result;

    // If result is 0 and user wants to multiply/divide, interpret first input as initial value
    const useInitial = result === 0 && (op === "mul" || op === "div");

    if (op === "set") {
      newResult = value;
    } else if (op === "add") {
      newResult = result + value;
    } else if (op === "sub") {
      newResult = result - value;
    } else if (op === "mul") {
      newResult = useInitial ? value : result * value;
    } else if (op === "div") {
      if (value === 0) {
        alert("Cannot divide by zero!");
        return;
      }
      newResult = useInitial ? value : result / value;
    }

    addHistory(`${result} ${opSymbol(op)} ${value} = ${newResult}`);
    setResult(newResult);
    setInputValue("");
  }

  function opSymbol(op) {
    return { add: "+", sub: "-", mul: "×", div: "÷", set: "→" }[op] || "";
  }

  function clearInput() {
    setInputValue("");
  }

  function resetResult() {
    setResult(0);
  }

  function toggleSign() {
    setInputValue((v) => {
      if (!v) return v;
      return String(-toNum(v));
    });
  }

  function percent() {
    setInputValue((v) => {
      if (!v) return v;
      return String(toNum(v) / 100);
    });
  }

  function handleNumClick(n) {
    setInputValue((v) => {
      // prevent multiple leading zeros
      if (v === "0" && n !== ".") return String(n);
      // prevent multiple decimals
      if (n === "." && v.includes(".")) return v;
      return v + String(n);
    });
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") perform("add");
    if (["+", "-", "*", "/"].includes(e.key)) {
      e.preventDefault();
      const map = { "+": "add", "-": "sub", "*": "mul", "/": "div" };
      perform(map[e.key]);
    }
  }

  function useHistoryItem(item) {
    // item format: "a op b = c" -> use right-hand side (c) as new result
    const parts = item.split(" = ");
    if (parts.length === 2) {
      const value = toNum(parts[1]);
      setResult(value);
    }
  }

  return (
    <div className="app-shell">
      <div className="calculator">
        <header className="calc-header">
          <h1>React Calculator</h1>
        </header>

        <div className="display">
          <div className="result">Result: <strong>{result}</strong></div>
          <input
            className="input"
            inputMode="decimal"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter number"
          />
        </div>

        <div className="controls">
          <div className="ops-row">
            <button className="op" onClick={() => perform("add")} disabled={!inputValue}>Add</button>
            <button className="op" onClick={() => perform("sub")} disabled={!inputValue}>Subtract</button>
            <button className="op" onClick={() => perform("mul")} disabled={!inputValue}>Multiply</button>
            <button className="op" onClick={() => perform("div")} disabled={!inputValue}>Divide</button>
          </div>

          <div className="ops-row">
            <button onClick={() => perform("set")} disabled={!inputValue}>Set Result</button>
            <button onClick={toggleSign} disabled={!inputValue}>+/-</button>
            <button onClick={percent} disabled={!inputValue}>%</button>
            <button onClick={clearInput}>Clear Input</button>
          </div>

          <div className="numpad">
            {["7","8","9","4","5","6","1","2","3","0",".","⌫"].map((k) => (
              <button
                key={k}
                className="num"
                onClick={() => {
                  if (k === "⌫") {
                    setInputValue((v) => v.slice(0, -1));
                  } else {
                    handleNumClick(k);
                  }
                }}
              >
                {k}
              </button>
            ))}
          </div>

          <div className="actions-row">
            <button className="danger" onClick={resetResult}>Reset Result</button>
          </div>
        </div>
      </div>

      <aside className="history">
        <h2>History</h2>
        {history.length === 0 ? (
          <p className="muted">No operations yet</p>
        ) : (
          <ul>
            {history.map((h, i) => (
              <li key={i}>
                <button className="history-item" onClick={() => useHistoryItem(h)} title="Click to set result to this value">
                  {h}
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}

export default App;
