import { useState } from "react";

export default function UserInput({userInput , onUserInput}){
   return <section id="user-input">
    <div className="input-group">
        <p>
            <label>Initial Investment</label>
            <input type="number" 
                   name="initialInvestment"
                   value={userInput.initialInvestment} 
                   onChange={(event) => {onUserInput(event.target.name , event.target.value)}}
            />
        </p>
        <p>
            <label>Annual Investment</label>
            <input type="number" 
                   name="annualInvestment"
                   value={userInput.annualInvestment}
                   onChange={(event) => {onUserInput(event.target.name , event.target.value)}}
            />
        </p>
    </div>
    <div className="input-group">
        <p>
            <label>Expected Return Rate Annualy</label>
            <input type="number" 
                   name="expectedReturn" 
                   value={userInput.expectedReturn}
                   onChange={(event) => {onUserInput(event.target.name , event.target.value)}}
            />
        </p>
        <p>
            <label>Duration</label>
            <input type="number" 
                   name="duration"
                   value={userInput.duration}
                   onChange={(event) => {onUserInput(event.target.name , event.target.value)}}
            />
        </p>
    </div>
   </section>
}