// SDS-R4 · "Mensagem às 23h" · voz Will (119,6 s) · sem marca, sem música (o usuário coloca a trilha)
// @nobed
// @fps 60
// Linguagem: foto real CC0 + tipografia cinética + celular/notificações (nexo5). Estatísticas só na voz.
// Prompt Motion: PM-005, PM-028, PM-058.
const tl = gsap.timeline({ paused: true });
N.pBase(tl, document.getElementById("stage"), DUR);
N.shots(tl, [
  { t: 0, src: "p083.jpg", move: "in", tone: "night" },
  { t: 10.6, src: "p119.jpg", move: "out", cut: "zoom", tone: "night" },
  { t: 15.4, src: "p065.jpg", move: "left", cut: "whip", tone: "warm" },
  { t: 21.0, src: "p068.jpg", move: "in", tone: "warm" },
  { t: 24.5, src: "p066.jpg", move: "right", cut: "zoom", tone: "night" },
  { t: 31.0, src: "p091.jpg", move: "in", tone: "cold" },
  { t: 37.28, src: "p074.jpg", move: "up", cut: "whip", tone: "night" },
  { t: 46.2, src: "p089.jpg", move: "in", tone: "night" },
  { t: 54.0, src: "p141.jpg", move: "left", cut: "flash", tone: "warm" },
  { t: 57.6, src: "p108.jpg", move: "right", tone: "warm" },
  { t: 61.46, src: "p128.jpg", move: "up", cut: "whip", tone: "cold" },
  { t: 65.8, src: "p113.jpg", move: "in", tone: "cold" },
  { t: 69.2, src: "p120.jpg", move: "left", tone: "night" },
  { t: 74.3, src: "p086.jpg", move: "in", cut: "zoom", tone: "night" },
  { t: 85.36, src: "p136.jpg", move: "out", cut: "whip", tone: "night" },
  { t: 93.76, src: "p068.jpg", move: "right", cut: "flash", tone: "warm" },
  { t: 100.9, src: "p121.jpg", move: "in", cut: "whip", tone: "warm" },
  { t: 108.0, src: "p095.jpg", move: "left", tone: "warm" },
  { t: 115.14, src: "p083.jpg", move: "in", cut: "whip", tone: "night", pos: "40% 50%" },
], DUR);

// 1 · hook: 23h, quem responde?
N.notif(tl, { t0: 4.6, t1: 8.95, y: 420, from: "Cliente novo", when: "23:04", text: "Oi! Vocês fazem orçamento ainda hoje?" });
N.cap(tl, { t0: 0.3, t1: 3.3, y: 1150, size: "l", lines: ["Empresário,", "me responde:"], times: [1.08, 1.7, 1.92] });
N.cap(tl, { t0: 3.34, t1: 9.0, y: 1150, size: "l", lines: ["Cliente chama às *23h*.", "Quem !responde?!"], times: [3.66, 4.7, 6.42, 6.66, 8.12, 8.78] });

// 2 · ninguém
N.cap(tl, { t0: 10.64, t1: 15.3, y: 640, size: "m", lines: ["Na maioria das empresas,"], times: [10.64, 10.98, 11.28, 11.62] });
N.cap(tl, { t0: 13.6, t1: 15.3, y: 820, size: "xl", lines: ["!Ninguém.!"], times: [14.5] });
N.sfx("bass", 14.5, -4);

// 3 · fim de ano e mensagens fora do horário
N.cap(tl, { t0: 15.6, t1: 21.0, y: 1150, size: "l", lines: ["Fim de ano:", "compras por *impulso*"], times: [17.32, 17.52, 17.94, 19.58, 19.86, 20.3] });
N.cap(tl, { t0: 21.04, t1: 24.45, y: 1150, size: "m", lines: ["E as mensagens chegam", "*fora_do_expediente*"], times: [21.74, 21.92, 22.18, 22.58, 23.14] });
N.clock(tl, { t0: 24.5, t1: 30.6, y: 560, steps: [
  { t: 24.56, label: "19:00" }, { t: 25.64, label: "20:00" }, { t: 26.42, label: "21:00" }, { t: 27.2, label: "22:00" }, { t: 27.62, label: "23:00" }] });
