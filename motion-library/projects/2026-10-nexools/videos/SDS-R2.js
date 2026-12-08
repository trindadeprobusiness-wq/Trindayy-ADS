// SDS-R2 · "Vazamento no atendimento" · voz Will (82,6 s) · sem marca, sem música (o usuário coloca a trilha)
// @nobed
// @fps 60
// Linguagem: foto real CC0 + tipografia cinética + tubo "vazando" + celular (nexo5). Estatísticas só na voz.
// Plataformas de anúncio citadas só na voz (sem logos). Prompt Motion: PM-005, PM-028, PM-058.
const tl = gsap.timeline({ paused: true });
N.pBase(tl, document.getElementById("stage"), DUR);
N.shots(tl, [
  { t: 0, src: "p088.jpg", move: "in", tone: "night" },
  { t: 11.3, src: "p106.jpg", move: "out", cut: "zoom", tone: "night" },
  { t: 16.82, src: "p095.jpg", move: "left", cut: "whip", tone: "cold" },
  { t: 25.2, src: "p069.jpg", move: "in", tone: "cold" },
  { t: 35.06, src: "p120.jpg", move: "right", cut: "whip", tone: "night" },
  { t: 44.74, src: "p141.jpg", move: "left", tone: "warm" },
  { t: 50.16, src: "p024.jpg", move: "in", cut: "flash", tone: "warm" },
  { t: 54.36, src: "p086.jpg", move: "out", cut: "zoom", tone: "night" },
  { t: 61.4, src: "p139.jpg", move: "in", tone: "night" },
  { t: 66.0, src: "p121.jpg", move: "right", cut: "whip", tone: "warm" },
  { t: 73.26, src: "p136.jpg", move: "up", cut: "whip", tone: "night" },
  { t: 79.52, src: "p088.jpg", move: "in", cut: "whip", tone: "night", pos: "60% 50%" },
], DUR);

// 1 · hook: o tráfego lota o WhatsApp
N.notif(tl, { t0: 4.88, t1: 9.4, y: 420, from: "Novo contato", when: "agora", text: "Oi, vi o anúncio!" });
N.notif(tl, { t0: 5.3, t1: 9.4, y: 590, from: "Novo contato", when: "agora", text: "Quanto custa?" });
N.notif(tl, { t0: 5.7, t1: 9.4, y: 760, from: "Novo contato", when: "agora", text: "Tem pra hoje?" });
N.notif(tl, { t0: 6.16, t1: 9.4, y: 930, from: "Novo contato", when: "agora", text: "Me passa o valor, por favor" });
N.cap(tl, { t0: 0.3, t1: 6.9, y: 1180, size: "m", lines: ["Você investe em", "*tráfego_pago*"], times: [1.86, 2.06, 2.24] });
N.cap(tl, { t0: 6.94, t1: 10.6, y: 1180, size: "l", lines: ["Mas a conta", "!não! !fecha.!"], times: [6.94, 8.64, 8.64, 8.94, 9.24] });

// 2 · o problema é o vazamento
N.cap(tl, { t0: 11.3, t1: 14.15, y: 760, size: "l", lines: ["O problema", "!não! é o tráfego"], times: [11.3, 11.66, 12.92, 13.06, 13.28, 13.48] });
N.leak(tl, { t0: 14.2, t1: 16.75, y: 380, crackAt: 14.58, count: 7 });
N.cap(tl, { t0: 14.2, t1: 16.75, y: 1200, size: "l", lines: ["É um *vazamento*", "no atendimento"], times: [14.2, 14.32, 14.58, 15.26, 15.54] });

// 3 · velocidade de resposta (número só na voz)
N.chip(tl, { t0: 17.0, t1: 24.9, y: 400, ok: true, text: "Velocidade de resposta" });
N.cap(tl, { t0: 16.9, t1: 24.95, y: 1150, size: "l", lines: ["Responder *rápido*", "multiplica a conversão"], times: [18.14, 19.54, 20.94, 21.16, 21.9] });

// 4 · na prática
N.cap(tl, { t0: 25.24, t1: 26.95, y: 800, size: "xl", lines: ["Mas na", "*prática*?"], times: [25.24, 25.48, 26.38] });
N.phone(tl, { t0: 27.0, t1: 34.95, y: 240, scale: 0.82, clock: "14:52", name: "Sua empresa", initial: "S", status: "visto por último às 14:47",
  msgs: [
    { t: 27.5, side: "out", text: "Oi! Vi o anúncio, quero saber o valor", time: "09:12", read: true },
    { t: 30.0, side: "in", text: "Oi! Desculpa a demora 🙏", time: "14:47" },
    { t: 32.9, side: "out", text: "Já resolvi com outra empresa, obrigado.", time: "14:52", read: true },
  ] });
