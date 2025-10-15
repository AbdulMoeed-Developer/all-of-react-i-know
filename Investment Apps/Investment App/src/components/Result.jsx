import { calculateInvestmentResults, formatter  } from "../util/investment";

export default function Result({ input }) {
  const computedValues = calculateInvestmentResults(input); // Returns an array
  const initialInvestment =
    computedValues[0].valueEndOfYear -
    computedValues[0].interest -
    computedValues[0].annualInvestment;


  if (!computedValues || computedValues.length === 0) {
    return <p>No data to display.</p>;
  }

  return (
    <table id="result">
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
        {computedValues.map((computedValue, index) => {
            const totalInterest =
                       computedValue.valueEndOfYear -
                       computedValue.annualInvestment * computedValue.year -
                       initialInvestment;
            const totalAmountInvested = computedValue.valueEndOfYear - totalInterest;
            return(
                <tr key={index}>
                    <td>{computedValue.year}</td>
                    <td>{formatter.format(computedValue.valueEndOfYear)}</td>
                    <td>{formatter.format(computedValue.interest)}</td>
                    <td>{formatter.format(totalInterest)}</td>
                    <td>{formatter.format(totalAmountInvested)}</td>
                </tr>
            )
        })}
      </tbody>
    </table>
  );
}

// import { calculateInvestmentResults, formatter } from '../util/investment.js';


// export default function Results({ input }) {
//   const results = [];
//   calculateInvestmentResults(input, results);
//   const initialInvestment =
//     results[0].valueEndOfYear -
//     results[0].interest -
//     results[0].annualInvestment;

//   return (
//     <table id="result">
//       <thead>
//         <tr>
//           <th>Year</th>
//           <th>Investment Value</th>
//           <th>Interest (Year)</th>
//           <th>Total Interest</th>
//           <th>Invested Capital</th>
//         </tr>
//       </thead>
//       <tbody>
//         {results.map((yearData) => {
//           const totalInterest =
//             yearData.valueEndOfYear -
//             yearData.annualInvestment * yearData.year -
//             initialInvestment;
//           const totalAmountInvested = yearData.valueEndOfYear - totalInterest;

//           return (
//             <tr key={yearData.year}>
//               <td>{yearData.year}</td>
//               <td>{formatter.format(yearData.valueEndOfYear)}</td>
//               <td>{formatter.format(yearData.interest)}</td>
//               <td>{formatter.format(totalInterest)}</td>
//               <td>{formatter.format(totalAmountInvested)}</td>
//             </tr>
//           );
//         })}
//       </tbody>
//     </table>
//   );
// }




// import { calculateInvestmentResults } from "../util/investment";

// export default function Result({input}){
//     const computedValue = calculateInvestmentResults(input)
//     return (
//       <ul>
//         {computedValue.map((val , index)=>{
//             return( 
//                 <li key={index}>Year: {val.year}, Interest: {val.interest} , Value: {val.valueEndOfYear} , Annual Investment: {val.annualInvestment}</li>
//             )
//         }
//         )}
//       </ul> 
//     )
// }