import quizJson from '../../data/quiz.json';

export type QuizPerguntaId = 'ocasiao' | 'intensidade' | 'familia';

export type QuizOpcao = {
  valor: string;
  rotulo: string;
};

export type QuizPergunta = {
  id: QuizPerguntaId;
  titulo: string;
  opcoes: QuizOpcao[];
};

export type QuizPesos = {
  familia: number;
  ocasiao: number;
  intensidade: number;
};

export const quiz = quizJson as {
  perguntas: QuizPergunta[];
  pesos: QuizPesos;
};

export const perguntas: QuizPergunta[] = quiz.perguntas;
export const pesos: QuizPesos = quiz.pesos;
