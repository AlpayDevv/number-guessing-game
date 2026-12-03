import { useState } from "react";
import "./NumberGuessing.css";

function NumberGuessing() {
  const [guess, setGuess] = useState("");
  const [secretNumber, setSecretNumber] = useState(() => Math.floor(Math.random() * 20) + 1);
  const [message, setMessage] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [attempts, setAttempts] = useState(0);

  function handleGuess() {
    if (Number(guess) < 1 || Number(guess) > 20 || !Number.isInteger(Number(guess))) {
      setMessage("Please enter a whole number between 1 and 20!");
      return;
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (Number(guess) > secretNumber) {
      setMessage("Too high!");
    } else if (Number(guess) < secretNumber) {
      setMessage("Too low!");
    } else {
      setMessage(`Correct! You won in ${nextAttempts} attempts!`);
      setIsCorrect(true);
    }
  }

  function playAgain() {
    setSecretNumber(Math.floor(Math.random() * 20) + 1);
    setGuess("");
    setMessage("");
    setIsCorrect(false);
    setAttempts(0);
  }

  return (
    <div className="game-container">
      <div className="game-card">
        <h1>Number Guessing Game</h1>
        <p>Guess a number between 1 and 20.</p>
        <input
          disabled={isCorrect}
          type="number"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          min="1"
          max="20"
          step="1"
        />
        <button disabled={guess === "" || isCorrect} onClick={handleGuess}>
          Guess
        </button>
        <p
          className={
            message.includes("Please") ? "error-message" : message.startsWith("Correct!") ? "success-message" : ""
          }
        >
          {message}
        </p>
        <p className="attempts">Attempts: {attempts}</p>
        {isCorrect && <button onClick={playAgain}>Play Again</button>}
      </div>
    </div>
  );
}

export default NumberGuessing;
