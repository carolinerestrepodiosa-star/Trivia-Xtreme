import { useState } from "react";

export default function XtremeTrivia() {
  const questions = [
    {
      question: "¿Cómo describirías tu estilo para la escuela/universidad?",
      options: ["Clásico", "Rebelde", "Creativo", "Práctico"],
    },
    {
      question: "¿Cuánto tiempo dedicas a tu peinado cada mañana?",
      options: ["1 minuto", "5 minutos", "10+ minutos"],
    },
    {
      question: "Si tu cabello hablara, ¿qué diría?",
      options: [
        "Siempre en control",
        "Soy libre y diferente",
        "Ordenado y listo",
        "Extremo como yo",
      ],
    },
  ];

  const results = {
    Clásico: {
      title: "Estilo Clásico",
      desc: "Eres organizado y seguro. Tu look perfecto es pulido y confiable.",
      product: "Xtreme Wet Look",
    },
    Rebelde: {
      title: "Urban Rebel",
      desc: "Auténtico y atrevido, te expresas sin miedo. Necesitas un look con fijación máxima.",
      product: "Xtreme Fix Max",
    },
    Creativo: {
      title: "Estilo Creativo",
      desc: "Innovador y versátil, te gusta experimentar con tu cabello.",
      product: "Xtreme Mix & Match",
    },
    Práctico: {
      title: "Look Práctico",
      desc: "Prefieres soluciones rápidas que duren todo el día.",
      product: "Xtreme Hold & Go",
    },
  };

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleAnswer = (option) => {
    setAnswers([...answers, option]);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep("result");
    }
  };

  const getResult = () => {
    // Simple: choose the first answer as determinant
    const firstAnswer = answers[0];
    return results[firstAnswer] || results["Clásico"];
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 to-pink-500 text-white p-6">
      <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-8 max-w-lg w-full">
        {step !== "result" ? (
          <div>
            <h2 className="text-xl font-bold mb-4">
              {questions[step].question}
            </h2>
            <div className="grid gap-3">
              {questions[step].options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className="bg-purple-500 text-white rounded-xl p-3 hover:bg-purple-700 transition"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">{getResult().title}</h2>
            <p className="mb-4">{getResult().desc}</p>
            <p className="font-semibold mb-4">
              Producto recomendado: {getResult().product}
            </p>
            <button
              onClick={() => {
                setStep(0);
                setAnswers([]);
              }}
              className="bg-pink-500 text-white rounded-xl px-4 py-2 hover:bg-pink-700 transition"
            >
              Volver a intentar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
