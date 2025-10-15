import { useState } from "react";

import Header from "./components/Header"
import UserInput from "./components/userInput"
import Result from "./components/Result";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

const inputIsValid = userInput.duration >= 1;

function handleChange(inputIdentifier , value){
    setUserInput((prevUserInput) => ({
        ...prevUserInput,
        [inputIdentifier]:value,
    })) 
}



  return (
    <>
    <Header/>
    <UserInput userInput={userInput} onUserInput={handleChange}/>
    {!inputIsValid && <p className="center">Please Enter a Valid Input</p>}
    {inputIsValid && <Result input={userInput} />}
    </>
  )
}

export default App
