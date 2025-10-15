// export default function Log({turns}) {
//     return <ol id="log">
//         {turns.map((turn,turnIndex)=> {
//             return <li key={turnIndex}>
//                 <span>{`Player ${turn.player} selected square (${turn.square.row}, ${turn.square.col})`}</span>
//             </li>
//         })}
//     </ol>
// }

export default function Log({turns}){
    return <ol id="log">
        {turns.map((turn,turnIndex) => (
            <li key={turnIndex}>
                {`Player ${turn.player} selected the square at (${turn.square.row}, ${turn.square.col})`}
            </li>
        ))}
    </ol>
}