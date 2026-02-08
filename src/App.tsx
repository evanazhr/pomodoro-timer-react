import { useCallback, useEffect, useMemo, useState } from "react";
import {
  playAlarm,
  requestNotificationPermission,
  showNotification,
} from "./components/notification";
import { cn, formatTime } from "./lib/utils";
import { BG_THEMES, pomoSession, SESSION_THEMES } from "./constants";

function App() {
  const pomodoroSession = useMemo(() => pomoSession, []);

  const [pomodoroRepetion, setPomodoroRepetion] = useState(() => {
    const savedReps = localStorage.getItem("pomo_reps");
    return savedReps ? parseInt(savedReps) : 0;
  });

  const [isActive, setIsActive] = useState(false);
  const [pomodoroTime, setPomodoroTime] = useState(pomodoroSession[0].time);
  const [timeInSeconds, setTimeInSeconds] = useState(pomodoroTime * 60);
  const [ActiveSession, setActiveSession] = useState(
    pomodoroSession[0].session,
  );

  useEffect(() => {
    localStorage.setItem("pomo_reps", pomodoroRepetion.toString());
  }, [pomodoroRepetion]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeInSeconds(pomodoroTime * 60);
  };

  const focusSession = useCallback(() => {
    setPomodoroTime(pomodoroSession[0].time);
    setActiveSession(pomodoroSession[0].session);
    setTimeInSeconds(pomodoroSession[0].time * 60);
  }, [pomodoroSession]);

  const breakSession = useCallback(
    (reps: number) => {
      if (reps !== 0 && reps % 4 === 0) {
        setPomodoroTime(pomodoroSession[2].time);
        setActiveSession(pomodoroSession[2].session);
        setTimeInSeconds(pomodoroSession[2].time * 60);
      } else {
        setPomodoroTime(pomodoroSession[1].time);
        setActiveSession(pomodoroSession[1].session);
        setTimeInSeconds(pomodoroSession[1].time * 60);
      }
    },
    [pomodoroSession],
  );

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  useEffect(() => {
    let interval: number;

    if (isActive && timeInSeconds > 0) {
      interval = window.setInterval(() => {
        setTimeInSeconds((prevTimes) => prevTimes - 1);
      }, 1000);
      document.title = `${ActiveSession} : ${formatTime(timeInSeconds)}`;
    } else if (timeInSeconds === 0) {
      setIsActive(false);
      showNotification(pomodoroTime);
      playAlarm();

      document.title = `${ActiveSession} Selesai!`;

      if (ActiveSession === "Focus") {
        const nextReps = pomodoroRepetion + 1;
        setPomodoroRepetion(nextReps);
        breakSession(nextReps);
      } else {
        focusSession();
      }
    }

    return () => clearInterval(interval);
  }, [
    timeInSeconds,
    isActive,
    pomodoroTime,
    ActiveSession,
    breakSession,
    focusSession,
    pomodoroRepetion,
  ]);

  const clearStats = () => {
    if (window.confirm("Reset total repetisi ke nol?")) {
      setPomodoroRepetion(0);
      localStorage.removeItem("pomo_reps");
    }
  };

  return (
    <div
      className={cn(
        "min-h-dvh w-full flex items-center justify-center transition-colors duration-1000 ease-in-out",
        BG_THEMES[ActiveSession as keyof typeof BG_THEMES] || "bg-stone-900",
      )}
    >
      <div
        className={cn(
          "w-full mx-4 md:mx-8 max-w-2xl rounded-xl border-2 p-6 transition-all duration-700 shadow-2xl backdrop-blur-sm",
          SESSION_THEMES[ActiveSession as keyof typeof SESSION_THEMES] ||
            "bg-white/10 border-white/5 text-white",
        )}
      >
        <div className="flex justify-between items-start mb-6 border-b-2 border-b-white/10 pb-4">
          <h1 className="font-bold uppercase md:text-3xl text-xl tracking-widest">
            Simple Pomodoro
          </h1>
          <button
            onClick={clearStats}
            className="text-[10px] uppercase bg-white/10 px-2 py-1 rounded hover:bg-white/20 transition-all cursor-pointer"
          >
            Clear Reps
          </button>
        </div>

        <p className="text-center font-medium mb-4 opacity-70 italic">
          Total Repetisi: {pomodoroRepetion}
        </p>

        <div className="flex items-center justify-center gap-2 md:gap-4">
          {pomodoroSession.map((items, index) => (
            <button
              key={index}
              onClick={() => {
                setPomodoroTime(items.time);
                setTimeInSeconds(items.time * 60);
                setIsActive(false);
                setActiveSession(items.session);
              }}
              className={cn(
                "cursor-pointer rounded-lg px-4 py-2 text-sm md:text-base transition-all duration-300",
                ActiveSession === items.session
                  ? "bg-white/20 font-bold shadow-inner"
                  : "opacity-50 hover:opacity-100 hover:bg-white/5",
              )}
            >
              {items.session}
            </button>
          ))}
        </div>

        <div className="my-16">
          <h2 className="text-center text-8xl md:text-9xl font-black tracking-tighter tabular-nums drop-shadow-md">
            {formatTime(timeInSeconds)}
          </h2>
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={toggleTimer}
            className={cn(
              "min-w-[140px] cursor-pointer rounded-full px-8 py-3 font-bold uppercase tracking-wider transition-all active:scale-95 shadow-lg",
              isActive
                ? "bg-red-500/20 border border-red-500/50 text-red-200"
                : "bg-white text-stone-900 hover:scale-105",
            )}
          >
            {isActive ? "pause" : "start focus"}
          </button>

          <button
            onClick={resetTimer}
            className="bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer rounded-full px-8 py-3 font-bold uppercase tracking-wider transition-all"
          >
            reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
