import { useState, useEffect } from "react";

export default function QuizTimer({ timeout, onTimeout, mode }) {
    const[ remainingTime, setRemainingTime ] = useState(timeout);
    
    useEffect(()=>{
        console.log("Timer started with timeout:", timeout);
        const timeoutID = setTimeout(onTimeout,timeout);

        return () => clearTimeout(timeoutID); // Clean up the timeout when component unmounts
    }, [timeout, onTimeout]);
    
    useEffect(() => {
        console.log("Timer interval set for 100ms updates");
        const interval = setInterval(() => {
            setRemainingTime(prevTime => prevTime - 100);
        }, 100);

        return () => clearInterval(interval); // Clean up when component unmounts
    }, []);


    return <progress id="question-time" max={timeout} value={remainingTime} className={mode} />
}