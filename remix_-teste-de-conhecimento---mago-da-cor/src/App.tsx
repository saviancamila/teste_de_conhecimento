import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight, RotateCcw, Sparkles } from 'lucide-react';

const questions = [
  {
    text: "Qual é a técnica recomendada para evitar as manchas horizontais e os borrões laranjas próximos à raiz durante a aplicação do descolorante?",
    options: [
      "Aplicar uma camada espessa de produto diretamente na raiz para garantir o clareamento.",
      "Fechar o papel alumínio com força para vedar o produto e acelerar a reação.",
      "Iniciar a aplicação no meio da mecha e subir para a raiz apenas com o 'sujo' do pincel em movimentos leves.",
      "Utilizar o pincel na horizontal com muita pressão para que o produto penetre melhor no couro cabeludo."
    ],
    answerIndex: 2
  },
  {
    text: "Durante a aplicação da descoloração, qual é o impacto de pressionar ou apertar o papel alumínio após fechá-lo?",
    options: [
      "Isso ajuda a acelerar o clareamento por concentrar o calor.",
      "Isso expulsa o produto de certas áreas, resultando em um clareamento desigual e manchas.",
      "Isso garante que o produto penetre melhor nas cutículas do fio.",
      "Isso evita que o papel deslize durante o tempo de pausa."
    ],
    answerIndex: 1
  },
  {
    text: "Qual é a prática recomendada para garantir que o fundo de clareamento atingido seja o correto, evitando ser enganado pela cor do produto?",
    options: [
      "Confiar na cor azul do descolorante, pois ela já neutraliza o fundo de clareamento durante o processo.",
      "Utilizar descolorante branco e limpar o produto da mecha com os dedos para visualizar a cor real do resíduo.",
      "Aplicar uma quantidade maior de tonalizante no lavatório para corrigir qualquer tom alaranjado que sobrar.",
      "Aumentar o tempo de pausa em 30 minutos após o cabelo parecer estar no tom desejado."
    ],
    answerIndex: 1
  },
  {
    text: "De acordo com a teoria da colorimetria apresentada, qual é o segredo para neutralizar um fundo de clareamento alaranjado (nível 7) e obter um tom marrom neutro?",
    options: [
      "Aplicar uma coloração preta para cobrir o fundo indesejado",
      "Utilizar o pigmento azul (cinza) para completar a tríade de cores primárias",
      "Aplicar mais dourado para iluminar a cor",
      "Usar apenas pigmento violeta para neutralizar o laranja"
    ],
    answerIndex: 1
  },
  {
    text: "De acordo com a estrela cromática apresentada, o que acontece quando misturamos as três cores primárias (Azul, Vermelho e Amarelo) em proporções iguais?",
    options: [
      "A cor se torna um preto intenso e opaco.",
      "Chegamos ao centro da estrela, resultando na cor marrom, que representa a neutralização total.",
      "A mistura cria uma cor neon que serve de base para tons fantasia.",
      "O resultado é um loiro claríssimo imediato sem necessidade de descoloração."
    ],
    answerIndex: 1
  },
  {
    text: "Qual é o principal motivo para utilizar tonalizantes com reveladores de baixa volumagem (até 6 volumes) na técnica de esfumado de raiz?",
    options: [
      "Aumentar o poder de clareamento da raiz natural.",
      "Garantir a fixação de cores permanentes e vibrantes.",
      "Evitar a revelação do fundo de clareamento alaranjado e garantir apenas o depósito de cor.",
      "Substituir a necessidade de descoloração prévia das mechas."
    ],
    answerIndex: 2
  },
  {
    text: "Em qual situação técnica o uso do papel alumínio convencional é considerado superior ao papel cartonado?",
    options: [
      "Para aumentar a produtividade e dispensar o uso da prancheta.",
      "Em cabelos muito curtos ou mechas finíssimas, para evitar que o peso do papel cause manchas na raiz.",
      "Quando se busca maior rigidez para facilitar a reaplicação do descolorante.",
      "Para garantir que o papel não rasgue durante o processo de montagem."
    ],
    answerIndex: 1
  },
  {
    text: "Durante o procedimento de repasse de mechas, qual é a ação correta ao identificar que a raiz já clareou, mas o meio do cabelo ainda apresenta uma 'tarja' escura?",
    options: [
      "Aplicar mais descolorante em toda a mecha, inclusive nas pontas, para acelerar o processo.",
      "Enxaguar o cabelo imediatamente com água para evitar danos à raiz.",
      "Limpar o excesso de produto da raiz e reaplicar descolorante novo apenas na área escura e resistente.",
      "Aguardar mais 30 minutos sem mexer na mecha para que o produto termine de agir sozinho."
    ],
    answerIndex: 2
  }
];

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  const handleSelectOption = (index: number) => {
    if (isAnswerRevealed) return;
    
    setSelectedAnswer(index);
    setIsAnswerRevealed(true);
    
    if (index === questions[currentQuestionIndex].answerIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerRevealed(false);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setIsAnswerRevealed(false);
  };

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-2xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-neutral-900 tracking-tight flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-500" />
            Teste de Conhecimento
          </h1>
          <p className="text-neutral-500 mt-2 text-sm uppercase tracking-widest font-medium">
            Desafio da Cor Perfeita
          </p>
        </header>

        <main className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden min-h-[400px]">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentQuestionIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-10 flex flex-col h-full"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                    Questão {currentQuestionIndex + 1} de {questions.length}
                  </span>
                  <div className="flex gap-1">
                    {questions.map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-1.5 w-6 rounded-full transition-colors duration-300 ${
                          idx <= currentQuestionIndex ? 'bg-amber-500' : 'bg-neutral-100'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-semibold text-neutral-800 leading-snug mb-8">
                  {questions[currentQuestionIndex].text}
                </h2>

                <div className="space-y-3 mb-8 flex-grow">
                  {questions[currentQuestionIndex].options.map((option, idx) => {
                    const isCorrect = idx === questions[currentQuestionIndex].answerIndex;
                    const isSelected = selectedAnswer === idx;
                    
                    let buttonClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 text-sm sm:text-base ";
                    
                    if (!isAnswerRevealed) {
                      buttonClass += "border-neutral-100 hover:border-amber-200 hover:bg-amber-50 text-neutral-700 bg-white";
                    } else if (isCorrect) {
                      buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-800 shadow-[0_0_0_2px_rgba(16,185,129,0.2)]";
                    } else if (isSelected && !isCorrect) {
                      buttonClass += "border-rose-300 bg-rose-50 text-rose-800";
                    } else {
                      buttonClass += "border-neutral-100 bg-neutral-50 text-neutral-400 opacity-60";
                    }

                    const labels = ["A", "B", "C", "D"];

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        disabled={isAnswerRevealed}
                        className={buttonClass}
                      >
                        <div className="flex items-start gap-4">
                          <span className={`flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold leading-none ${
                             isAnswerRevealed && isCorrect ? "bg-emerald-200 text-emerald-900" :
                             isAnswerRevealed && isSelected && !isCorrect ? "bg-rose-200 text-rose-900" :
                             "bg-neutral-100 text-neutral-500"
                          }`}>
                            {labels[idx]}
                          </span>
                          <span className="font-medium leading-relaxed">{option}</span>
                          {isAnswerRevealed && isCorrect && (
                             <CheckCircle2 className="w-5 h-5 ml-auto text-emerald-600 flex-shrink-0 mt-0.5" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-end mt-auto">
                  <button
                    onClick={handleNext}
                    disabled={!isAnswerRevealed}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      isAnswerRevealed 
                        ? "bg-neutral-900 text-white hover:bg-neutral-800 hover:shadow-md hover:-translate-y-0.5" 
                        : "bg-neutral-100 text-neutral-400 cursor-not-allowed"
                    }`}
                  >
                    {currentQuestionIndex === questions.length - 1 ? 'Finalizar' : 'Próxima'}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="p-8 sm:p-12 text-center h-full flex flex-col justify-center items-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-50 via-white to-white rounded-3xl -z-10" />
                
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, delay: 0.3 }}
                  className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-6 text-amber-600 shadow-xl shadow-amber-100"
                >
                  <Sparkles className="w-10 h-10" />
                </motion.div>

                <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 tracking-tight">
                  Parabéns!
                </h2>
                
                <p className="text-lg sm:text-xl text-neutral-600 mb-8 max-w-md mx-auto leading-relaxed">
                  Você completou o teste e você é hoje... <br/>
                  <span className="inline-block mt-4 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-rose-600">
                    um Aprendiz da Cor
                  </span>
                </p>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 mb-8 max-w-sm w-full">
                  <p className="text-neutral-800 font-medium leading-relaxed">
                    Esteja <strong className="text-amber-600 uppercase tracking-widest text-sm">Ao vivo</strong> na nossa aula de segunda para aprender como se tornar um <strong className="text-rose-600">Mago da Cor</strong> e parar de trabalhar com insegurança.
                  </p>
                </div>

                <div className="text-sm text-neutral-400 mb-8 font-medium">
                  Pontuação: {score} de {questions.length} ({percentage}%)
                </div>

                <button
                  onClick={handleRestart}
                  className="flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-3.5 bg-neutral-900 text-white rounded-xl font-semibold hover:bg-neutral-800 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                >
                  <RotateCcw className="w-5 h-5" />
                  Refazer o Teste
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
