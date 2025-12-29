import Header from "./components/Header.tsx";
import UserInput from "./components/UserInput.tsx";
import {useState} from "react";
import type {UserInputState} from "./data.ts";
import Results from "./components/Results.tsx";


function App() {

  const [userInput, setUserInput] = useState<UserInputState>({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10
  })

  const inputIsValid = userInput.duration >= 1

  return (
    <>
      <Header/>
      <UserInput userInput={userInput} setUserInput={setUserInput}/>
      { inputIsValid ? <Results input={userInput}/> : <p className={"center"}>Please input valid duration</p> }
    </>
  )
}

export default App
