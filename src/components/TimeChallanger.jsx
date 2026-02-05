import { useState, useRef } from "react";
import ResultModal from "./ResultModal";

export default function TimeChallanger({ title, targetTime }) {
  const timer = useRef();
  const dialog = useRef();

  const [timesRemaining, setTimesRemaining] = useState(targetTime * 1000);
  const isActive = timesRemaining > 0 && timesRemaining < targetTime * 1000;

  if (timesRemaining <= 0) {
    clearInterval(timer.current);
    dialog.current.open();
  }

  function handleReset() {
    setTimesRemaining(targetTime * 1000);
  }
  function handleStart() {
    timer.current = setInterval(() => {
      setTimesRemaining((prevTimesRemaining) => prevTimesRemaining - 10);
    }, 10);
  }

  function handleStop() {
    dialog.current.open();
    clearInterval(timer.current);
  }
  return (
    <>
      <ResultModal
        ref={dialog}
        remainingTime={timesRemaining}
        targetTime={targetTime}
        onReset={handleReset}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {targetTime} Second{targetTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={isActive ? handleStop : handleStart}>
            {isActive ? "Stop" : "Start"} Challange
          </button>
        </p>
        <p className={isActive ? "active" : undefined}>
          {isActive ? "Timer is Running" : "Timer Inactive"}
        </p>
      </section>
    </>
  );
}
