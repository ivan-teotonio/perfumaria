import { createElement } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Quiz from '@/components/Quiz';

function renderQuiz() {
  return render(createElement(Quiz));
}

function responder(rotulo: string) {
  fireEvent.click(screen.getByRole('button', { name: rotulo }));
}

describe('Quiz de recomendação', () => {
  it('mostra uma pergunta por tela com "Pergunta X de 3"', () => {
    renderQuiz();

    expect(screen.getByText('Pergunta 1 de 3')).toBeInTheDocument();
    expect(screen.getByText('Para quando é o perfume?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Passeios e dia a dia' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Trabalho e estudo' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Noite e festas' })).toBeInTheDocument();
    expect(screen.queryByText('Que intensidade você prefere?')).not.toBeInTheDocument();
  });

  it('não mostra "Voltar" na primeira pergunta e avança ao tocar em uma opção', () => {
    renderQuiz();

    expect(screen.queryByRole('button', { name: 'Voltar' })).not.toBeInTheDocument();

    responder('Passeios e dia a dia');

    expect(screen.getByText('Pergunta 2 de 3')).toBeInTheDocument();
    expect(screen.getByText('Que intensidade você prefere?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Voltar' })).toBeInTheDocument();
  });

  it('permite voltar a partir da pergunta 2', () => {
    renderQuiz();

    responder('Passeios e dia a dia');
    responder('Leve');
    expect(screen.getByText('Pergunta 3 de 3')).toBeInTheDocument();

    responder('Voltar');
    expect(screen.getByText('Pergunta 2 de 3')).toBeInTheDocument();

    responder('Voltar');
    expect(screen.getByText('Pergunta 1 de 3')).toBeInTheDocument();
    expect(screen.getByText('Para quando é o perfume?')).toBeInTheDocument();
  });

  it('mostra o resultado com título, imagem, nome, descrição e ações', () => {
    renderQuiz();

    responder('Passeios e dia a dia');
    responder('Leve');
    responder('Frutas cítricas');

    expect(screen.getByText('Nossa indicação para você')).toBeInTheDocument();
    const imagem = screen.getByRole('img', { name: 'Brisa Cítrica' });
    expect(imagem).toHaveAttribute('src', '/images/perfumes/brisa-citrica.jpg');
    expect(screen.getByRole('heading', { name: 'Brisa Cítrica' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'Perfume leve e refrescante, com notas cítricas que acompanham o dia a dia.',
      ),
    ).toBeInTheDocument();

    const verPerfume = screen.getByRole('link', { name: 'Ver este perfume' });
    expect(verPerfume).toHaveAttribute('href', '/perfumes/brisa-citrica');

    expect(screen.getByRole('button', { name: 'Refazer o teste' })).toBeInTheDocument();
  });

  it('recomenda de acordo com as respostas escolhidas', () => {
    renderQuiz();

    responder('Noite e festas');
    responder('Marcante');
    responder('Especiarias e âmbar');

    expect(screen.getByRole('heading', { name: 'Noite Âmbar' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver este perfume' })).toHaveAttribute(
      'href',
      '/perfumes/noite-ambar',
    );
  });

  it('"Refazer o teste" volta para a primeira pergunta', () => {
    renderQuiz();

    responder('Trabalho e estudo');
    responder('Moderada');
    responder('Madeiras');
    expect(screen.getByText('Nossa indicação para você')).toBeInTheDocument();

    responder('Refazer o teste');

    expect(screen.getByText('Pergunta 1 de 3')).toBeInTheDocument();
    expect(screen.getByText('Para quando é o perfume?')).toBeInTheDocument();
    expect(screen.queryByText('Nossa indicação para você')).not.toBeInTheDocument();
  });

  it('não pede cadastro nem dados pessoais', () => {
    renderQuiz();

    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('form')).not.toBeInTheDocument();

    responder('Passeios e dia a dia');
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();

    responder('Leve');
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();

    responder('Frutas cítricas');
    const resultado = screen.getByText('Nossa indicação para você').closest('section');
    expect(resultado).not.toBeNull();
    expect(within(resultado as HTMLElement).queryByRole('textbox')).not.toBeInTheDocument();
  });
});
