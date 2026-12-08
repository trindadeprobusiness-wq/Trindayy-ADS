// SDS-R1 · "Robô travado vs IA" · voz Will (67,1 s) · sem marca, sem música (o usuário coloca a trilha)
// @nobed
// @fps 60
// Linguagem: foto real CC0 com Ken Burns + tipografia cinética + celular (nexo5). Números só na voz.
// Prompt Motion: PM-005 (texto sobe da linha de máscara, ícones em mola), PM-028 (tipografia-pôster), PM-058 (foto real + UI de conversa).
const tl = gsap.timeline({ paused: true });
const root = document.getElementById("stage");
N.pBase(tl, root, DUR);
N.shots(tl, [
  { t: 0, src: "p053.jpg", move: "in", tone: "night" },
  { t: 10.28, src: "p049.jpg", move: "left", cut: "flash", tone: "cold" },
  { t: 12.1, src: "p051.jpg", move: "right", cut: "whip", tone: "cold" },
  { t: 17.4, src: "p039.jpg", move: "in", tone: "cold" },
  { t: 22.66, src: "p057.jpg", move: "out", cut: "whip", tone: "night" },
  { t: 33.2, src: "p054.jpg", move: "in", cut: "zoom", tone: "night" },
  { t: 39.66, src: "p053.jpg", move: "left", tone: "night", pos: "60% 50%" },
  { t: 46.22, src: "p038.jpg", move: "right", cut: "whip", tone: "cold" },
  { t: 53.32, src: "p027.jpg", move: "in", cut: "zoom", tone: "night" },
  { t: 55.82, src: "p039.jpg", move: "left", cut: "whip", tone: "warm" },
  { t: 62.58, src: "p049.jpg", move: "in", cut: "flash", tone: "cold" },
  { t: 63.96, src: "p055.jpg", move: "out", cut: "whip", tone: "warm" },
], DUR);

// 1 · hook: o chatbot de menu
N.phone(tl, { t0: 0, t1: 10.1, y: 240, scale: 0.82, clock: "14:32", name: "Loja", initial: "L", status: "bot automático",
  msgs: [
    { t: 0.45, side: "out", text: "Oi! Quero um orçamento 🙂", time: "14:32", read: true },
    { t: 5.3, side: "bot", text: "Digite 1 para Vendas<br>Digite 2 para Suporte", time: "14:32" },
    { t: 7.3, side: "out", text: "Mas eu só queria o preço…", time: "14:33" },
  ] });
N.pstamp(tl, { t: 8.6, t1: 10.1, y: 560, text: "Robô travado" });
N.cap(tl, { t0: 1.8, t1: 8.5, y: 1340, size: "m", lines: ["Acha que automação", "é *chatbot* de menu?"], times: [1.86, 2.04, 2.22, 3.46, 3.9, 4.3, 4.64] });
N.cap(tl, { t0: 8.55, t1: 10.2, y: 1340, size: "l", lines: ["Você está", "!perdendo! !dinheiro.!"], times: [8.58, 8.8, 9.18, 9.8] });
N.sfx("bass", 8.6, -4);

// 2 · virada
N.cap(tl, { t0: 10.28, t1: 12.05, y: 780, size: "xl", lines: ["O mercado", "*evoluiu.*"], times: [10.28, 10.62, 11.06] });
N.sfx("impact", 10.28, -8);

// 3 · lá fora já trocaram
N.chip(tl, { t0: 12.4, t1: 17.3, y: 400, ok: true, text: "Tendência nos Estados Unidos" });
N.cap(tl, { t0: 12.3, t1: 17.35, y: 1120, size: "m", lines: ["As empresas lá fora", "antecipam o que vem", "para o *Brasil*"], times: [12.4, 12.72, 13.04, 13.34, 15.36, 15.74, 15.9, 16.08, 16.38, 16.48, 17.0] });
const g1 = N.glass(tl, { t0: 17.45, t1: 22.55, y: 520, head: "Estão trocando", rows: [
  { t: 18.3, kind: "no", label: "Robô de menu" },
  { t: 19.7, kind: "ok", label: "IA que conversa" },
] });
N.cap(tl, { t0: 20.3, t1: 22.6, y: 1180, size: "l", lines: ["*IA_generativa*", "no WhatsApp"], times: [20.38, 20.38, 21.5, 22.02] });

