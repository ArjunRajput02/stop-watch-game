import { useRef, useState } from "react";
export default function Player() {
   const playerName = useRef();

  const [editPlayerName, setEditPlayerName] = useState();
  function handleClick() {
    setEditPlayerName(playerName.current.value);
  }
  return (
    <section id="player">
      <h2>Welcome {editPlayerName ? editPlayerName : "Unknown Entity"}</h2>
      <p>
        <input ref={playerName} type="text" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
