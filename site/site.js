(() => {
const pt = document.documentElement.lang.startsWith("pt"), calmo = matchMedia("(prefers-reduced-motion:reduce)").matches;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

// A cor da coluna e o menu acompanham o projeto que esta a ser lido.
const marcar = id => {
  if (id) document.body.dataset.p = id; else delete document.body.dataset.p;
  document.querySelectorAll(".menu a").forEach(a => {
    const on = a.hash === "#" + id; a.classList.toggle("on", on);
    if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
};
const secoes = [...document.querySelectorAll("article")]; let atual = "";
const ver = () => {
  const y = innerHeight * .45, topo = e => e.getBoundingClientRect().top;
  const s = secoes.filter(a => topo(a) <= y).pop();
  const id = !s || scrollY < 60 || topo(document.querySelector(".resto")) < innerHeight * .2 ? "" : s.id;
  if (id !== atual) { atual = id; marcar(id); }
};
let pedido = 0; const pedir = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; ver(); }); };
addEventListener("scroll", pedir, { passive: true }); addEventListener("resize", pedir); ver();

// Turnos: marcar ferias em julho de 2027 (dia 1 e quinta-feira).
{
  const vagas = d => ({ 9: 1, 10: 1, 17: 1, 23: 1, 24: 0, 25: 0, 30: 1, 31: 0 })[d] ?? 2;
  const cx = el("div", "jogo"), mes = el("div", "mes"), diz = el("p", "diz"); diz.setAttribute("role", "status");
  cx.append(el("p", "tit", pt ? "Marca férias em julho" : "Book leave in July"), mes, diz);
  for (const s of pt ? ["S", "T", "Q", "Q", "S", "S", "D"] : ["M", "T", "W", "T", "F", "S", "S"]) mes.append(el("span", "", s));
  const bs = []; let a = 5, b = 16;
  const pintar = () => {
    const dias = []; for (let d = a; d <= (b || a); d++) dias.push(d);
    const maus = dias.filter(d => !vagas(d));
    bs.forEach((x, i) => { const d = i + 1, s = dias.includes(d); x.classList.toggle("sel", s && vagas(d) > 0); x.classList.toggle("mau", s && !vagas(d)); x.setAttribute("aria-pressed", s); });
    const n = dias.length;
    diz.textContent = maus.length ? (pt ? `Não dá: ${maus.length > 1 ? "os dias" : "o dia"} ${maus.join(pt ? " e " : " and ")} já não ${maus.length > 1 ? "têm" : "tem"} vaga.` : `Not possible: July ${maus.join(" and ")} ${maus.length > 1 ? "are" : "is"} full.`)
      : !b ? (pt ? `Começas no dia ${a}. Escolhe o último dia.` : `You start on July ${a}. Pick the last day.`)
      : pt ? `Do dia ${a} ao dia ${b}, ${n} ${n > 1 ? "dias" : "dia"}. Há vaga em todos.` : `July ${a} to ${b}, ${n} ${n > 1 ? "days" : "day"}. There is a place on every day.`;
  };
  for (let d = 1; d <= 31; d++) {
    const x = el("button", vagas(d) ? "" : "cheio", d); x.type = "button"; if (d === 1) x.style.gridColumnStart = 4;
    x.append(el("small", "", vagas(d))); x.setAttribute("aria-label", pt ? `${d} de julho, vagas: ${vagas(d)}` : `July ${d}, places: ${vagas(d)}`);
    x.onclick = () => { if (b || d < a) { a = d; b = 0; } else b = d; pintar(); };
    bs.push(x); mes.append(x);
  }
  pintar(); document.getElementById("ferias").replaceWith(cx);
}

// Atlena: trocar o ecra do telemovel.
{
  const f = document.querySelector(".fone"), im = f.querySelector("img"), ecras = [[pt ? "Hoje" : "Today", im.src], [pt ? "Treino" : "Workout", "/img/a-corrida.webp"]], g = el("div");
  ecras.forEach(([n, src], i) => { const x = el("button", "", n); x.type = "button"; x.setAttribute("aria-pressed", !i); x.onclick = () => { im.src = src; im.alt = "Atlena: " + n; [...g.children].forEach(o => o.setAttribute("aria-pressed", o === x)); }; g.append(x); });
  f.append(g);
}

// Hybrid Brothers: oito semanas inventadas. As respostas sao calculadas a partir delas.
{
  const run = [22, 28, 31, 18, 34, 38, 41, 27], ride = [40, 0, 55, 62, 0, 48, 70, 35], max = 115;
  const soma = (v, a, b) => v.slice(a, b).reduce((x, y) => x + y, 0), tot = run.map((r, i) => r + ride[i]), top = tot.indexOf(Math.max(...tot));
  const antes = soma(run, 0, 4), agora = soma(run, 4, 8), pct = Math.round((agora / antes - 1) * 100);
  const Q = pt ? [
    ["Quanto corri nas últimas quatro semanas?", `Correste ${agora} km, numa média de ${agora / 4} km por semana.`, i => i > 3],
    ["Qual foi a semana mais forte?", `A semana ${top + 1}: ${run[top]} km a correr e ${ride[top]} km de bicicleta.`, i => i === top],
    ["Estou a correr mais do que antes?", `Sim. Mais ${pct}% do que nas quatro semanas anteriores.`, () => true]] : [
    ["How much did I run in the last four weeks?", `You ran ${agora} km, an average of ${agora / 4} km a week.`, i => i > 3],
    ["Which was my biggest week?", `Week ${top + 1}: ${run[top]} km running and ${ride[top]} km on the bike.`, i => i === top],
    ["Am I running more than before?", `Yes. ${pct}% more than in the four weeks before.`, () => true]];
  const cx = el("div", "jogo treino"), leg = el("p", "legenda"), g = el("div", "barras"), per = el("div", "perg"), diz = el("p", "diz"); diz.setAttribute("role", "status");
  leg.style.marginTop = "6px"; leg.append(el("span", "", pt ? "Corrida" : "Running"), el("span", "", pt ? "Bicicleta" : "Cycling"));
  g.setAttribute("role", "img"); g.setAttribute("aria-label", pt ? "Quilómetros por semana, a correr e de bicicleta, em oito semanas de exemplo" : "Kilometres per week, running and cycling, over eight sample weeks");
  const col = run.map((r, i) => { const d = el("div"), b = el("i", "bic"), c = el("i", "cor"); d.append(b, c, el("span", "", i + 1)); g.append(d); return [d, b, c]; });
  const alturas = on => col.forEach(([, b, c], i) => { b.style.height = (on ? ride[i] / max * 190 : 0) + "px"; c.style.height = (on ? run[i] / max * 190 : 0) + "px"; });
  Q.forEach(([q, r, f]) => { const b = el("button", "", q); b.type = "button"; b.onclick = () => { diz.textContent = r; [...per.children].forEach(o => o.setAttribute("aria-pressed", o === b)); col.forEach(([d], i) => d.classList.toggle("fraca", !f(i))); }; per.append(b); });
  cx.append(el("p", "tit", pt ? "Pergunta sobre o treino" : "Ask about the training"), leg, g, per, diz); per.firstChild.click();
  document.getElementById("treino").replaceWith(cx); alturas(calmo);
  if (!calmo) { const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); alturas(true); } }, { threshold: .3 }); io.observe(cx); }
}