N.cap(tl, { t0: 29.0, t1: 30.65, y: 1150, size: "l", lines: ["Sua operação", "já !fechou.!"], times: [29.18, 29.48, 29.84, 30.58] });

// 4 · vai para a concorrência
N.cap(tl, { t0: 31.08, t1: 33.95, y: 1100, size: "l", lines: ["E quando ele", "não recebe *resposta*?"], times: [31.08, 31.36, 31.64, 32.66, 32.94, 33.7] });
N.cap(tl, { t0: 34.3, t1: 37.1, y: 800, size: "xl", lines: ["Ele chama a", "!concorrência.!"], times: [34.3, 34.56, 35.06, 35.92] });
N.sfx("bass", 35.92, -5);

// 5 · noite e fim de semana; cada minuto conta (números só na voz)
N.chip(tl, { t0: 42.0, t1: 45.95, y: 400, text: "Fora do horário comercial" });
N.cap(tl, { t0: 37.6, t1: 46.0, y: 1150, size: "m", lines: ["A maioria procura empresas", "*à_noite* e no fim de semana"], times: [39.5, 40.14, 40.58, 41.84, 44.34, 44.54, 44.62, 44.94, 45.18, 45.66] });
N.phone(tl, { t0: 46.24, t1: 53.95, y: 240, scale: 0.82, clock: "23:40", name: "Sua empresa", initial: "S", status: "visto por último ontem",
  msgs: [
    { t: 46.6, side: "out", text: "Oi! Ainda dá pra fechar hoje?", time: "23:40" },
    { t: 48.9, side: "out", text: "Alô?", time: "23:45" },
  ] });
N.pstamp(tl, { t: 52.48, t1: 53.95, y: 700, text: "Venda perdida" });
N.cap(tl, { t0: 46.3, t1: 53.95, y: 1340, size: "m", lines: ["Cada minuto de demora", "*derruba* sua chance"], times: [46.94, 47.4, 48.4, 48.74, 51.54, 51.7, 51.86] });

// 6 · segunda de manhã
N.chip(tl, { t0: 54.3, t1: 57.5, y: 400, ok: true, text: "Segunda-feira de manhã" });
N.cap(tl, { t0: 54.1, t1: 57.55, y: 1150, size: "m", lines: ["Seu vendedor abre", "o *WhatsApp*…"], times: [54.66, 55.1, 55.34, 55.34, 55.68] });
N.cap(tl, { t0: 57.6, t1: 61.4, y: 1150, size: "l", lines: ["O cliente já fechou", "com quem !respondeu!", "!antes.!"], times: [57.6, 57.86, 58.16, 58.54, 58.9, 59.28, 59.98, 60.7] });

// 7 · lá fora
N.chip(tl, { t0: 61.7, t1: 68.95, y: 400, ok: true, text: "Estados Unidos" });
N.cap(tl, { t0: 62.7, t1: 65.75, y: 1100, size: "l", lines: ["Lá fora, ninguém deixa", "*dinheiro_na_mesa*"], times: [63.04, 63.32, 63.66, 64.26, 64.76] });
N.cap(tl, { t0: 65.82, t1: 69.1, y: 1100, size: "l", lines: ["Agentes autônomos", "de *IA*"], times: [66.28, 66.88, 67.36, 67.62] });

