import { useState } from "react";

function App() {
  const questions = [
    {
      question: "What is the capital of India?",
      options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
      correctAnswer: 1,
    },
    {
      question: "Which language is used for web apps?",
      options: ["Python", "JavaScript", "C++", "Java"],
      correctAnswer: 1,
    },
    {
      question: "Who is the founder of Microsoft?",
      options: ["Steve Jobs", "Bill Gates", "Elon Musk", "Mark Zuckerberg"],
      correctAnswer: 1,
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedOptionId === null) {
      setError("Please select an option");
      return;
    }

    setError("");
    setIsSubmitted(true);

    // Wait 1.5 sec before moving next
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOptionId(null);
        setIsSubmitted(false);
      } else {
        alert("Quiz submitted successfully 🎉");
      }
    }, 1500);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        <p style={styles.progress}>
          Question {currentQuestion + 1} of {questions.length}
        </p>

        <h2 style={styles.question}>
          {questions[currentQuestion].question}
        </h2>

        {questions[currentQuestion].options.map((option, index) => {
          const isCorrect =
            index === questions[currentQuestion].correctAnswer;
          const isSelected = index === selectedOptionId;

          let bgColor = "#ffffff";
          let borderColor = "#ccc";

          if (isSubmitted) {
            if (isCorrect) {
              bgColor = "#dcfce7"; // green
              borderColor = "green";
            } else if (isSelected && !isCorrect) {
              bgColor = "#fee2e2"; // red
              borderColor = "red";
            }
          } else if (isSelected) {
            bgColor = "#e0f2fe";
            borderColor = "#0284c7";
          }

          return (
            <div
              key={index}
              onClick={() => {
                if (!isSubmitted) {
                  setSelectedOptionId(index);
                  setError("");
                }
              }}
              style={{
                ...styles.option,
                background: bgColor,
                border: `2px solid ${borderColor}`,
              }}
            >
              <input
                type="radio"
                name="option"
                checked={isSelected}
                readOnly
              />
              <span style={{ marginLeft: "10px" }}>
                {String.fromCharCode(65 + index)}. {option}
              </span>
            </div>
          );
        })}

        {error && <p style={styles.error}>{error}</p>}

        <button
          onClick={handleSubmit}
          disabled={selectedOptionId === null || isSubmitted}
          style={{
            ...styles.button,
            opacity:
              selectedOptionId === null || isSubmitted ? 0.6 : 1,
          }}
        >
          Submit Answer
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f1f5f9",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "420px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
  },
  progress: {
    fontSize: "14px",
    color: "#64748b",
    marginBottom: "10px",
  },
  question: {
    marginBottom: "20px",
  },
  option: {
    padding: "12px",
    marginBottom: "10px",
    cursor: "pointer",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
  },
  button: {
    marginTop: "15px",
    width: "100%",
    padding: "12px",
    background: "#0284c7",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
};

export default App;