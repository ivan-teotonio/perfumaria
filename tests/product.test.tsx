import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ProductPage, { generateMetadata, generateStaticParams } from '@/app/perfumes/[id]/page';
import type { Perfume } from '@/lib/perfumes';
import { buildWhatsAppContactUrl, buildWhatsAppOrderMessage, buildWhatsAppUrl } from '@/lib/whatsapp';

const perfumes = JSON.parse(
  readFileSync(resolve(__dirname, '..', 'data', 'perfumes.json'), 'utf-8'),
) as Perfume[];

async function renderProduct(id: string) {
  const element = await ProductPage({ params: Promise.resolve({ id }) });
  return render(element);
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('helper de WhatsApp', () => {
  it('monta a URL wa.me com a mensagem codificada e o código do país', () => {
    expect(buildWhatsAppUrl('Brisa Cítrica')).toBe(
      'https://wa.me/5581987970471?text=Brisa%20C%C3%ADtrica',
    );
    expect(buildWhatsAppUrl('Noite Âmbar')).toBe(
      'https://wa.me/5581987970471?text=Noite%20%C3%82mbar',
    );
    expect(buildWhatsAppContactUrl()).toBe('https://wa.me/5581987970471');
  });

  it('monta uma mensagem de pedido completa com os dados do perfume', () => {
    const mensagem = buildWhatsAppOrderMessage(perfumes[0]);

    expect(mensagem).toContain('Olá! Gostaria de fazer um pedido:');
    expect(mensagem).toContain(`Perfume: ${perfumes[0].nome}`);
    expect(mensagem).toContain('Família olfativa: Cítrico');
    expect(mensagem).toContain('Volume: 100 ml');
    expect(mensagem).toContain('Preço unitário: R$ 189,90');
    expect(mensagem).toContain('Quantidade: 1');
    expect(mensagem).toContain('Total: R$ 189,90');
    expect(mensagem).toContain('Pode confirmar disponibilidade, prazo de entrega e formas de pagamento?');
  });

  it('calcula o total de acordo com a quantidade informada', () => {
    const mensagem = buildWhatsAppOrderMessage(perfumes[0], 2);

    expect(mensagem).toContain('Quantidade: 2');
    expect(mensagem).toContain('Total: R$ 379,80');
  });

  it('aceita número com formatação e adiciona o código do país a números locais', () => {
    expect(buildWhatsAppUrl('Doce Encanto', '+55 (81) 98797-0471')).toBe(
      'https://wa.me/5581987970471?text=Doce%20Encanto',
    );
    expect(buildWhatsAppUrl('Doce Encanto', '(81) 98797-0471')).toBe(
      'https://wa.me/5581987970471?text=Doce%20Encanto',
    );
  });

  it('retorna null quando o número está faltando ou é inválido', () => {
    expect(buildWhatsAppUrl('Brisa Cítrica', null)).toBeNull();
    expect(buildWhatsAppUrl('Brisa Cítrica', '')).toBeNull();
    expect(buildWhatsAppUrl('Brisa Cítrica', '123')).toBeNull();
    expect(buildWhatsAppUrl('Brisa Cítrica', 'abc')).toBeNull();
  });

  it('usa a variável de ambiente quando definida e trata valor vazio', () => {
    vi.stubEnv('NEXT_PUBLIC_WHATSAPP_NUMERO', '5511999998888');
    expect(buildWhatsAppUrl('Maré Alta')).toBe(
      'https://wa.me/5511999998888?text=Mar%C3%A9%20Alta',
    );

    vi.stubEnv('NEXT_PUBLIC_WHATSAPP_NUMERO', '(81) 98797-0471');
    expect(buildWhatsAppUrl('Maré Alta')).toBe(
      'https://wa.me/5581987970471?text=Mar%C3%A9%20Alta',
    );

    vi.stubEnv('NEXT_PUBLIC_WHATSAPP_NUMERO', '');
    expect(buildWhatsAppUrl('Maré Alta')).toBeNull();
  });
});

describe('página do perfume', () => {
  it('gera parâmetros estáticos para todos os perfumes do catálogo', () => {
    expect(generateStaticParams()).toEqual(perfumes.map((perfume) => ({ id: perfume.id })));
  });

  it('mostra nome, descrição, notas olfativas e foto do perfume', async () => {
    const perfume = perfumes[2];
    await renderProduct(perfume.id);

    expect(screen.getByRole('heading', { level: 1, name: perfume.nome })).toBeInTheDocument();
    expect(screen.getByText(perfume.descricao)).toBeInTheDocument();
    const imagem = screen.getByRole('img', { name: perfume.nome });
    expect(imagem).toHaveAttribute('src', `/images/perfumes/${perfume.id}.jpg`);

    const notas = screen.getByRole('region', { name: 'Notas olfativas' });
    expect(within(notas).getByText(perfume.notas.saida)).toBeInTheDocument();
    expect(within(notas).getByText(perfume.notas.corpo)).toBeInTheDocument();
    expect(within(notas).getByText(perfume.notas.fundo)).toBeInTheDocument();

    expect(screen.getByText(perfume.volume)).toBeInTheDocument();
  });

  it('exibe o botão "Pedir no WhatsApp" com o link correto', async () => {
    const perfume = perfumes[0];
    await renderProduct(perfume.id);

    const botao = screen.getByRole('link', { name: 'Pedir no WhatsApp' });
    const href = botao.getAttribute('href') ?? '';
    expect(href).toBe(
      `https://wa.me/5581987970471?text=${encodeURIComponent(
        buildWhatsAppOrderMessage(perfume),
      )}`,
    );
    const mensagem = new URL(href).searchParams.get('text') ?? '';
    expect(mensagem).toContain(`Perfume: ${perfume.nome}`);
    expect(mensagem).toContain('Preço unitário: R$ 189,90');
    expect(mensagem).toContain('Quantidade: 1');
    expect(mensagem).toContain('Total: R$ 189,90');
    expect(botao).toHaveAttribute('target', '_blank');
    expect(botao).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('oferece link de volta para o catálogo', async () => {
    await renderProduct(perfumes[0].id);

    expect(screen.getByRole('link', { name: /voltar ao catálogo/i })).toHaveAttribute(
      'href',
      '/catalogo',
    );
  });

  it('inicia a quantidade em 1 e recalcula total e mensagem do WhatsApp ao ajustar', async () => {
    const { container } = await renderProduct(perfumes[0].id);

    const valorQuantidade = container.querySelector('.product__quantidade-valor');
    expect(valorQuantidade).toHaveTextContent('1');
    expect(screen.getByText('Total: R$ 189,90')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Aumentar quantidade' }));
    expect(valorQuantidade).toHaveTextContent('2');
    expect(screen.getByText('Total: R$ 379,80')).toBeInTheDocument();

    const botao = screen.getByRole('link', { name: 'Pedir no WhatsApp' });
    const href = botao.getAttribute('href') ?? '';
    const mensagem = new URL(href).searchParams.get('text') ?? '';
    expect(mensagem).toContain('Quantidade: 2');
    expect(mensagem).toContain('Total: R$ 379,80');

    fireEvent.click(screen.getByRole('button', { name: 'Diminuir quantidade' }));
    fireEvent.click(screen.getByRole('button', { name: 'Diminuir quantidade' }));
    expect(valorQuantidade).toHaveTextContent('1');
    expect(screen.getByText('Total: R$ 189,90')).toBeInTheDocument();

    const hrefFinal = screen
      .getByRole('link', { name: 'Pedir no WhatsApp' })
      .getAttribute('href') ?? '';
    const mensagemFinal = new URL(hrefFinal).searchParams.get('text') ?? '';
    expect(mensagemFinal).toContain('Quantidade: 1');
    expect(mensagemFinal).toContain('Total: R$ 189,90');
  });

  it('não diminui a quantidade abaixo de 1', async () => {
    await renderProduct(perfumes[0].id);

    fireEvent.click(screen.getByRole('button', { name: 'Diminuir quantidade' }));
    expect(screen.getByText('Total: R$ 189,90')).toBeInTheDocument();
  });

  it('mostra aviso quando o número do WhatsApp não está configurado', async () => {
    vi.stubEnv('NEXT_PUBLIC_WHATSAPP_NUMERO', '');
    await renderProduct(perfumes[0].id);

    expect(screen.queryByRole('link', { name: 'Pedir no WhatsApp' })).not.toBeInTheDocument();
    expect(screen.getByText(/Pedido pelo WhatsApp indisponível no momento/i)).toBeInTheDocument();
  });

  it('retorna 404 para perfume inexistente', async () => {
    await expect(
      ProductPage({ params: Promise.resolve({ id: 'nao-existe' }) }),
    ).rejects.toThrow();
  });

  it('define título de metadata com o nome do perfume', async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ id: perfumes[0].id }),
    });
    expect(metadata.title).toContain(perfumes[0].nome);
  });
});
