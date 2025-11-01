import { useCallback, useEffect, useMemo, useState } from "react"
import { playAlarm, requestNotificationPermission, showNotification } from "./components/notification"

function App() {

  const pomodoroSession = useMemo(() => [
    {
      session : "Focus",
      time : 25
    },
    {
      session : "Short Break",
      time : 5
    },
    {
      session : "Long Break",
      time : 15
    } 
], [])

  const [isActive, setIsActive] = useState(false)
  const [pomodoroRepetion, setPomodoroRepetion] = useState(0)
  const [pomodoroTime, setPomodoroTime] = useState(pomodoroSession[0].time)
  const [timeInSeconds, setTimeInSeconds] = useState(pomodoroTime * 60)
  const [ActiveSession, setActiveSession] = useState(pomodoroSession[0].session)
  
  const sessionStyle = (session : string) => {
    return `${ActiveSession == session ? "bg-white/10" : ""} cursor-pointer rounded-md px-4 py-2 text-white/70 sm:text-sm md:text-md`
  }

  const toggleTimer = () => {
    setIsActive(!isActive)
  }

  const resetTimer = () => {
    setIsActive(false)
    setTimeInSeconds(pomodoroTime * 60)
  }

  const formatTime = (totalSeconds : number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
  };

  const focusSession = useCallback(() => {
    setPomodoroTime(pomodoroSession[0].time)
    setActiveSession(pomodoroSession[0].session)
    setTimeInSeconds(pomodoroSession[0].time * 60)
  }, [pomodoroSession])

  const breakSession = useCallback(() => {
    if(pomodoroRepetion % 4 == 0){
     
    setPomodoroTime(pomodoroSession[2].time)
    setActiveSession(pomodoroSession[2].session)
    setTimeInSeconds(pomodoroSession[2].time * 60)

    } else {
      setPomodoroTime(pomodoroSession[1].time)
      setActiveSession(pomodoroSession[1].session)
      setTimeInSeconds(pomodoroSession[1].time * 60)

    }
  }, [pomodoroRepetion, pomodoroSession])



  useEffect(()=> {
    requestNotificationPermission()

 
  }, [])


  useEffect(() => {
    let interval = 0;

    if(isActive && timeInSeconds > 0 ){
        interval = setInterval(() => {
            setTimeInSeconds(prevTimes => prevTimes - 1)
        }, 1000)
        document.title = `${ActiveSession} : ${formatTime(timeInSeconds)}` 
    } else if( timeInSeconds == 0){
      setIsActive(false)
      clearInterval(interval)
      showNotification(pomodoroTime)
      playAlarm();

      document.title = `${pomodoroTime < 25 ? pomodoroTime + " menit istirahat selesai!!!" : pomodoroTime + " menit waktu fokus selesai!" } `

     if(ActiveSession === "Focus"){
      breakSession()
     } else {
      focusSession()
     }

      setPomodoroRepetion(reps => reps + 1)
    } else {
      clearInterval(interval)
    }
    
        return () => clearInterval(interval);
  }, [timeInSeconds, isActive, pomodoroTime, ActiveSession, breakSession, focusSession])

  return (
    <div className="min-h-dvh w-full bg-stone-900 flex items-center justify-center">
    <div className="w-full mx-4 md:mx-8 max-w-2xl bg-white/10 rounded-md border-white/5 border-2 text-white p-4">
    <h1 className="text-center font-bold md:text-4xl sm:text-3xl mb-6 border-b-4 pb-4 border-b-white/5 ">Simple Pomodoro Timer</h1>
   <p className="text-center font-bold mb-4">
    reps : {pomodoroRepetion} 
   </p>
      <div className="flex items-center justify-center sm:gap-4 md:gap-8">
        {
          pomodoroSession.map((items, index) => {
            return (
              <button key={index} onClick={() => {setPomodoroTime(items.time); setTimeInSeconds(items.time * 60); setIsActive(false);  setActiveSession(items.session)}} className={sessionStyle(items.session)} >{items.session}</button>
            )
          })
        }
       </div>
      <div className="my-12">
        <h2 className="text-center text-8xl font-bold mt-8">{formatTime(timeInSeconds)}</h2>
      </div>
      <div className="flex items-center justify-center gap-4"> 
        {
          isActive ? (
            <>
            <button onClick={toggleTimer} className="bg-white/10 cursor-pointer rounded-md px-4 py-2 font-bold text-white/90 text-md">pause</button>
            <button onClick={resetTimer} className="bg-white/10 cursor-pointer rounded-md px-4 py-2 font-bold text-white/90 text-md">reset</button>
            </>

          ) :(
            <button onClick={toggleTimer} className="bg-white/10 cursor-pointer rounded-md px-4 py-2 font-bold text-white/90 text-md">Start</button>
          )
        }

      </div>
      
    </div>
    </div>
  )
}

export default App