// 4 · a IA atendendo de madrugada
N.phone(tl, { t0: 22.66, t1: 33.1, y: 240, scale: 0.82, clock: "02:17", name: "Sua empresa", initial: "S", status: "online",
  msgs: [
    { t: 22.95, side: "out", text: "Vocês entregam hoje?", time: "02:17", read: true },
    { t: 24.1, side: "in", text: "Entregamos sim! 😊 Qual o seu bairro?", time: "02:17" },
    { t: 26.3, side: "out", text: "Centro", time: "02:17", read: true },
    { t: 27.6, side: "in", text: "Perfeito! Chega hoje à tarde. Posso confirmar o pedido?", time: "02:17" },
  ],
  typing: [{ t0: 23.35, t1: 24.05 }, { t0: 26.7, t1: 27.55 }] });
N.cap(tl, { t0: 22.7, t1: 25.6, y: 1340, size: "m", lines: ["Conversa de forma", "*natural*"], times: [22.98, 23.22, 23.5, 24.0] });
N.cap(tl, { t0: 25.7, t1: 33.1, y: 1340, size: "m", lines: ["Sem encargos. Todo dia,", "até *fora_do_expediente*."], times: [25.76, 26.08, 28.34, 29.0, 31.36, 31.6, 31.9, 32.08, 32.36] });

// 5 · clientes chamam fora do horário
N.notif(tl, { t0: 34.6, t1: 45.1, y: 420, from: "Cliente", when: "22:41", text: "Oi, ainda estão atendendo?" });
N.notif(tl, { t0: 36.1, t1: 45.1, y: 590, from: "Cliente", when: "23:12", text: "Queria fazer um pedido" });
N.notif(tl, { t0: 37.5, t1: 45.1, y: 760, from: "Cliente", when: "23:40", text: "Alguém aí?" });
N.cap(tl, { t0: 35.9, t1: 39.6, y: 1150, size: "l", lines: ["Clientes chamam", "*fora_do_horário*"], times: [36.08, 36.52, 38.18, 38.3, 38.5] });
N.pstamp(tl, { t: 42.9, t1: 45.1, y: 960, text: "Sem resposta" });
N.cap(tl, { t0: 39.66, t1: 45.15, y: 1180, size: "m", lines: ["Sem IA atendendo,", "o dinheiro escapa", "!pelo! !ralo.!"], times: [40.0, 41.34, 41.62, 43.32, 43.88, 44.36, 44.76, 45.0] });

// 6 · equipe presa no repetitivo
N.cap(tl, { t0: 46.2, t1: 48.45, y: 1150, size: "l", lines: ["E tem mais", "um *dado_importante*."], times: [46.22, 46.4, 46.76, 46.88, 47.16, 47.76] });
N.glass(tl, { t0: 48.5, t1: 53.25, y: 520, head: "O tempo da sua equipe vai em", rows: [
  { t: 49.4, kind: "cost", label: "Responder a mesma pergunta" },
  { t: 50.3, kind: "cost", label: "Copiar e colar preço" },
  { t: 51.34, kind: "cost", label: "Tarefas repetitivas" },
] });
N.cap(tl, { t0: 53.32, t1: 55.75, y: 800, size: "xl", lines: ["No fim do mês,", "a conta", "!não! !fecha.!"], times: [53.52, 53.74, 54.08, 54.56, 54.56, 54.86, 55.2] });
N.sfx("bass", 54.86, -5);

// 7 · vagas desta semana
N.seats(tl, { t0: 56.6, t1: 62.5, y: 520, count: 5 });
N.cap(tl, { t0: 55.85, t1: 62.5, y: 900, size: "l", lines: ["Vagas limitadas", "para *esta_semana*"], times: [56.88, 57.18, 61.24, 61.6, 62.06] });
N.cap(tl, { t0: 62.58, t1: 63.95, y: 780, size: "xl", lines: ["Não fique", "para !trás.!"], times: [62.58, 62.8, 63.04, 63.52] });

// 8 · CTA
N.cap(tl, { t0: 63.96, t1: DUR, y: 640, size: "l", keep: true, lines: ["Toque no botão", "*abaixo*"], times: [63.96, 64.08, 64.26, 64.72] });
N.cap(tl, { t0: 65.0, t1: DUR, y: 900, size: "s", keep: true, lines: ["e faça parte dessa nova era"], times: { at: 65.06, stagger: 0.25 } });
N.ctaDown(tl, { t0: 64.2, t1: DUR, y: 1130, buttonAt: 64.3, pressAt: 65.3, arrowAt: 65.6, button: "Quero IA no meu WhatsApp" });

N.thinCues && N.thinCues();
N.done(tl, "main");
