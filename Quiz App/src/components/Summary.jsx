import quizCompImg from "../assets/quiz-complete.png";
import questions  from "../questions";

export default function Summary({userAnswers}) {
    // Calculate the number of correct, incorrect, and skipped answers
    // const correctAnswers = userAnswers.filter((answer, index) => answer === questions[index].answers[0]).length;
    // const incorrectAnswers = userAnswers.filter((answer, index) => answer !== questions[index].answers[0] && answer !== null).length;
    // const skippedAnswers = userAnswers.filter(answer => answer === null).length;
    // const totalQuestions = questions.length;
    // const correctPercentage = ((correctAnswers / totalQuestions) * 100).toFixed(2);
    // const incorrectPercentage = ((incorrectAnswers / totalQuestions) * 100).toFixed(2);
    // const skippedPercentage = ((skippedAnswers / totalQuestions) * 100).toFixed(2);
    // console.log("Correct Answers:", correctAnswers);
    // console.log("Incorrect Answers:", incorrectAnswers);


    const correctAnswers = userAnswers.filter((ans, index) => ans === questions[index].answers[0])
    const incorrectAnswers = userAnswers.filter((ans, index) => ans !== questions[index].answers[0] && ans !== null)
    const skippedAnswers = userAnswers.filter((ans , index) => ans === null)
    const totalQuestions = questions.length;

    const correctPercentage = correctAnswers.length / totalQuestions * 100;
    const incorrectPercentage = incorrectAnswers.length / totalQuestions * 100;
    const skippedPercentage = skippedAnswers.length / totalQuestions * 100;
    let cssClass = '';


    return (
      <div id="summary">
        <img src={quizCompImg} alt="Trophy Image" />
        <h2>Quiz Completed!</h2>
        <div id="summary-stats">
            <p>
                <span className="number">{Math.floor(correctPercentage)}% </span>
                <span className="text">Correctly Answered Questions</span>
            </p>
            <p>
                <span className="number">{Math.floor(incorrectPercentage)}% </span>
                <span className="text">Incorrectly Answered Questions</span>
            </p>
            <p>
                <span className="number">{isNaN(skippedPercentage) ? 0 : Math.floor(skippedPercentage)}%</span>
                <span className="text">Skipped Questions</span>
            </p>
        </div>
        {/* <ol>
                {userAnswers.map((answer, index) => (
                    if (answer === null) {
                        cssClass = 'skipped';
                    } else if (answer === questions[index].answers[0]) {
                        cssClass = 'correct';
                    } else {
                        cssClass = 'wrong';
                    }
                    return (
                    <li key={index}>
                        <h3>{index + 1}</h3>
                        <p className="question">{questions[index].text}</p>
                        <p className="user-answer">{answer ?? 'skipped'}</p>
                        <p className="user-answer" style={{color : 'white'}}>{questions[index].answers[0]}</p>
                    </li>
                    )
                ))}
        </ol> */}
<ol>
  {userAnswers.map((answer, index) => {
    let cssClass = 'user-answer';

    if (answer === null) {
      cssClass += ' skipped';
    } else if (answer === questions[index].answers[0]) {
      cssClass += ' correct';
    } else {
      cssClass += ' wrong';
    }

    return (
      <li key={index} className={cssClass}>
        <h3>{index + 1}</h3>
        <p className="question">{questions[index].text}</p>
        <p className={cssClass}>
          {answer ?? 'Skipped'}
        </p>
        <p className="correct-answer" style={{ color: 'white' }}>
          <strong>Correct Answer:</strong> {questions[index].answers[0]}
        </p>
      </li>
    );
  })}
</ol>
      </div>
    ); 
}