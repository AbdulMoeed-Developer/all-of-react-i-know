import { useState, useCallback} from "react";
import questions from "../questions.js";
import Question from "./Question.jsx";
import Summary from "./Summary.jsx";

export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([]);
  const activeQuestionIndex = userAnswers.length;
  const quizCompleted = userAnswers.length === questions.length;

  const handleSelectOption = useCallback(function handleSelectOption(option) {
    setUserAnswers(prevAnswers => {
      return [...prevAnswers, option]
    });
    console.log(userAnswers);
  },[]);

  const handleSkipAnswer = useCallback(() => handleSelectOption(null), [handleSelectOption]);

  // ✅ Return early if quiz is done — don't let rest of code run
  if (quizCompleted) {
    return (
      <Summary userAnswers={userAnswers}/>
    );
  }


  return (
    <div id="quiz">
        <Question  
          key={activeQuestionIndex} // Reset timer on question change because the quiztimer doesnt change so its not recreated every time but as we put key in it the key changes and so does the component and hence the timer IS RECREATED!!
          index={activeQuestionIndex}
          handleSkipAnswer={handleSkipAnswer}
          onSelectAnswer={handleSelectOption}
        />
    </div>
  );
}
