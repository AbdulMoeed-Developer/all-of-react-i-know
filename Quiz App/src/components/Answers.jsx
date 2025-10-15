import React, { useRef } from 'react';


export default function Answers({answered, answers, onSelect, selectedAnswer}) {
    const shuffledAnswers = useRef();

      if(!shuffledAnswers.current){
        shuffledAnswers.current = [...answers]
        shuffledAnswers.current.sort(() => Math.random() - 0.5);
      }

        return <ul id="answers">
                    {shuffledAnswers.current.map((op, opId) => {
                        const isSelected = selectedAnswer === op
                        let cssClasses = '';
                        if (!answered && isSelected) {
                        cssClasses = 'selected';
                        }
                        if ((answered === 'correct' || answered === 'wrong') && isSelected) {
                        cssClasses = answered;
                        }
                        return <li className="answer" key={opId}>
                        <button className={cssClasses} onClick={() => onSelect(op)} disabled={answered !== ''}>{op}</button>
                        </li>
                    })}
               </ul>
}