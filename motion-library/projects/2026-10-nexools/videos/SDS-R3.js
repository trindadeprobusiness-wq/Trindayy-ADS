// SDS-R3 · "Custo de funcionário" · voz Will (78,6 s) · sem marca, sem música (o usuário coloca a trilha)
// @nobed
// @fps 60
// Linguagem: foto real CC0 + tipografia cinética + cartões de vidro + celular (nexo5). Números só na voz.
// Prompt Motion: PM-005, PM-028, PM-058.
const tl = gsap.timeline({ paused: true });
N.pBase(tl, document.getElementById("stage"), DUR);
N.shots(tl, [
  { t: 0, src: "p141.jpg", move: "in", tone: "warm" },
  { t: 7.2, src: "p108.jpg", move: "left", cut: "whip", tone: "cold" },
  { t: 14.94, src: "p069.jpg", move: "in", tone: "cold" },
  { t: 22.48, src: "p083.jpg", move: "out", cut: "whip", tone: "night" },
  { t: 29.0, src: "p066.jpg", move: "right", tone: "night" },
  { t: 36.4, src: "p074.jpg", move: "up", cut: "whip", tone: "night" },
  { t: 42.8, src: "p121.jpg", move: "in", cut: "flash", tone: "warm" },
  { t: 44.76, src: "p120.jpg", move: "left", cut: "whip", tone: "night" },
  { t: 50.9, src: "p136.jpg", move: "up", tone: "night" },
  { t: 55.82, src: "p128.jpg", move: "up", cut: "whip", tone: "cold" },
  { t: 60.0, src: "p113.jpg", move: "in", tone: "cold" },
  { t: 64.32, src: "p065.jpg", move: "left", cut: "whip", tone: "warm" },
  { t: 68.4, src: "p068.jpg", move: "in", tone: "warm" },
  { t: 74.9, src: "p083.jpg", move: "in", cut: "whip", tone: "night", pos: "40% 50%" },
], DUR);

// 1 · hook: quanto custa um funcionário?
N.cap(tl, { t0: 0.3, t1: 2.95, y: 1150, size: "l", lines: ["Empresário,", "me diz uma coisa:"], times: [1.1, 1.76, 1.86, 2.04, 2.44] });
N.cap(tl, { t0: 3.0, t1: 6.95, y: 1100, size: "l", lines: ["Quanto custa mais", "um *funcionário* hoje?"], times: [3.08, 3.46, 4.32, 4.52, 5.0, 6.48] });

// 2 · a conta (itens sem valores)
N.glass(tl, { t0: 7.2, t1: 14.9, y: 440, head: "Um funcionário a mais", rows: [
  { t: 7.46, kind: "cost", label: "Salário base" },
  { t: 8.64, kind: "cost", label: "Encargos trabalhistas" },
  { t: 10.14, kind: "cost", label: "Benefícios" },
  { t: 11.04, kind: "cost", label: "Férias" },
  { t: 11.6, kind: "cost", label: "Risco de rescisão" },
] });
N.cap(tl, { t0: 12.8, t1: 14.95, y: 1250, size: "xl", lines: ["A conta", "!dobra.!"], times: [12.8, 13.08, 14.22] });
N.sfx("bass", 14.22, -4);

// 3 · limites de uma pessoa
N.cap(tl, { t0: 15.0, t1: 19.9, y: 1150, size: "l", lines: ["Mesmo pagando tudo,", "só no *horário_comercial*"], times: [15.2, 15.52, 16.0, 17.54, 17.8, 18.74] });
N.cap(tl, { t0: 19.95, t1: 22.4, y: 1150, size: "l", lines: ["e atende", "*uma_pessoa* por vez"], times: [19.98, 20.26, 20.74, 21.36, 21.78] });

// 4 · o colaborador digital
N.cap(tl, { t0: 22.48, t1: 27.3, y: 1100, size: "l", lines: ["Agora imagine um", "*colaborador_digital*", "no seu WhatsApp"], times: [22.48, 23.1, 23.8, 24.04, 26.1, 26.24, 26.74] });
N.glass(tl, { t0: 27.4, t1: 36.3, y: 470, head: "Colaborador digital", rows: [
  { t: 27.54, kind: "ok", label: "Todo dia, toda hora" },
  { t: 30.68, kind: "ok", label: "Sem encargos" },
  { t: 31.66, kind: "ok", label: "Sem passivo trabalhista" },
  { t: 33.28, kind: "ok", label: "Sem treinar nem gerir equipe" },
] });

