import type { Metadata } from 'next';
import Quiz from '@/components/Quiz';

export const metadata: Metadata = {
  title: 'Teste de indicação — Perfumaria',
  description: 'Responda três perguntas e descubra qual perfume combina com você.',
};

export default function TesteDeIndicacaoPage() {
  return (
    <section className="quiz-page">
      <h1 className="quiz-page__titulo">Teste de indicação</h1>
      <p className="quiz-page__intro">
        Responda três perguntas rápidas e descubra qual perfume combina com você. Sem cadastro e
        sem pedir seus dados pessoais.
      </p>
      <Quiz />
    </section>
  );
}
