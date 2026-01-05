"use client";
import { useEffect, useState } from "react";

export default function pomodoro() {
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const i = setInterval(() => setTime(t => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(i);
  }, [running]);

  const m = Math.floor(time / 60);
  const s = time % 60;

  return (
    <div className="fixed top-4 right-4 bg-amber-50 shadow-xl rounded-xl p-4 w-52 z-50">
      <h3 className="text-center font-semibold mb-2">Pomodoro</h3>
      <div className="text-center text-3xl font-mono mb-3">
        {m}:{s.toString().padStart(2, "0")}
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setRunning(true)}
          className="flex-1 bg-green-500 text-white rounded py-1"
        >
          Start
        </button>
        <button
          onClick={() => {
            setRunning(false);
            setTime(25 * 60);
          }}
          className="flex-1 bg-red-500 text-white rounded py-1"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
