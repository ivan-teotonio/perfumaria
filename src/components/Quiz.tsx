'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { perguntas } from '@/lib/quizData';
import { recommend, type Answer } from '@/lib/recommend';

export default function Quiz() {
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState<Answer>({});
  const [finalizado, setFinalizado] = useState(false);

  const total = perguntas.length;
  const pergunta = perguntas[indice];

  function escolher(valor: string) {
    const novasRespostas: Answer = { ...respostas, [pergunta.id]: valor };
    setRespostas(novasRespostas);

    if (indice < total - 1) {
      setIndice(indice + 1);
    } else {
      setFinalizado(true);
    }
  }

  function voltar() {
    setIndice((atual) => Math.max(0, atual - 1));
  }

  function refazer() {
    setRespostas({});
    setIndice(0);
    setFinalizado(false);
  }

  if (finalizado) {
    const resultado = recommend([respostas]);

    return (
      <section className="quiz quiz--resultado" aria-label="Resultado do teste de indicação">
        <h2 className="quiz__titulo-resultado">Nossa indicação para você</h2>

        {resultado ? (
          <>
            {resultado.imagem ? (
              <Image
                src={resultado.imagem}
                alt={resultado.nome}
                width={480}
                height={600}
                unoptimized
                className="quiz__imagem"
              />
            ) : (
              <div
                role="img"
                aria-label={`Imagem provisória de ${resultado.nome}`}
                className="quiz__placeholder"
              >
                <span aria-hidden="true">Foto em breve</span>
              </div>
            )}

            <h3 className="quiz__nome">{resultado.nome}</h3>
            <p className="quiz__descricao">{resultado.descricao}</p>

            <div className="quiz__acoes">
              <Link href={`/perfumes/${resultado.id}`} className="quiz__botao">
                Ver este perfume
              </Link>
              <button
                type="button"
                className="quiz__botao quiz__botao--secundario"
                onClick={refazer}
              >
                Refazer o teste
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="quiz__descricao">
              Não encontramos uma indicação com essas respostas. Tente refazer o teste.
            </p>
            <div className="quiz__acoes">
              <button
                type="button"
                className="quiz__botao quiz__botao--secundario"
                onClick={refazer}
              >
                Refazer o teste
              </button>
            </div>
          </>
        )}
      </section>
    );
  }

  return (
    <section className="quiz" aria-labelledby="quiz-pergunta">
      <p className="quiz__progresso">
        Pergunta {indice + 1} de {total}
      </p>
      <h2 id="quiz-pergunta" className="quiz__pergunta">
        {pergunta.titulo}
      </h2>

      <div className="quiz__opcoes">
        {pergunta.opcoes.map((opcao) => (
          <button
            key={opcao.valor}
            type="button"
            className="quiz__opcao"
            aria-pressed={respostas[pergunta.id] === opcao.valor}
            onClick={() => escolher(opcao.valor)}
          >
            {opcao.rotulo}
          </button>
        ))}
      </div>

      {indice > 0 && (
        <button type="button" className="quiz__voltar" onClick={voltar}>
          Voltar
        </button>
      )}
    </section>
  );
}