// 5 · responde em segundos, inclusive no domingo
N.phone(tl, { t0: 36.4, t1: 42.6, y: 240, scale: 0.82, clock: "08:03", name: "Sua empresa", initial: "S", status: "online",
  msgs: [
    { t: 36.7, side: "out", text: "Vocês atendem hoje? É domingo 😅", time: "08:03", read: true },
    { t: 38.0, side: "in", text: "Atendemos sim! 😊 Como posso te ajudar?", time: "08:03" },
    { t: 39.6, side: "out", text: "Quero agendar uma visita", time: "08:04", read: true },
    { t: 41.0, side: "in", text: "Claro! Tenho às 10h ou às 14h. Qual prefere?", time: "08:04" },
  ],
  typing: [{ t0: 37.2, t1: 37.95 }, { t0: 40.0, t1: 40.95 }] });
N.cap(tl, { t0: 36.4, t1: 39.3, y: 1340, size: "m", lines: ["Responde em", "*segundos*"], times: [37.4, 37.76, 39.06] });
N.cap(tl, { t0: 39.34, t1: 42.6, y: 1340, size: "m", lines: ["Sem sábado, domingo,", "*feriado_ou_férias*"], times: [39.76, 40.08, 40.68, 41.32] });
N.cap(tl, { t0: 42.85, t1: 44.7, y: 820, size: "xl", lines: ["Faz sentido", "pra sua *empresa*?"], times: [42.88, 43.32, 43.54, 43.72, 44.18] });

// 6 · o que a maioria não sabe
N.cap(tl, { t0: 44.76, t1: 47.25, y: 800, size: "l", lines: ["O que a maioria", "*ainda_não_sabe*"], times: [44.76, 44.82, 45.14, 45.42, 46.28] });
N.glass(tl, { t0: 47.3, t1: 55.75, y: 470, head: "Essa solução", rows: [
  { t: 48.6, kind: "ok", label: "Entra na operação esta semana" },
  { t: 51.38, kind: "ok", label: "Custa menos que um salário mínimo" },
  { t: 53.48, kind: "ok", label: "Sem vínculo empregatício" },
] });

// 7 · a migração lá fora
N.chip(tl, { t0: 56.0, t1: 63.8, y: 400, ok: true, text: "Empresas americanas" });
N.cap(tl, { t0: 56.0, t1: 59.9, y: 1100, size: "l", lines: ["A mesma *migração*", "das empresas americanas"], times: [56.18, 56.42, 56.78, 57.26, 57.64, 58.08] });
N.cap(tl, { t0: 59.98, t1: 63.9, y: 1100, size: "l", lines: ["Custo fixo de folha", "→ *IA_autônoma*"], times: [60.5, 60.84, 61.16, 61.48, 61.86, 62.2] });

// 8 · fim de ano e vagas
N.cap(tl, { t0: 64.32, t1: 68.35, y: 1150, size: "l", lines: ["Fim de ano e *Natal*:", "mais clientes chamando"], times: [64.92, 65.44, 65.96, 66.16, 66.28, 67.18, 67.48, 68.0] });
N.seats(tl, { t0: 68.42, t1: 74.8, y: 540, count: 5 });
N.cap(tl, { t0: 68.42, t1: 74.8, y: 880, size: "l", lines: ["Seleção de", "*poucos_empresários*"], times: [69.12, 69.4, 70.52] });

// 9 · CTA
N.cap(tl, { t0: 74.9, t1: DUR, y: 640, size: "l", keep: true, lines: ["Toque no botão", "*abaixo*"], times: [74.9, 75.06, 75.26, 75.68] });
N.cap(tl, { t0: 76.1, t1: DUR, y: 900, size: "s", keep: true, lines: ["e garanta seu colaborador digital"], times: { at: 76.18, stagger: 0.22 } });
N.ctaDown(tl, { t0: 74.9, t1: DUR, y: 1130, buttonAt: 75.0, pressAt: 76.0, arrowAt: 76.3, button: "Quero meu colaborador digital" });

N.thinCues && N.thinCues();
N.done(tl, "main");
