import { useState } from "react"

export default function Player({ initialName, symbol, isActive, onChangeName}){
    const [playerName , setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing ] = useState(false)
    function clickHandler(){
       setIsEditing((editing)=> !editing);
       if(isEditing){
        onChangeName(symbol, playerName);
    }
    }

    function handleChange(event){ //event is an argument passed to us when the event onChange occurs        
        setPlayerName(event.target.value);
    }

    let editablePlayerName = <span className="player-name">{playerName}</span>
    let btnCaption = 'EDIT'
    if(isEditing){
        editablePlayerName = <input type="text" required value={playerName} onChange={handleChange}></input>
        btnCaption = 'SAVE';
    }

    return(
        <>
        <li className={isActive? 'active' : undefined}>
            <span className="player">
                {editablePlayerName}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={clickHandler}>{btnCaption}</button>
        </li>
        </>
    )
}