// 8 · a solução, no seu WhatsApp
N.cap(tl, { t0: 69.2, t1: 74.25, y: 1150, size: "l", lines: ["Adaptada ao Brasil,", "direto no seu *WhatsApp*"], times: [69.56, 70.88, 71.32, 72.44, 72.82, 73.06, 73.68] });
N.phone(tl, { t0: 74.32, t1: 85.1, y: 240, scale: 0.82, clock: "23:41", name: "Sua empresa", initial: "S", status: "online",
  msgs: [
    { t: 74.5, side: "out", text: "Oi! Vocês fazem evento corporativo?", time: "23:41", read: true },
    { t: 75.8, side: "in", text: "Fazemos sim! 😊 Para quantas pessoas e qual data?", time: "23:41" },
    { t: 77.4, side: "out", text: "Umas trinta pessoas, sexta que vem", time: "23:42", read: true },
    { t: 80.9, side: "in", text: "Perfeito! Já deixei uma reunião com o comercial amanhã cedo. Confirma? ✅", time: "23:42" },
    { t: 83.0, side: "out", text: "Confirmo!", time: "23:42", read: true },
  ],
  typing: [{ t0: 74.95, t1: 75.75 }, { t0: 78.0, t1: 80.85 }] });
N.cap(tl, { t0: 74.4, t1: 77.9, y: 1340, size: "m", lines: ["Atende na hora", "e *qualifica*"], times: [74.64, 74.98, 75.22, 75.82, 76.26] });
N.cap(tl, { t0: 77.9, t1: 85.1, y: 1340, size: "m", lines: ["Tira dúvidas e marca", "*reunião_na_agenda*"], times: [77.88, 78.18, 79.94, 80.44, 80.9] });

// 9 · aviso
N.cap(tl, { t0: 85.36, t1: 87.85, y: 780, size: "l", lines: ["Escuta o que", "eu estou dizendo:"], times: [85.36, 85.6, 85.76, 85.76, 85.9, 86.34] });
N.cap(tl, { t0: 87.9, t1: 93.7, y: 1050, size: "l", lines: ["Em *2027*, quem não tiver", "essa estrutura vai", "!perder! clientes"], times: [86.9, 87.9, 88.54, 88.76, 89.1, 89.4, 89.66, 90.22, 90.56, 90.96] });
N.sfx("bass", 90.56, -6);

// 10 · vagas
N.seats(tl, { t0: 95.6, t1: 100.4, y: 540, count: 5 });
N.cap(tl, { t0: 93.8, t1: 100.4, y: 880, size: "l", lines: ["Neste fim de ano,", "*vagas_limitadas*"], times: [94.5, 94.78, 95.02, 95.36, 96.78] });

// 11 · o que você recebe
N.cap(tl, { t0: 100.9, t1: 104.0, y: 1250, size: "m", lines: ["Você vai ter um", "*atendente_comercial*"], times: [100.9, 101.14, 101.22, 101.38, 101.72] });
N.glass(tl, { t0: 101.0, t1: 114.95, y: 470, head: "No seu WhatsApp", rows: [
  { t: 104.1, kind: "ok", label: "Atende todo dia, toda hora" },
  { t: 107.52, kind: "ok", label: "Custa menos que um salário mínimo" },
  { t: 110.6, kind: "ok", label: "Sem encargos trabalhistas" },
  { t: 113.06, kind: "ok", label: "Sem dor de cabeça com gestão" },
] });

// 12 · CTA
N.cap(tl, { t0: 115.14, t1: 117.5, y: 620, size: "l", lines: ["Não quer continuar", "!perdendo! vendas?"], times: [115.36, 115.72, 116.16, 116.5, 117.04] });
N.cap(tl, { t0: 117.55, t1: DUR, y: 640, size: "l", keep: true, lines: ["Toque no botão", "*abaixo*"], times: [117.6, 117.76, 117.98, 118.42] });
N.ctaDown(tl, { t0: 117.5, t1: DUR, y: 1130, buttonAt: 117.6, pressAt: 118.6, arrowAt: 118.9, button: "Quero meu atendente com IA" });

N.thinCues && N.thinCues();
N.done(tl, "main");
