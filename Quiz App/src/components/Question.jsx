import { useState, useCallback } from "react";
import questions from "../questions.js";

import QuizTimer from "./QuizTimer.jsx";
import Answers from "./Answers.jsx";


export default function Question({ index, onSelectAnswer, handleSkipAnswer}) {
    const [answer, setAnswer] = useState({
        selectedAnswer: '',
        isCorrect: null
    })

    let timer = 10000;
    if (answer.selectedAnswer)  {
        timer = 1000; // Reduce timer if an answer is selected
    }  
    
    if (answer.isCorrect !== null) {
        timer = 2000;
    }

    function handleSelectAnswer(answer) {
        setAnswer({
            selectedAnswer: answer,
            isCorrect: null
        });
        setTimeout(() => {
            setAnswer({
                selectedAnswer: answer,
                isCorrect: questions[index].answers[0] === answer
            })

            setTimeout(()=> {
                onSelectAnswer(answer);
            }, 2000)
        }, 1000);
    }
    
    let answered = '';
    if (answer.selectedAnswer && answer.isCorrect !== null) {
        answered = answer.isCorrect ? 'correct' : 'wrong';
    } else if (answer.selectedAnswer) {
        answered = 'answered';
    }

    return(
        <div id="question">
                    <QuizTimer
                        key={timer}
                        timeout={timer}
                        onTimeout={answer.selectedAnswer === ''? handleSkipAnswer : null}
                        mode={answered}
                    />
                    <h1>{questions[index].text}</h1>
                    <Answers 
                        answers={questions[index].answers}
                        selectedAnswer={answer.selectedAnswer}
                        answered={answered}
                        onSelect={handleSelectAnswer}
                    />
        </div>
    )
}