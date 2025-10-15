export default function Log({gameTurnsList}){
    console.log(gameTurnsList)
    return <ol id="log">
        {gameTurnsList.map((turn , index)=>(
            <li key={index}>
                Player {turn.player} selected row {turn.square.row} and column {turn.square.col}.
            </li>
        ))}
    </ol>
}