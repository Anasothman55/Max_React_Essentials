import type {UserInputState} from "../data.ts";
import {calculateInvestmentResults, formatter} from "../util/investment.tsx";

const Results = ({input}:{input: UserInputState}) => {

  const clc = calculateInvestmentResults(input)
  const initialInvestment = clc[0].valueEndOfYear - clc[0].interest - clc[0].annualInvestment

  console.log(clc)
  return (
    <table id={'result'}>
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {clc.map((c,i)=> {
          const totalInterest: number = c.valueEndOfYear - c.annualInvestment * c.year - initialInvestment
          const totalAmountInvested = c.valueEndOfYear - totalInterest

          return <tr key={i}>
            <td>{c.year}</td>
            <td>{formatter.format(c.valueEndOfYear)}</td>
            <td>{formatter.format(c.interest)}</td>
            <td>{formatter.format(totalInterest)}</td>
            <td>{formatter.format(totalAmountInvested)}</td>
          </tr>
        })}
      </tbody>
    </table>
  );
};

export default Results;