import { useState } from "react";

function App(){
  const[dice, setDice] = useState(1);

  const rollDice = () => {
    const randomNumber = 
    Math.floor(Math.random() * 6) + 1;

    setDice(randomNumber);
  };

  return(
    
    <div style={{marginTop: "100px", textAlign: "center"}}>
      <h1>Dice Roller App</h1>
      <h2>🎲 {dice}</h2>
      <button onClick={rollDice}>Roll Dice</button>
    </div>
  );
}

export default App;