import type {InputHTMLAttributes} from "react";


const NumberInput = ({
    label,
    value,
    inputElement
}:{
    label: string,
    value: number,
    inputElement?: InputHTMLAttributes<HTMLInputElement>
}) => {
  return <p>
    <label >{label}</label>
    <input {...inputElement} value={value} type="number" required/>
  </p>
};

export default NumberInput;