N.cap(tl, { t0: 27.2, t1: 30.75, y: 1340, size: "m", lines: ["O time demora", "*horas* pra responder"], times: [28.6, 29.02, 29.46, 29.68, 30.08] });
N.cap(tl, { t0: 30.8, t1: 34.95, y: 1340, size: "m", lines: ["E perde tempo com", "!curioso! sem perfil"], times: [30.82, 31.16, 31.48, 31.94, 32.96, 33.44, 33.74] });

// 5 · IA na pré-qualificação
N.glass(tl, { t0: 35.2, t1: 44.6, y: 470, head: "IA na pré-qualificação", rows: [
  { t: 36.94, kind: "ok", label: "Responde na hora" },
  { t: 39.1, kind: "ok", label: "Filtra quem tem perfil de compra" },
  { t: 40.68, kind: "ok", label: "Mais conversões" },
] });
N.cap(tl, { t0: 40.6, t1: 44.65, y: 1150, size: "l", lines: ["Resultado:", "*mais_conversões*"], times: [40.68, 41.42] });
N.cap(tl, { t0: 44.74, t1: 49.6, y: 1050, size: "l", lines: ["Equipe humana só", "*fecha_contratos*", "com quem está pronto"], times: [45.18, 45.6, 46.28, 46.68, 47.64, 47.98, 48.58, 48.84] });

// 6 · fechar o ralo
N.cap(tl, { t0: 50.16, t1: 54.3, y: 800, size: "xl", lines: ["Vou fechar", "esse *ralo*"], times: [51.44, 51.78, 52.16, 52.44] });
N.sfx("impact", 52.44, -8);

// 7 · o agente treinado, atendendo na hora
N.cap(tl, { t0: 54.36, t1: 58.7, y: 1100, size: "m", lines: ["Um *agente_inteligente*", "treinado com os seus", "produtos e serviços"], times: [54.88, 55.22, 56.36, 56.76, 56.9, 57.02, 57.42, 57.7, 58.08] });
N.phone(tl, { t0: 58.74, t1: 66.0, y: 240, scale: 0.82, clock: "21:58", name: "Sua empresa", initial: "S", status: "online",
  msgs: [
    { t: 59.0, side: "out", text: "Oi! Quanto custa o plano completo?", time: "21:58", read: true },
    { t: 60.1, side: "in", text: "Oi! 😊 Antes, me conta: é para a sua empresa?", time: "21:58" },
    { t: 61.7, side: "out", text: "Sim, para a minha empresa", time: "21:58", read: true },
    { t: 64.1, side: "in", text: "Perfeito! Já agendei uma conversa com o especialista amanhã. Pode ser? ✅", time: "21:59" },
  ],
  typing: [{ t0: 62.2, t1: 64.05 }] });
N.cap(tl, { t0: 58.8, t1: 61.9, y: 1340, size: "m", lines: ["Atende *na_hora*", "no WhatsApp"], times: [58.96, 59.7, 60.3, 60.72] });
N.cap(tl, { t0: 61.95, t1: 66.0, y: 1340, size: "m", lines: ["Filtra quem compra", "e *agenda* pra você"], times: [61.44, 62.6, 63.46, 63.8, 64.22, 64.88, 65.48] });

// 8 · condições (sem valores na tela)
N.glass(tl, { t0: 66.1, t1: 72.9, y: 520, head: "Tudo isso", rows: [
  { t: 67.66, kind: "ok", label: "Menos que um salário mínimo" },
  { t: 69.02, kind: "ok", label: "Sem mensalidade inflada" },
  { t: 71.34, kind: "ok", label: "Sem complicação trabalhista" },
] });

// 9 · vagas
N.seats(tl, { t0: 74.3, t1: 79.45, y: 540, count: 5 });
N.cap(tl, { t0: 73.3, t1: 79.45, y: 880, size: "l", lines: ["As vagas são", "*limitadas*"], times: [73.46, 73.68, 73.92, 74.28] });

// 10 · CTA
N.cap(tl, { t0: 79.52, t1: DUR, y: 640, size: "l", keep: true, lines: ["Toque no botão", "*abaixo*"], times: [79.52, 79.68, 79.9, 80.36] });
N.cap(tl, { t0: 80.6, t1: DUR, y: 900, size: "s", keep: true, lines: ["e me chame no WhatsApp agora"], times: { at: 80.64, stagger: 0.2 } });
N.ctaDown(tl, { t0: 79.5, t1: DUR, y: 1130, buttonAt: 79.6, pressAt: 80.6, arrowAt: 80.9, button: "Chamar no WhatsApp agora" });

N.thinCues && N.thinCues();
N.done(tl, "main");
