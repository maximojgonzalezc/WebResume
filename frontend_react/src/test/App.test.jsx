import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('Portfolio App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('renders in Portuguese (PT) by default with required identity, links, and pilot wording', () => {
    render(<App initialLang="pt" minSubmitDelayMs={0} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Máximo González' })).toBeInTheDocument();
    expect(screen.getByText(/Cabo Frio, RJ — atendimento para todo o Brasil/i)).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('pt-BR');

    // Primary WhatsApp CTA with prefilled PT message
    const whatsappLinks = screen.getAllByRole('link', { name: /whatsapp/i });
    expect(whatsappLinks.length).toBeGreaterThan(0);
    expect(whatsappLinks[0]).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/5554996382413?text='),
    );

    // McSeeMo Gestão Demo & Product links
    expect(screen.getAllByRole('link', { name: /demo/i })[0]).toHaveAttribute(
      'href',
      'https://mcseemo-gestao.onrender.com/demo',
    );
    expect(screen.getByRole('link', { name: /Ver página do Gestão/i })).toHaveAttribute(
      'href',
      'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/gestao',
    );

    // McSeeMo Corporate, GitHub, and Email
    expect(screen.getByRole('link', { name: /Visitar site da McSeeMo/i })).toHaveAttribute(
      'href',
      'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/',
    );
    expect(screen.getByRole('link', { name: /github\.com\/maximojgonzalezc/i })).toHaveAttribute(
      'href',
      'https://github.com/maximojgonzalezc',
    );
    const emailHref = screen.getByRole('link', { name: 'maximo.j.gonzalez.c@gmail.com' }).getAttribute('href');
    expect(emailHref).toContain('mailto:maximo.j.gonzalez.c@gmail.com?');
    expect(emailHref).toContain('subject=');
    expect(emailHref).toContain('body=');
    expect(decodeURIComponent(emailHref)).toContain('maximogonzalez.netlify.app');

    // All WhatsApp links reference portfolio origin
    whatsappLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      expect(href).toContain('https://wa.me/5554996382413?text=');
      expect(decodeURIComponent(href)).toContain('maximogonzalez.netlify.app');
    });

    // Pilot wording in preparation (not live operating)
    expect(
      screen.getAllByText(/Piloto real em preparação em um comércio gastronômico de Búzios, com início previsto para dezembro de 2026/i).length,
    ).toBeGreaterThan(0);

    // Proof strip region label in PT
    expect(screen.getByRole('region', { name: 'Resumo' })).toBeInTheDocument();

    // CV PDF download links in Hero and Contact (PT default)
    const cvLinks = screen.getAllByRole('link', { name: /Baixar CV/i });
    expect(cvLinks).toHaveLength(2);
    cvLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', '/cv/CV-Maximo-Gonzalez-PT.pdf');
      expect(link).toHaveAttribute('download');
    });
  });

  it('omits forbidden content (2022, Argentine phone, LinkedIn, old socials, pilot names, confidential client)', () => {
    const { container } = render(<App initialLang="pt" minSubmitDelayMs={0} />);
    const text = container.textContent || '';
    const html = container.innerHTML;

    const forbiddenPhoneRe = new RegExp(atob('XCs1NHw2ODU5LTkwNTZ8Njg1OTkwNTY='));
    const forbiddenSocialRe = new RegExp(atob('bGlua2VkaW4='), 'i');
    const forbiddenOldSocialsRe = new RegExp(atob('ZmFjZWJvb2t8bWFheGlpfG1jc2VlbW9cLl8='), 'i');
    const forbiddenPilotRe = new RegExp(atob('bWF5YWNhaXxqdWFuaQ=='), 'i');
    const forbiddenClientRe = new RegExp(atob('Y3NjXHMqZ2xvYmFsfGNzY1xzKmNvbm5lY3Q='), 'i');

    expect(text).not.toMatch(/2022/);
    expect(html).not.toMatch(forbiddenPhoneRe);
    expect(html).not.toMatch(forbiddenSocialRe);
    expect(html).not.toMatch(forbiddenOldSocialsRe);
    expect(text).not.toMatch(forbiddenPilotRe);
    expect(text).not.toMatch(forbiddenClientRe);
  });

  it('switches cleanly between PT, ES, and EN and updates html lang, title, WhatsApp text, and CV href', async () => {
    const user = userEvent.setup();
    render(<App initialLang="pt" minSubmitDelayMs={0} />);

    // Switch to ES
    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(document.documentElement.lang).toBe('es');
    expect(document.title).toContain('Fundador de McSeeMo');
    expect(screen.getByRole('region', { name: 'Resumen' })).toBeInTheDocument();
    expect(
      screen.getByText(/Creo sistemas a medida y agentes de IA para que los comercios vendan y operen mejor/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Hablar por WhatsApp/i })).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('Hola Máximo')),
    );
    const esCvLinks = screen.getAllByRole('link', { name: /Descargar CV/i });
    expect(esCvLinks).toHaveLength(2);
    esCvLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', '/cv/CV-Maximo-Gonzalez-ES.pdf');
      expect(link).toHaveAttribute('download');
    });

    // Switch to EN
    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toContain('Founder of McSeeMo');
    expect(screen.getByRole('region', { name: 'Summary' })).toBeInTheDocument();
    expect(
      screen.getByText(/I build custom software systems and AI agents/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Chat on WhatsApp/i })).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('Hi Máximo')),
    );
    const enCvLinks = screen.getAllByRole('link', { name: /Download CV/i });
    expect(enCvLinks).toHaveLength(2);
    enCvLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', '/cv/CV-Maximo-Gonzalez-EN.pdf');
      expect(link).toHaveAttribute('download');
    });
  });

  it('uses dark theme by default and toggles between dark and light mode', async () => {
    const user = userEvent.setup();
    render(<App initialLang="pt" minSubmitDelayMs={0} />);

    expect(document.documentElement.dataset.theme).toBe('dark');

    const toLightBtn = screen.getByRole('button', { name: /Ativar modo claro/i });
    await user.click(toLightBtn);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem('portfolio_theme')).toBe('light');

    const toDarkBtn = screen.getByRole('button', { name: /Ativar modo escuro/i });
    await user.click(toDarkBtn);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem('portfolio_theme')).toBe('dark');
  });

  it('traps focus, locks body scroll, marks background inert, and closes via Escape', async () => {
    const user = userEvent.setup();
    const { container } = render(<App initialLang="pt" minSubmitDelayMs={0} />);

    const detailButtons = screen.getAllByRole('button', { name: /Ver detalhes/i });
    expect(detailButtons.length).toBe(4);

    // Open first project (McSeeMo Corporate: has Close X button + Abrir link)
    await user.click(detailButtons[0]);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    // Scroll lock & background inert/aria-hidden active
    expect(document.body.style.overflow).toBe('hidden');
    expect(container).toHaveAttribute('aria-hidden', 'true');
    expect(container).toHaveAttribute('inert');

    const closeBtn = screen.getByRole('button', { name: /Fechar detalhes do projeto/i });
    const visitLink = screen.getByRole('link', { name: /Abrir link/i });
    expect(document.activeElement).toBe(closeBtn);

    // Shift+Tab from first focusable wraps to last
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(visitLink);

    // Tab from last focusable wraps back to first
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(document.activeElement).toBe(closeBtn);

    // Escape closes and restores body overflow + background attributes
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.body.style.overflow).toBe('');
    expect(container).not.toHaveAttribute('aria-hidden');
    expect(container).not.toHaveAttribute('inert');
  });

  it('validates contact form, blocks honeypot silently, submits valid form to Netlify, and handles fetch errors', async () => {
    const user = userEvent.setup();
    render(<App initialLang="pt" minSubmitDelayMs={0} />);

    // 1. Validation errors prevent fetch
    await user.click(screen.getByRole('button', { name: /Enviar mensagem/i }));
    expect(screen.getByText(/Informe seu nome/i)).toBeInTheDocument();
    expect(screen.getByText(/Informe um e-mail válido/i)).toBeInTheDocument();
    expect(screen.getByText(/Escreva uma mensagem com pelo menos 10 caracteres/i)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();

    // 2. Honeypot filled -> silent success without fetch
    const honeypot = document.getElementById('bot-field');
    fireEvent.change(honeypot, { target: { value: 'spam-bot' } });
    await user.click(screen.getByRole('button', { name: /Enviar mensagem/i }));
    expect(screen.getByText(/Mensagem enviada com sucesso/i)).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();

    // Reset form
    await user.click(screen.getByRole('button', { name: /Enviar outra mensagem/i }));

    // 3. Valid submission calls fetch with URL-encoded Netlify payload
    fetch.mockResolvedValueOnce({ ok: true, status: 200 });
    await user.type(screen.getByLabelText(/^Nome$/i), 'Carlos Silva');
    await user.type(screen.getByLabelText(/^E-mail$/i), 'carlos@exemplo.com.br');
    await user.type(
      screen.getByLabelText(/^Mensagem$/i),
      'Quero conhecer o McSeeMo Gestão para meu restaurante em Búzios.',
    );
    await user.click(screen.getByRole('button', { name: /Enviar mensagem/i }));

    await waitFor(() => {
      expect(screen.getByText(/Mensagem enviada com sucesso/i)).toBeInTheDocument();
    });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(
      '/__forms.html',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: expect.stringMatching(/form-name=contact.*bot-field=/),
      }),
    );

    // 4. Error handling on failed fetch
    await user.click(screen.getByRole('button', { name: /Enviar outra mensagem/i }));
    fetch.mockRejectedValueOnce(new Error('Network down'));
    await user.type(screen.getByLabelText(/^Nome$/i), 'Ana Costa');
    await user.type(screen.getByLabelText(/^E-mail$/i), 'ana@exemplo.com.br');
    await user.type(
      screen.getByLabelText(/^Mensagem$/i),
      'Gostaria de saber mais sobre sistemas sob medida.',
    );
    await user.click(screen.getByRole('button', { name: /Enviar mensagem/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Não foi possível enviar o formulário agora/i),
      ).toBeInTheDocument();
    });
  }, 15000);

  it('re-translates visible contact validation errors immediately when switching ES -> PT -> EN', async () => {
    const user = userEvent.setup();
    render(<App initialLang="es" minSubmitDelayMs={0} />);

    await user.click(screen.getByRole('button', { name: /Enviar mensaje/i }));
    expect(screen.getByText(/Ingresá tu nombre/i)).toBeInTheDocument();
    expect(screen.getByText(/Ingresá un email válido/i)).toBeInTheDocument();
    expect(screen.getByText(/Escribí un mensaje de al menos 10 caracteres/i)).toBeInTheDocument();

    // Switch to PT without reload -> errors immediately become PT
    await user.click(screen.getByRole('button', { name: 'PT' }));
    expect(screen.getByText(/Informe seu nome/i)).toBeInTheDocument();
    expect(screen.getByText(/Informe um e-mail válido/i)).toBeInTheDocument();
    expect(screen.getByText(/Escreva uma mensagem com pelo menos 10 caracteres/i)).toBeInTheDocument();
    expect(screen.queryByText(/Ingresá tu nombre/i)).toBeNull();

    // Switch to EN -> errors immediately become EN
    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/Please write a message of at least 10 characters/i)).toBeInTheDocument();
  });
});
