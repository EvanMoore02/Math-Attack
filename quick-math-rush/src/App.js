import React, { useState, useEffect } from "react";

const generateEquation = () => {
  const ops = ["+", "-", "×", "÷"];
  const op = ops[Math.floor(Math.random() * ops.length)];
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  let value;
  switch (op) {
    case "+": value = a + b; break;
    case "-": value = a - b; break;
    case "×": value = a * b; break;
    case "÷": value = parseFloat((a / b).toFixed(1)); break;
    default: value = 0;
  }
  return { text: `${a}${op}${b}`, value };
};

const generateGrid = () => {
  const correct = generateEquation();
  const target = correct.value;

  const grid = Array.from({ length: 9 }, () => {
    let eq;
    do {
      eq = generateEquation();
    } while (eq.value === target);
    return eq;
  });

  const randIndex = Math.floor(Math.random() * 9);
  grid[randIndex] = correct;
  return { grid, target };
};

export default function App() {
  const [grid, setGrid] = useState([]);
  const [target, setTarget] = useState(0);
  const [score, setScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showX, setShowX] = useState(false);

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsPlaying(false);
    }
  }, [isPlaying, timeLeft]);

  const startGame = () => {
    const { grid, target } = generateGrid();
    setGrid(grid);
    setTarget(target);
    setScore(0);
    setMistakes(0);
    setTimeLeft(60);
    setIsPlaying(true);
  };

  const handleClick = (val) => {
    if (!isPlaying) return;

    if (val === target) {
      setScore(s => s + 1);
      const { grid, target } = generateGrid();
      setGrid(grid);
      setTarget(target);
    } else {
      setShowX(true);
      setTimeout(() => {
        setShowX(false);
        const { grid, target } = generateGrid();
        setGrid(grid);
        setTarget(target);
      }, 700);

      setMistakes(m => {
        const newMistakes = m + 1;
        if (newMistakes >= 3) setIsPlaying(false);
        return newMistakes;
      });
    }
  };

  // HOME SCREEN
  if (!isPlaying) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>🧮 Quick Math Rush</h1>

        {(timeLeft === 0 || mistakes >= 3) && (
          <>
            <p style={styles.endText}>🏁 Final Score: <b>{score}</b></p>
            <p style={styles.endText}>❌ Mistakes: <b>{mistakes}</b></p>
          </>
        )}

        <div style={styles.instructions}>
          <h2 style={styles.instructionHeader}>How to Play 🎯</h2>
          <p>You'll see a <b>target number</b> — click the equation that equals it.</p>
          <p>You have <b>60 seconds</b> and <b>3 mistakes</b>.</p>
        </div>

        <button style={styles.startButton} onClick={startGame}>
          Start Game 🚀
        </button>
      </div>
    );
  }

  // GAME SCREEN
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🧮 Quick Math Rush</h1>

      <div style={styles.targetBox}>
        <div style={styles.targetLabel}>Target</div>
        <div style={styles.targetValue}>{target}</div>
      </div>

      <div style={styles.stats}>
        <div>✅ <b>{score}</b></div>
        <div>❌ <b>{mistakes}/3</b></div>
        <div>⏱️ <b>{timeLeft}s</b></div>
      </div>

      {showX && <div style={styles.wrongX}>X</div>}

      <div style={styles.grid}>
        {grid.map((eq, i) => (
          <button
            key={i}
            style={styles.tile}
            onClick={() => handleClick(eq.value)}
          >
            {eq.text}
          </button>
        ))}
      </div>
    </div>
  );
}

// STYLES
const styles = {
  container: {
    textAlign: "center",
    fontFamily: "'Poppins', sans-serif",
    padding: "40px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #9c27b0, #2196f3, #00bcd4)",
    color: "#fff",
  },
  title: {
    fontSize: "48px",
    marginBottom: "20px",
    fontWeight: 800,
  },
  targetBox: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: "20px",
    display: "inline-block",
    padding: "25px 50px",
    marginBottom: "25px",
  },
  targetLabel: { fontSize: "18px" },
  targetValue: {
    fontSize: "56px",
    color: "#ffeb3b",
    fontWeight: 700,
  },
  stats: {
    display: "flex",
    justifyContent: "center",
    gap: "60px",
    marginBottom: "30px",
    fontSize: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 140px)",
    gap: "20px",
    justifyContent: "center",
  },
  tile: {
    fontSize: "24px",
    padding: "20px",
    borderRadius: "16px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "rgba(255,255,255,0.15)",
    color: "#fff",
  },
  startButton: {
    fontSize: "22px",
    padding: "14px 32px",
    borderRadius: "12px",
    cursor: "pointer",
    border: "none",
    backgroundColor: "#4caf50",
    color: "white",
    fontWeight: 600,
    marginTop: "25px",
  },
  endText: {
    fontSize: "24px",
    margin: "8px 0",
  },
  wrongX: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    fontSize: "160px",
    color: "rgba(255,0,0,0.85)",
    fontWeight: "bold",
    zIndex: 999,
  },
  instructions: {
    maxWidth: "500px",
    margin: "30px auto",
    background: "rgba(255,255,255,0.1)",
    padding: "20px",
    borderRadius: "16px",
  },
  instructionHeader: {
    fontSize: "26px",
    marginBottom: "10px",
  },
};