// Quota: uma epoca de exemplo, jornada a jornada. O valor em divida segue a posicao em cada jornada.
{
  const eq = ["Unidos do Bairro", "Atlético da Esquina", "Real Sardinha", "Os Suplentes", "Sporting da Rua 5", "FC Domingo", "Estrela do Café", "Onze Cansados"];
  const J = [[50, 74, 61, 62, 72, 47, 75, 82], [49, 83, 43, 67, 56, 39, 52, 71], [41, 72, 48, 74, 56, 39, 65, 42], [75, 72, 57, 82, 43, 59, 79, 55], [44, 58, 43, 39, 78, 47, 83, 65], [53, 52, 69, 71, 59, 67, 63, 60], [59, 83, 81, 46, 69, 79, 72, 42], [83, 77, 40, 64, 60, 38, 62, 43], [67, 72, 78, 39, 71, 61, 38, 45]], custo = [0, 10, 20, 30, 40, 50, 75, 100];
  const cx = el("div", "jogo liga"), cmd = el("div", "cmd"), bt = el("button"), r = el("input"), o = el("output"), ol = el("ol", "tab");
  bt.type = "button"; r.type = "range"; r.min = 1; r.max = J.length; r.value = 1; r.setAttribute("aria-label", pt ? "Jornada" : "Matchday"); ol.style.margin = 0; ol.style.padding = 0;
  const li = eq.map(n => { const l = el("li"); l.append(el("b"), el("span", "", n), el("i"), el("em")); ol.append(l); return l; });
  const corte = el("li", "corte", pt ? "Estes pagam o jantar" : "These pay for dinner"); corte.setAttribute("aria-hidden", "true"); ol.append(corte);
  cmd.append(bt, o, r); const cab = el("div", "cab"); cab.append(el("span", "", pt ? "Deve" : "Owes"), el("span", "", pt ? "Pontos" : "Points")); cx.append(cmd, cab, ol);
  const euro = c => pt ? (c / 100).toFixed(2).replace(".", ",") + " €" : "€" + (c / 100).toFixed(2);
  const mostrar = n => {
    const t = eq.map((_, i) => ({ i, p: 0, d: 0 }));
    for (let j = 0; j < n; j++) { [...t].sort((x, y) => J[j][y.i] - J[j][x.i]).forEach((x, k) => x.d += custo[k]); t.forEach(x => x.p += J[j][x.i]); }
    t.sort((x, y) => y.p - x.p).forEach((x, k) => { const l = li[x.i]; l.style.transform = `translateY(${(k + (k > 4)) * 50}px)`; l.classList.toggle("um", !k); l.children[0].textContent = k + 1; l.children[2].textContent = euro(x.d); l.children[3].textContent = x.p; });
    r.value = n; o.textContent = (pt ? "Jornada " : "Matchday ") + n;
  };
  let rel = 0; const rotulo = () => bt.textContent = rel ? (pt ? "Parar" : "Stop") : (pt ? "Jogar" : "Play");
  const parar = () => { clearInterval(rel); rel = 0; rotulo(); };
  const jogar = () => { if (+r.value >= J.length) mostrar(1); rel = setInterval(() => { mostrar(+r.value + 1); if (+r.value >= J.length) parar(); }, 1000); rotulo(); };
  bt.onclick = () => rel ? parar() : jogar(); r.oninput = () => { parar(); mostrar(+r.value); };
  mostrar(calmo ? J.length : 1); rotulo(); document.getElementById("liga").replaceWith(cx);
  if (!calmo) { const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); if (!rel && r.value === "1") jogar(); } }, { threshold: .5 }); io.observe(cx); }
}
})();
