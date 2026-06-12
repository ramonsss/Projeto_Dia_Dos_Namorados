import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, CheckCircle2, XCircle, Download, Heart } from "lucide-react";
import { content } from "../data/content";
import { salvarResposta, baixarRespostasTxt, getRespostas } from "../data/respostas";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

// Utility for shorter classnames
function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [textAnswer, setTextAnswer] = useState("");
  const [textSent, setTextSent] = useState(false);

  const q = content.quiz[currentQ];
  const isFinished = currentQ >= content.quiz.length;

  // Conta apenas perguntas de múltipla escolha para o score
  const multipleChoiceCount = content.quiz.filter((q) => q.type !== "text").length;
  const textQuestionCount = content.quiz.filter((q) => q.type === "text").length;

  const handleSelect = (idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === q.answer) {
      setScore((s) => s + 1);
    }

    setTimeout(() => {
      setCurrentQ((c) => c + 1);
      setSelected(null);
      setShowResult(false);
    }, 2000);
  };

  const handleTextSubmit = () => {
    if (!textAnswer.trim()) return;

    // Salva a resposta no módulo de respostas
    salvarResposta(q.id, q.question, textAnswer);

    // Mostra mensagem carinhosa antes de avançar
    setTextSent(true);

    setTimeout(() => {
      setCurrentQ((c) => c + 1);
      setTextAnswer("");
      setTextSent(false);
    }, 2500);
  };

  const reset = () => {
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
    setTextAnswer("");
    setTextSent(false);
  };

  const hasTextAnswers = getRespostas().length > 0;

  return (
    <section id="section-quiz" className="py-24 px-4 bg-rose-50 border-t border-rose-100">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <HelpCircle className="w-12 h-12 mx-auto text-rose-400 mb-4" />
          <h2 className="text-4xl font-serif text-slate-800 mb-4">
            Quiz do Casal
          </h2>
          <p className="text-slate-600">
            O quanto você lembra da nossa história?
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-rose-100 overflow-hidden relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={`q-${currentQ}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full"
              >
                <div className="text-sm font-mono text-rose-500 mb-4 uppercase tracking-widest font-semibold flex justify-between">
                  <span>
                    Pergunta {currentQ + 1} de {content.quiz.length}
                  </span>
                  {multipleChoiceCount > 0 && (
                    <span>Pontos: {score}</span>
                  )}
                </div>
                <h3 className="text-2xl md:text-3xl text-slate-800 font-serif mb-8 leading-snug">
                  {q.question}
                </h3>

                <div className="space-y-4">
                  {q.type === "text" ? (
                    <>
                      {!textSent ? (
                        <>
                          <textarea
                            value={textAnswer}
                            onChange={(e) => setTextAnswer(e.target.value)}
                            placeholder="Escreva sua resposta aqui ❤️"
                            className="w-full min-h-[180px] rounded-2xl border-2 border-rose-200 p-4 resize-none focus:outline-none focus:border-rose-400 text-slate-700"
                          />

                          <button
                            onClick={handleTextSubmit}
                            disabled={!textAnswer.trim()}
                            className={cn(
                              "px-6 py-3 rounded-full transition font-medium",
                              textAnswer.trim()
                                ? "bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-200"
                                : "bg-rose-200 text-rose-400 cursor-not-allowed"
                            )}
                          >
                            Enviar ❤️
                          </button>
                        </>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-center py-8"
                        >
                          <Heart className="w-16 h-16 mx-auto text-rose-400 mb-4 animate-pulse" />
                          <p className="text-xl text-rose-600 font-serif">
                            Resposta guardada com carinho! 💕
                          </p>
                          <p className="text-sm text-slate-400 mt-2">
                            Obrigado por compartilhar isso comigo...
                          </p>
                        </motion.div>
                      )}
                    </>
                  ) : (
                    q.options?.map((opt, i) => {
                      const isCorrect = i === q.answer;
                      const isSelected = selected === i;

                      let btnClass =
                        "w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between group";

                      if (!showResult) {
                        btnClass = cn(
                          btnClass,
                          "border-slate-100 hover:border-rose-300 hover:bg-rose-50",
                        );
                      } else if (isCorrect) {
                        btnClass = cn(
                          btnClass,
                          "border-green-500 bg-green-50 text-green-800",
                        );
                      } else if (isSelected) {
                        btnClass = cn(
                          btnClass,
                          "border-red-500 bg-red-50 text-red-800",
                        );
                      } else {
                        btnClass = cn(btnClass, "border-slate-100 opacity-50");
                      }

                      return (
                        <button
                          key={i}
                          onClick={() => handleSelect(i)}
                          disabled={showResult}
                          className={btnClass}
                        >
                          <span className="font-medium">{opt}</span>

                          {showResult && isCorrect && (
                            <CheckCircle2 className="text-green-500" />
                          )}

                          {showResult && isSelected && !isCorrect && (
                            <XCircle className="text-red-500" />
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 flex flex-col items-center"
              >
                <span className="text-6xl mb-6">
                  {score === multipleChoiceCount ? "🏆" : "💝"}
                </span>

                {multipleChoiceCount > 0 && (
                  <h3 className="text-3xl font-serif text-slate-800 mb-4">
                    Você acertou {score} de {multipleChoiceCount}!
                  </h3>
                )}

                <p className="text-slate-600 mb-8 max-w-md">
                  {score === multipleChoiceCount
                    ? "Perfeito! Você sabe tudo sobre nós."
                    : "Quase lá! Algumas memórias podem ter se misturado, mas o amor é o mesmo."}
                </p>

                {textQuestionCount > 0 && (
                  <p className="text-rose-400 text-sm mb-6 italic">
                    💌 Suas respostas escritas foram guardadas com carinho!
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={reset}
                    className="px-8 py-3 bg-rose-500 text-white rounded-full font-medium hover:bg-rose-600 transition-colors shadow-lg shadow-rose-200"
                  >
                    Tentar Novamente
                  </button>

                  {hasTextAnswers && (
                    <button
                      onClick={baixarRespostasTxt}
                      className="px-8 py-3 bg-white text-rose-500 border-2 border-rose-300 rounded-full font-medium hover:bg-rose-50 transition-colors flex items-center gap-2 justify-center"
                    >
                      <Download size={18} />
                      Baixar Respostas
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
