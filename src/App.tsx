import { useEffect, useState } from "react";
import { Button } from "./components/Button/Button";
import { Display } from "./components/Display/Display";
import { Operation } from "./types/calculator";
import { calculate } from "./utils/calculator";
import "./App.css";
import "./components/Display/Display.css";

type HistoryEntry = {
  expression: string;
  result: string;
};

export default function App() {
  const [display, setDisplay] = useState<string>("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const handleNumberInput = (num: string) => {
    if (display === "Erro") {
      setDisplay(num);
      return;
    }

    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
      return;
    }

    setDisplay((prev) => (prev === "0" ? num : prev + num));
  };

  const handleDecimalInput = () => {
    if (display === "Erro") {
      setDisplay("0.");
      setWaitingForNewValue(false);
      return;
    }

    if (waitingForNewValue) {
      setDisplay("0.");
      setWaitingForNewValue(false);
      return;
    }

    if (!display.includes(".")) {
      setDisplay((prev) => prev + ".");
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const handleOperation = (nextOperation: Exclude<Operation, null>) => {
    const currentValue = Number(display);

    if (display === "Erro") {
      return;
    }

    if (previousValue === null) {
      setPreviousValue(currentValue);
      setOperation(nextOperation);
      setWaitingForNewValue(true);
      return;
    }

    if (operation && !waitingForNewValue) {
      try {
        const result = calculate({
          previous: previousValue,
          current: currentValue,
          operation,
        });

        setDisplay(String(result));
        setPreviousValue(result);
      } catch {
        setDisplay("Erro");
        setPreviousValue(null);
        setOperation(null);
        setWaitingForNewValue(false);
        return;
      }
    }

    setOperation(nextOperation);
    setWaitingForNewValue(true);
  };

  const handleEqual = () => {
    if (operation === null || previousValue === null || display === "Erro") {
      return;
    }

    try {
      const currentValue = Number(display);
      const expression = `${previousValue} ${operation} ${currentValue}`;
      const result = calculate({
        previous: previousValue,
        current: currentValue,
        operation,
      });

      setDisplay(String(result));
      setHistory((prev) => [{ expression, result: String(result) }, ...prev].slice(0, 10));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    } catch {
      setDisplay("Erro");
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(false);
    }
  };

  const handleBackspace = () => {
    if (display === "Erro" || waitingForNewValue) {
      setDisplay("0");
      return;
    }

    if (display.length === 1) {
      setDisplay("0");
      return;
    }

    setDisplay((prev) => prev.slice(0, -1));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.altKey || event.metaKey) {
        return;
      }

      if (/^[0-9]$/.test(event.key)) {
        handleNumberInput(event.key);
        return;
      }

      if (event.key === "." || event.key === ",") {
        handleDecimalInput();
        return;
      }

      if (event.key === "+") {
        handleOperation("+");
        return;
      }

      if (event.key === "-") {
        handleOperation("-");
        return;
      }

      if (event.key === "*" || event.key === "x" || event.key === "X") {
        handleOperation("×");
        return;
      }

      if (event.key === "/") {
        handleOperation("÷");
        return;
      }

      if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        handleEqual();
        return;
      }

      if (event.key === "Backspace") {
        event.preventDefault();
        handleBackspace();
        return;
      }

      if (event.key === "Escape" || event.key === "c" || event.key === "C") {
        handleClear();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div className="container">
      <div className="calculator">
        <Display value={display} />

        <div className="row">
          <Button label="C" onClick={handleClear} variant="action" />
          <Button label="⌫" onClick={handleBackspace} variant="action" />
          <Button label="÷" onClick={() => handleOperation("÷")} variant="operator" />
          <Button label="×" onClick={() => handleOperation("×")} variant="operator" />
        </div>

        <div className="row">
          <Button label="7" onClick={() => handleNumberInput("7")} />
          <Button label="8" onClick={() => handleNumberInput("8")} />
          <Button label="9" onClick={() => handleNumberInput("9")} />
          <Button label="-" onClick={() => handleOperation("-")} variant="operator" />
        </div>

        <div className="row">
          <Button label="4" onClick={() => handleNumberInput("4")} />
          <Button label="5" onClick={() => handleNumberInput("5")} />
          <Button label="6" onClick={() => handleNumberInput("6")} />
          <Button label="+" onClick={() => handleOperation("+")} variant="operator" />
        </div>

        <div className="row">
          <Button label="1" onClick={() => handleNumberInput("1")} />
          <Button label="2" onClick={() => handleNumberInput("2")} />
          <Button label="3" onClick={() => handleNumberInput("3")} />
          <Button label="=" onClick={handleEqual} variant="equal" />
        </div>

        <div className="row">
          <Button label="0" onClick={() => handleNumberInput("0")} />
          <Button label="." onClick={handleDecimalInput} />
        </div>

        <div className="history">
          <div className="history-header">
            <strong>Historico</strong>
            <button className="history-clear" onClick={handleClearHistory} type="button">
              Limpar
            </button>
          </div>

          {history.length === 0 ? (
            <p className="history-empty">Sem operacoes ainda.</p>
          ) : (
            <ul className="history-list">
              {history.map((item, index) => (
                <li key={`${item.expression}-${index}`}>
                  <span>{item.expression}</span>
                  <span>= {item.result}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}