import { useState , useRef } from "react";

export default function Player() {
  const playerName = useRef(); //this always contains a current property as use below

  const [enteredPlayerName , setEnteredPlayerName] = useState('');

  function handleClick(){
    setEnteredPlayerName(playerName.current.value);     //current in this case is an object in which all the input data is stored we connected the using the playerName variable.
  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName? enteredPlayerName : 'unknown entity'}</h2>
      <p>
        <input ref={playerName} type="text"/>
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
