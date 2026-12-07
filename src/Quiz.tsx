import { useState } from "react";
import "./Quiz.css"

export default function QuizPage() {
  const quizData = [
    {
      question: "Waar was onze eerste zoen (met tong😈)",
      options: ["Robin thuis", "Emma thuis", "Amber schuur", "School"],
      answer: 2,
    },
    {
      question: "In welk jaar is deze foto gemaakt?",
      options: ["2019", "2020", "2021", "2022"],
      answer: 0,
    },
    {
      question: "Welke heeft de meeste vlogs?",
      options: ["Parijs", "Berlijn", "Zwitserland", "Nederland"],
      answer: 0,
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [foto, setFoto] = useState(false);


  const question = quizData[current];

  const handleAnswer = (index: number) => {
    if (index === question.answer) {
      setScore(score + 1);
    }
    if (current === 0) {
      setFoto(true);
    } else { 
        setFoto(false);
    }

    const next = current + 1;
    if (next < quizData.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setFinished(false);
    setFoto(false);
  };

  return (
    <div className="quiz-page">
      <h1 className="title">💘 Love Quiz</h1>
      {foto ? (<img id="quiz-image" src={`${import.meta.env.BASE_URL}emmarobin.jpg`} alt="Quiz" />) : (<div></div>)}
      {!finished ? (
        <div className="quiz-card">
          <h2>{question.question}</h2>

          <div className="options">
            {question.options.map((opt, i) => (
              <button
                key={i}
                className="option-btn"
                onClick={() => handleAnswer(i)}
              >
                {opt}
              </button>
            ))}
          </div>
          <p className="progress">
            Vraag {current + 1} van {quizData.length}
          </p>
        </div>
      ) : (
        <div className="result-card">
          <h2>Quiz klaar ❤️</h2>
          <p>
            Je score: {score} / {quizData.length}
          </p>

          <button className="restart-btn" onClick={restart}>
            Opnieuw spelen
          </button>
        </div>
      )}
    </div>
  );
}