/* nexo5 — cenas "foto real + tipografia cinética" para anúncios 9:16 sem marca (HyperFrames + GSAP).
 * Camadas: fotos (N.shots, Ken Burns + cortes) → sombra/vinheta/grão → cenas (texto, celular, cartões) → flash.
 * Texto: marcações nas linhas: *palavra* = marca-texto verde, !palavra! = vermelho, +palavra+ = verde.
 * Movimento (launch-motion): entradas com leve overshoot (~0,5 s), saídas ~60% mais rápidas, nada parado.
 * Regras HyperFrames: timeline pausado, fromTo explícito, só transform/opacity/filter, determinístico.
 */
(function () {
  const N = window.N; const E = N.E; const el = N.el, q = N.q, qa = N.qa;
  const OVER = "back.out(1.4)", OUT = "power3.in";

  const SV = {
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="#06210f" stroke-width="2.3" stroke-linejoin="round"><path d="M4 18.5l1.3-3.6A8 8 0 1 1 8.6 18z"/></svg>',
    chatW: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.3" stroke-linejoin="round"><path d="M4 18.5l1.3-3.6A8 8 0 1 1 8.6 18z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="#06210f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.4 4-6.6 8-6.6s7.2 2.2 8 6.6"/></svg>',
    userD: '<svg viewBox="0 0 24 24" fill="none" stroke="#06210f" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.4 4-6.6 8-6.6s7.2 2.2 8 6.6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v17M5 13l7 7 7-7"/></svg>',
  };
  N.SV = SV;

  /* base sem marca: fundo de fotos, sombras e grão em movimento */
  N.pBase = function (tl, root, dur) {
    N.base(tl, root, dur);
    root.closest("#root").classList.add("photo-mode");
    N.pstack = el(`<div class="pstack"></div>`);
    el(`<div class="pshade"></div>`); el(`<div class="pvig"></div>`);
    const g = el(`<div class="pgrain"></div>`);
    // grão "vivo": desloca em passos (determinístico)
    for (let t = 0; t < dur; t += 0.12) tl.set(g, { x: ((t * 997) % 37) - 18, y: ((t * 613) % 41) - 20 }, t);
  };

  /* trilha de fotos: [{t, src, move, cut, tone}] — cada foto vai até a próxima (+ sobreposição do corte).
   * move: in | out | left | right | up | down   cut: fade | whip | zoom | flash   tone: night | warm | cold | none */
  const TONE = { night: "brightness(0.62) contrast(1.12) saturate(0.78) hue-rotate(-8deg)", warm: "brightness(0.78) contrast(1.06) saturate(0.95)", cold: "brightness(0.7) contrast(1.1) saturate(0.7) hue-rotate(10deg)", none: "brightness(0.82)" };
  N.shots = function (tl, list, dur) {
    let prev = null;
    list.forEach((s, i) => {
      const t0 = s.t, t1 = i < list.length - 1 ? list[i + 1].t : dur;
      const img = el(`<img class="shot" src="assets/${s.src}" alt="" style="filter:${TONE[s.tone || "night"]};object-position:${s.pos || "50% 50%"}">`, N.pstack);
      const span = t1 - t0 + 0.7;
      const m = s.move || ["in", "left", "out", "right"][i % 4];
      const A = { in: [{ scale: 1.0 }, { scale: 1.17 }], out: [{ scale: 1.19 }, { scale: 1.02 }], left: [{ scale: 1.12, x: 70 }, { scale: 1.15, x: -70 }],
        right: [{ scale: 1.12, x: -70 }, { scale: 1.15, x: 70 }], up: [{ scale: 1.12, y: 70 }, { scale: 1.15, y: -80 }], down: [{ scale: 1.12, y: -70 }, { scale: 1.15, y: 80 }] }[m];
      // câmera com energia no corte que desacelera sem parar (nunca linear, nunca parada)
      tl.fromTo(img, A[0], { ...A[1], duration: span, ease: "power1.out" }, t0);
      const F = TONE[s.tone || "night"];
      const cut = i === 0 ? "fade" : (s.cut || "fade");
      if (cut === "whip") {
        tl.fromTo(img, { opacity: 0, xPercent: 22, filter: F + " blur(22px)" }, { opacity: 1, xPercent: 0, filter: F + " blur(0px)", duration: 0.5, ease: "expo.out" }, t0 - 0.04);
        if (prev) tl.fromTo(prev.img, { xPercent: 0, filter: prev.F + " blur(0px)" }, { xPercent: -16, filter: prev.F + " blur(16px)", duration: 0.3, ease: "power3.in", immediateRender: false }, t0 - 0.2);
        N.sfx("whoosh", t0 - 0.12, -12);
      } else if (cut === "zoom") {
        tl.fromTo(img, { opacity: 0, scale: 1.45, filter: F + " blur(14px)" }, { opacity: 1, scale: A[0].scale, filter: F + " blur(0px)", duration: 0.55, ease: "expo.out" }, t0 - 0.04);
        if (prev) tl.fromTo(prev.img, { filter: prev.F + " blur(0px)" }, { filter: prev.F + " blur(14px)", duration: 0.25, ease: "power2.in", immediateRender: false }, t0 - 0.2);
        N.sfx("whoosh", t0 - 0.1, -13);
      } else if (cut === "flash") {
        tl.fromTo(img, { opacity: 0 }, { opacity: 1, duration: 0.08 }, t0);
        N.flash(tl, t0, false);
      } else {
        // dissolve com leve empurrão e foco entrando
        tl.fromTo(img, { opacity: 0, filter: F + " blur(10px)" }, { opacity: 1, filter: F + " blur(0px)", duration: i === 0 ? 0.7 : 0.6, ease: "sine.inOut" }, Math.max(0, t0 - (i === 0 ? 0 : 0.3)));
      }
      prev = { img, F };
      tl.set(img, { opacity: 0 }, Math.min(dur, t1 + 0.7));
    });
  };

  /* legenda cinética: lines = ["texto *marcado*", ...]; times = um tempo por palavra (todas as linhas) ou {at, stagger} */
  function parse(word) {
    let cls = "", w = word;
    if (/^\*.*\*[.,!?:…]*$/.test(w)) { cls = "hl"; w = w.replace(/\*/g, ""); }
    else if (/^!.*![.,?:…]*$/.test(w)) { cls = "rd"; w = w.replace(/^!|!(?=[.,?:…]*$)/g, ""); }
    else if (/^\+.*\+[.,!?:…]*$/.test(w)) { cls = "gr"; w = w.replace(/\+/g, ""); }
    return { cls, w };
  }
  N.cap = function (tl, o) {
    const size = o.size || "l";
    const lines = o.lines.map((l) => l.split(/\s+/).map(parse));
    const c = el(`<div class="kcap ${size}" style="top:${o.y || 1080}px">${lines.map((ws) => `<span class="ln">${ws.map((x) => `<span class="wm"><span class="w ${x.cls}">${x.w.replace(/_/g, " ")}</span></span>`).join(" ")}</span>`).join("")}</div>`, o.parent);
    if (o.y == null && o.bottom != null) c.style.top = "auto", (c.style.bottom = o.bottom + "px");
    const ws = qa(c, ".w");
    tl.set(c, { visibility: "hidden" }, 0); tl.set(c, { visibility: "visible" }, Math.max(0, (o.t0 ?? 0) - 0.1));
    ws.forEach((w, i) => {
      const t = Array.isArray(o.times) ? o.times[Math.min(i, o.times.length - 1)] : o.times.at + i * (o.times.stagger || 0.07);
      const ta = Math.max(0, t - 0.1);
      tl.fromTo(w, { yPercent: 115, rotation: 7, scale: 0.9 }, { yPercent: 0, rotation: 0, scale: 1, duration: 0.55, ease: "back.out(1.5)" }, ta);
      tl.fromTo(w, { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.32, ease: "power2.out" }, ta);
      if (w.classList.contains("hl")) {
        tl.fromTo(w, { "--hx": 0 }, { "--hx": 1, duration: 0.35, ease: "expo.out" }, t + 0.12);
      }
      if (w.classList.contains("rd") || w.classList.contains("gr") || w.classList.contains("hl")) tl.fromTo(w, { scale: 1 }, { scale: 1.08, duration: 0.18, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t + 0.1);
    });
    // deriva leve enquanto está na tela
    // deriva + micro-push enquanto está na tela (nada parado)
    tl.fromTo(c, { y: 0, scale: 1 }, { y: -22, scale: 1.035, duration: Math.max(0.5, o.t1 - (o.t0 ?? 0)), ease: "sine.inOut" }, o.t0 ?? 0);
    if (!o.keep) {
      // saída ~60% da entrada: palavras saem pela máscara em cascata, com desfoque
      const n = ws.length, st = Math.min(0.025, 0.12 / Math.max(1, n));
      const te = o.t1 - 0.3 - st * (n - 1);
      ws.forEach((w, i) => {
        tl.fromTo(w, { yPercent: 0, rotation: 0 }, { yPercent: -110, rotation: -4, duration: 0.3, ease: "power3.in", immediateRender: false }, te + i * st);
      });
      tl.fromTo(c, { opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(6px)", duration: 0.22, ease: OUT, immediateRender: false }, o.t1 - 0.2);
      tl.set(c, { visibility: "hidden" }, o.t1);
    }
    return c;
  };

  /* janela de cena simples (sem câmera própria: as fotos já dão a câmera) */
  N.pscene = function (tl, t0, t1, o = {}) {
    const s = el(`<div class="scene"></div>`);
    tl.set(s, { autoAlpha: 1 }, t0);
    tl.set(s, { autoAlpha: 0 }, t1);
    return s;
  };

  /* pílula de contexto ("23:04 · fora do expediente") */
  N.chip = function (tl, o) {
    const c = el(`<div class="pchip ${o.ok ? "ok" : ""}" style="top:${o.y || 380}px"><span class="dot"></span>${o.text}</div>`, o.parent);
    tl.fromTo(c, { y: -40, scale: 0.8 }, { y: 0, scale: 1, duration: 0.55, ease: OVER }, o.t0);
    tl.fromTo(c, { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.3, ease: "power2.out" }, o.t0);
    tl.fromTo(q(c, ".dot"), { opacity: 1 }, { opacity: 0.25, duration: 0.45, yoyo: true, repeat: Math.max(1, Math.floor((o.t1 - o.t0) / 0.45) - 1), ease: "sine.inOut" }, o.t0 + 0.4);
    tl.to(c, { opacity: 0, y: -30, scale: 0.92, filter: "blur(6px)", duration: 0.22, ease: OUT }, o.t1 - 0.22);
    if (o.sound !== false) N.sfx("tick", o.t0, -10);
    return c;
  };

  /* notificação de mensagem (tela de bloqueio) */
  N.notif = function (tl, o) {
    const c = el(`<div class="pnotif" style="top:${o.y || 420}px"><div class="ic">${SV.chatW}</div><div class="tx"><div class="t1">${o.from || "Cliente"}<span>${o.when || "agora"}</span></div><div class="t2">${o.text}</div></div></div>`, o.parent);
    tl.fromTo(c, { y: -150, scale: 0.9, rotation: -2 }, { y: 0, scale: 1, rotation: 0, duration: 0.6, ease: "back.out(1.3)" }, o.t0);
    tl.fromTo(c, { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.3, ease: "power2.out" }, o.t0);
    tl.fromTo(c, { x: 0 }, { x: 10, duration: Math.max(0.6, o.t1 - o.t0 - 0.6), ease: "sine.inOut", immediateRender: false }, o.t0 + 0.6);
    tl.to(c, { opacity: 0, y: -70, filter: "blur(8px)", duration: 0.24, ease: OUT }, o.t1 - 0.24);
    N.sfx("notif", o.t0 + 0.05, o.db ?? -6);
    return c;
  };

  /* celular com conversa: msgs [{t, side:'in'|'out'|'bot', text, time, read}], typing [{t0,t1}] */
  N.phone = function (tl, o) {
    const s = N.pscene(tl, o.t0, o.t1);
    const ph = el(`<div class="pphone" style="top:${o.y || 330}px"><div class="scr"><div class="isl"></div><div class="sb"><span>${o.clock || "23:04"}</span><span>●●● ▮</span></div>
      <div class="hd"><div class="av">${o.initial || "C"}</div><div><div class="nm">${o.name || "Cliente"}</div><div class="st">${o.status || "online"}</div></div></div>
      <div class="body"></div><div class="ft">Mensagem</div></div></div>`, s);
    const body = q(ph, ".body");
    const items = [];
    (o.msgs || []).forEach((m) => items.push({ ...m, kind: "msg" }));
    (o.typing || []).forEach((t) => items.push({ t: t.t0, t1: t.t1, kind: "typing" }));
    items.sort((a, b) => a.t - b.t);
    items.forEach((m) => {
      if (m.kind === "typing") {
        const tw = el(`<div class="bw in"><div class="bwi"><div class="typing"><i></i><i></i><i></i></div></div></div>`, body);
        const ty = q(tw, ".typing");
        tl.fromTo(tw, { gridTemplateRows: "0fr" }, { gridTemplateRows: "1fr", duration: 0.35, ease: "power3.out" }, m.t - 0.04);
        tl.fromTo(ty, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: OVER }, m.t);
        qa(ty, "i").forEach((d, k) => tl.fromTo(d, { y: 0 }, { y: -10, duration: 0.22, yoyo: true, repeat: Math.max(1, Math.floor((m.t1 - m.t) / 0.44) * 2 - 1), ease: "sine.inOut" }, m.t + k * 0.12));
        // o "digitando" encolhe enquanto a resposta entra
        tl.to(ty, { opacity: 0, scale: 0.6, duration: 0.18, ease: OUT }, m.t1 - 0.12);
        tl.fromTo(tw, { gridTemplateRows: "1fr" }, { gridTemplateRows: "0fr", duration: 0.35, ease: "power3.inOut", immediateRender: false }, m.t1 - 0.06);
        N.sfx("typing", m.t + 0.05, -18);
        return;
      }
      const tick = m.side === "in" || m.side === "bot" ? "" : `<span class="tk ${m.read ? "blue" : ""}">✓✓</span>`;
      const wr = el(`<div class="bw ${m.side === "out" ? "out" : "in"}"><div class="bwi"><div class="bb ${m.side === "bot" ? "in bot" : m.side}">${m.text}<span class="tm">${m.time || ""}${tick}</span></div></div></div>`, body);
      const b = q(wr, ".bb");
      // a linha da grade cresce de 0fr a 1fr: as mensagens anteriores sobem deslizando
      tl.fromTo(wr, { gridTemplateRows: "0fr" }, { gridTemplateRows: "1fr", duration: 0.45, ease: "power3.out" }, m.t - 0.04);
      tl.fromTo(b, { scale: 0.45, y: 24 }, { scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" }, m.t);
      tl.fromTo(b, { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.25, ease: "power2.out" }, m.t);
      N.sfx(m.side === "out" ? "pop" : "notif", m.t, m.side === "out" ? -12 : -11);
    });
    // entrada do aparelho com overshoot; câmera viva
    const tilt = o.tilt ?? 5, sc = o.scale || 0.9;
    tl.fromTo(ph, { y: 300, rotation: tilt * 1.4, scale: sc * 0.9, rotationX: 18, transformPerspective: 1600 }, { y: 0, rotation: tilt * 0.2, scale: sc, rotationX: 0, duration: 0.75, ease: "back.out(1.25)" }, o.t0);
    tl.fromTo(ph, { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.35, ease: "power2.out" }, o.t0);
    // mão segurando: flutua e balança de leve o tempo todo
    const life = Math.max(0.8, o.t1 - o.t0 - 0.75);
    tl.fromTo(ph, { yPercent: 0 }, { yPercent: -2.2, duration: life, ease: "sine.inOut", immediateRender: false }, o.t0 + 0.75);
    const sw = Math.max(1, Math.round(life / 1.8));
    const rv = (k) => (k < 0 ? tilt * 0.2 : tilt * 0.2 + (k % 2 ? 0.9 : -0.9));
    for (let k = 0; k < sw; k++) tl.fromTo(ph, { rotation: rv(k - 1) }, { rotation: rv(k), duration: life / sw, ease: "sine.inOut", immediateRender: false }, o.t0 + 0.75 + k * life / sw);
    if (!o.keep) tl.to(ph, { opacity: 0, y: -140, scale: sc * 0.92, rotation: -3, filter: "blur(10px)", duration: 0.3, ease: OUT }, o.t1 - 0.3);
    if (o.sound !== false) N.sfx("whoosh", o.t0 - 0.12, -12);
    return { s, ph };
  };

  /* relógio que avança (19:00 → 23:00) */
  N.clock = function (tl, o) {
    const s = N.pscene(tl, o.t0, o.t1);
    const c = el(`<div class="pclock" style="top:${o.y || 520}px"></div>`, s);
    o.steps.forEach((st, i) => {
      const d = el(`<span class="d" style="position:absolute;left:0;right:0">${st.label}</span>`, c);
      tl.fromTo(d, { opacity: 0, yPercent: 80, scale: 0.92, filter: "blur(12px)" }, { opacity: 1, yPercent: 0, scale: 1, filter: "blur(0px)", duration: 0.45, ease: "expo.out" }, st.t - 0.04);
      const nx = o.steps[i + 1];
      if (nx) tl.to(d, { opacity: 0, yPercent: -80, scale: 0.92, filter: "blur(12px)", duration: 0.26, ease: OUT }, nx.t - 0.1);
      N.sfx("tick", st.t, -9);
    });
    tl.fromTo(c, { scale: 0.9 }, { scale: 1.06, duration: o.t1 - o.t0, ease: "sine.inOut" }, o.t0);
    tl.to(c, { opacity: 0, duration: 0.2, ease: OUT }, o.t1 - 0.2);
    return s;
  };

  /* cartão de vidro com linhas que entram no tempo da fala: rows [{t, label, kind:'ok'|'no'|'cost'}] */
  N.glass = function (tl, o) {
    const s = N.pscene(tl, o.t0, o.t1);
    const c = el(`<div class="pglass" style="top:${o.y || 470}px">${o.head ? `<div class="hh">${o.head}</div>` : ""}${o.rows.map((r) => `<div class="prow">${r.kind === "cost" ? `<span class="bar"></span>` : `<span class="ck ${r.kind === "no" ? "no" : ""}">${r.kind === "no" ? SV.x : SV.check}</span>`}<span>${r.label}</span></div>`).join("")}</div>`, s);
    tl.fromTo(c, { y: 110, scale: 0.9, rotationX: 24, transformPerspective: 1400 }, { y: 0, scale: 1, rotationX: 0, duration: 0.7, ease: "back.out(1.3)" }, o.t0);
    tl.fromTo(c, { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.35, ease: "power2.out" }, o.t0);
    tl.fromTo(c, { y: 0, scale: 1 }, { y: -22, scale: 1.02, duration: Math.max(0.6, o.t1 - o.t0 - 0.7), ease: "sine.inOut", immediateRender: false }, o.t0 + 0.7);
    if (o.sound !== false) N.sfx("whoosh", o.t0 - 0.1, -13);
    qa(c, ".prow").forEach((r, i) => {
      const t = o.rows[i].t;
      tl.fromTo(r, { x: -70 }, { x: 0, duration: 0.55, ease: "back.out(1.5)" }, t - 0.04);
      tl.fromTo(r, { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.3, ease: "power2.out" }, t - 0.04);
      const ck = q(r, ".ck, .bar");
      tl.fromTo(ck, { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(2.2)" }, t + 0.06);
      N.sfx(o.rows[i].kind === "cost" ? "tick" : "click", t + 0.08, o.rows[i].kind === "cost" ? -8 : -10);
    });
    tl.to(c, { opacity: 0, y: -60, scale: 0.95, filter: "blur(10px)", duration: 0.28, ease: OUT }, o.t1 - 0.28);
    return { s, c };
  };

  /* carimbo (ex.: "ULTRAPASSADO", "SEM RESPOSTA") */
  N.pstamp = function (tl, o) {
    const c = el(`<div class="pstamp" style="top:${o.y || 820}px;color:${o.color || "#ff4d5e"}">${o.text}</div>`, o.parent);
    tl.fromTo(c, { opacity: 0, scale: 2.4, rotation: -16, filter: "blur(10px)" }, { opacity: 1, scale: 1, rotation: o.rot ?? -6, filter: "blur(0px)", duration: 0.34, ease: "power4.out" }, o.t);
    const sh = [0, 10, -7, 4, -2, 0];
    for (let k = 1; k < sh.length; k++) tl.fromTo(c, { x: sh[k - 1] }, { x: sh[k], duration: 0.05, ease: "sine.inOut", immediateRender: false }, o.t + 0.32 + (k - 1) * 0.05);
    if (o.t1) {
      tl.fromTo(c, { scale: 1 }, { scale: 1.05, duration: Math.max(0.4, o.t1 - o.t - 0.8), ease: "sine.inOut", immediateRender: false }, o.t + 0.6);
      tl.to(c, { opacity: 0, scale: 0.9, filter: "blur(8px)", duration: 0.22, ease: OUT }, o.t1 - 0.22);
    }
    N.sfx("stamp", o.t + 0.04, -5);
    return c;
  };

  /* vazamento: mensagens descendo por um tubo; parte escapa pela rachadura */
  N.leak = function (tl, o) {
    const s = N.pscene(tl, o.t0, o.t1);
    const c = el(`<div class="pleak" style="top:${o.y || 380}px"><div class="pipe"></div>
      <svg class="crack" viewBox="0 0 44 110"><path d="M4 0 L30 28 L12 52 L38 80 L20 110" fill="none" stroke="#ff4d5e" stroke-width="6" stroke-linejoin="round"/></svg></div>`, s);
    tl.fromTo(c, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: OVER }, o.t0);
    const crack = q(c, ".crack path"); crack.style.strokeDasharray = 160;
    tl.fromTo(crack, { strokeDashoffset: 160 }, { strokeDashoffset: 0, duration: 0.35, ease: "expo.out" }, o.crackAt);
    N.sfx("strike", o.crackAt, -6);
    const n = o.count || 9; const span = o.t1 - o.t0 - 0.6;
    for (let k = 0; k < n; k++) {
      const lost = o.crackAt && (k % 3 === 1);
      const m = el(`<div class="msg ${lost ? "lost" : ""}">${SV.chatW}</div>`, c);
      const t = o.t0 + 0.3 + (k / n) * span;
      if (lost && t > o.crackAt) {
        tl.fromTo(m, { y: 0, x: 0, opacity: 1, rotation: 0 }, { y: 400, duration: 0.55, ease: "power1.in" }, t);
        tl.to(m, { x: 420, y: 760, rotation: 50, opacity: 0, duration: 0.7, ease: "power2.in" }, t + 0.55);
      } else {
        tl.fromTo(m, { y: 0, opacity: 1 }, { y: 900, duration: 1.2, ease: "power1.in" }, t);
        tl.set(m, { opacity: 0 }, t + 1.2);
      }
    }
    tl.to(c, { opacity: 0, duration: 0.22, ease: OUT }, o.t1 - 0.22);
    return s;
  };

  /* vagas limitadas: assentos que se ocupam (sem número na tela) */
  N.seats = function (tl, o) {
    const s = N.pscene(tl, o.t0, o.t1);
    const n = o.count || 5;
    const c = el(`<div class="pseats" style="top:${o.y || 620}px">${Array.from({ length: n }, () => `<div class="pseat">${SV.user}</div>`).join("")}</div>`, s);
    qa(c, ".pseat").forEach((p, i) => {
      tl.fromTo(p, { y: 70, scale: 0.5, rotation: (i - 2) * 8 }, { y: 0, scale: 1, rotation: 0, duration: 0.55, ease: "back.out(1.7)" }, o.t0 + i * 0.07);
      tl.fromTo(p, { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.3, ease: "power2.out" }, o.t0 + i * 0.07);
      const lf = Math.max(0.8, o.t1 - o.t0 - 0.9);
      tl.fromTo(p, { yPercent: 0 }, { yPercent: -9, duration: lf / 2, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, o.t0 + 0.9 + i * 0.12);
      N.sfx("pop", o.t0 + i * 0.09, -15);
    });
    (o.fillAt || []).forEach((t, i) => {
      const p = qa(c, ".pseat")[i];
      tl.call(() => {}, null, t);
      tl.fromTo(p, { backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.35)", scale: 1 }, { backgroundColor: "#3ddc84", borderColor: "#3ddc84", scale: 1.08, duration: 0.25, ease: "expo.out" }, t);
      tl.to(p, { scale: 1, duration: 0.3, ease: OVER }, t + 0.25);
      N.sfx("click", t, -9);
    });
    tl.fromTo(c, { y: 0 }, { y: -14, duration: Math.max(0.6, o.t1 - o.t0), ease: "sine.inOut", immediateRender: false }, o.t0 + 0.5);
    tl.to(c, { opacity: 0, y: -40, filter: "blur(8px)", duration: 0.24, ease: OUT }, o.t1 - 0.24);
    return s;
  };

  /* CTA final: botão com "press", seta que aponta para o botão do anúncio (abaixo da área segura) */
  N.ctaDown = function (tl, o) {
    const s = N.pscene(tl, o.t0, o.t1 + 1);
    const b = el(`<div class="pcta" style="top:${o.y || 1180}px">${SV.chat}<span>${o.button}</span><div class="sheen"></div></div>`, s);
    const ar = el(`<div class="parrow" style="top:${(o.y || 1180) + 210}px">${SV.arrow}</div>`, s);
    const tap = el(`<div class="ptap" style="left:${540 - 65}px;top:${(o.y || 1180) + 20}px"></div>`, s);
    tl.fromTo(b, { y: 110, scale: 0.75, rotation: -3 }, { y: 0, scale: 1, rotation: 0, duration: 0.65, ease: "back.out(1.6)" }, o.buttonAt);
    tl.fromTo(b, { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.3, ease: "power2.out" }, o.buttonAt);
    N.sfx("chime", o.buttonAt + 0.15, -9);
    tl.fromTo(q(b, ".sheen"), { x: 0 }, { x: 1250, duration: 0.9, ease: E.move }, o.buttonAt + 0.45);
    // toque: aperta e solta (press)
    const pa = o.pressAt || o.buttonAt + 1.0;
    tl.fromTo(tap, { opacity: 0.9, scale: 0.4 }, { opacity: 0, scale: 1.6, duration: 0.6, ease: "expo.out" }, pa);
    tl.fromTo(b, { scale: 1 }, { scale: 0.94, duration: 0.1, ease: "power2.out", immediateRender: false }, pa);
    tl.to(b, { scale: 1, duration: 0.35, ease: "back.out(3)" }, pa + 0.1);
    N.sfx("click", pa, -6);
    tl.fromTo(ar, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.4, ease: OVER }, o.arrowAt || pa + 0.3);
    const left = o.t1 + 1 - (o.arrowAt || pa + 0.3);
    for (let k = 0; k < Math.max(1, Math.floor(left / 0.7)); k++) tl.fromTo(ar, { y: 0 }, { y: 30, duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, (o.arrowAt || pa + 0.3) + 0.4 + k * 0.7);
    for (let k = 0; k < Math.max(1, Math.floor(left / 1.4)); k++) tl.fromTo(b, { scale: 1 }, { scale: 1.04, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, pa + 0.8 + k * 1.4);
    return s;
  };
})();
