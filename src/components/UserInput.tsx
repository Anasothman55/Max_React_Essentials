import NumberInput from "../content/NumberInput.tsx";
import {type Dispatch, type SetStateAction} from "react";
import type {UserInputState} from "../data.ts";

const UserInput = ({userInput, setUserInput}:{
  userInput: UserInputState,
  setUserInput: Dispatch<SetStateAction<UserInputState>>
}) => {


  const handleChange = (inputIdentifier: string, newValue: number) =>{
    setUserInput(prev=> {

      return {
        ...prev,
        [inputIdentifier]: newValue
      }
    })
  }
  
  return (
    <section id={'user-input'}>
      <div className={'input-group'}>
        <NumberInput value={userInput.initialInvestment} label="Initial Investment" inputElement={{onChange: (e) => handleChange("initialInvestment", Number(e.target.value)),}}/>
        <NumberInput value={userInput.annualInvestment} label='Annual Investment' inputElement={{onChange: (e) => handleChange("annualInvestment", Number(e.target.value)),}}/>
      </div>
      <div className={'input-group'}>
        <NumberInput value={userInput.expectedReturn} label={'Expected Return'} inputElement={{onChange: (e) => handleChange("expectedReturn", Number(e.target.value)),}}/>
        <NumberInput value={userInput.duration} label={'Duration'} inputElement={{onChange: (e) => handleChange("duration", Number(e.target.value)),}}/>
      </div>
    </section>
  );
};

export default UserInput;