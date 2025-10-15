import React, { useState } from 'react';
import { useRef } from 'react';
export default function Player({name, symbol, isActive, onChangeName}) {
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(name); // This will create a state variable to store the name of the player
    function handleEditClick() {
        // setIsEditing(!isEditing);  This will toggle the edit mode on and off but this is not the right way to do it.
        setIsEditing((editing) => !editing); // This will toggle the edit mode on and off.
        if (isEditing) {
                    onChangeName(symbol, playerName); // This will call the onChangeName function passed from the parent component to update the name of the player.
        }
    }

    function handleChange(event) {
        setPlayerName(event.target.value); // This will update the name of the player when the input changes.
    }
// const   player1 = useRef(null); // This will create a reference to the input element.
// const   player2  = useRef(null); // This will create a reference to the input element.

    return(
        <li className={isActive? 'active' : undefined}>
        <span className="player">
            {isEditing? <input onChange={handleChange} type="text" defaultValue={playerName} /> : <span className="player-name">{playerName}</span>}
            <span className="player-symbol">{symbol}</span>
        </span>    
        <button onClick={handleEditClick}>{isEditing? 'Save' : 'Edit'}</button>
        </li>

    )
}