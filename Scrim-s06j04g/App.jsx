import { useState, useEffect, useRef } from "react";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";

function Die({ value, isHeld, hold }) {
  const dots = {
    1: ["center"],
    2: ["top-left", "bottom-right"],
    3: ["top-left", "center", "bottom-right"],
    4: ["top-left", "top-right", "bottom-left", "bottom-right"],
    5: ["top-left", "top-right", "center", "bottom-left", "bottom-right"],
    6: ["top-left", "top-right", "middle-left", "middle-right", "bottom-left", "bottom-right"]
  };

  return (
    <div
      className={`die ${isHeld ? "held" : ""}`}
      onClick={hold}
    >
      {dots[value].map((pos, i) => (
        <span key={i} className={`dot ${pos}`}></span>
      ))}
    </div>
  );
}

export default function App() {
  const [dice, setDice] = useState(generateAllNewDice());
  const [rolls, setRolls] = useState(0);
  const [time, setTime] = useState(0);
  const buttonRef = useRef(null);
const gameWon = dice.every(d => d.isHeld) &&
    dice.every(d => d.value === dice[0].value);

  useEffect(() => {
    if (gameWon) buttonRef.current.focus();
  }, [gameWon]);

  useEffect(() => {
    if (!gameWon) {
      const timer = setInterval(() => {
        setTime(t => t + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameWon]);

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid()
    }));
  }

  function rollDice() {
    if (!gameWon) {
      setDice(old => old.map(d =>
        d.isHeld ? d : { ...d, value: Math.ceil(Math.random() * 6) }
      ));
      setRolls(r => r + 1);
    } else {
      setDice(generateAllNewDice());
      setRolls(0);
      setTime(0);
    }
  }
  function hold(id) {
    setDice(old => old.map(d =>
      d.id === id ? { ...d, isHeld: !d.isHeld } : d
    ));
  }

  return (
    <main>
      {gameWon && <Confetti />}
      <h1>Tenzies</h1>
      <p>Roll until all dice are same. Click dice to hold.</p>
      <div className="stats">
        <p>Rolls: {rolls}</p>
        <p>Time: {time}s</p>
      </div>
      <div className="dice-container">
        {dice.map(d => (
          <Die
            key={d.id}
            value={d.value}
            isHeld={d.isHeld}
            hold={() => hold(d.id)}
          />
        ))}
      </div>
      <button ref={buttonRef} onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}
