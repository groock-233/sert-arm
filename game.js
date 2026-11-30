// Lista dos 6 clientes com pedidos progressivos e etiquetas de Língua Portuguesa
const CLIENTES = [
  {
    numero: 1,
    avatar: "🧑",
    nome: "Lucas",
    fala: "Oi! Quero um hambúrguer com queijo e uma água!",
    lancheEsperado: ["pao", "carne", "queijo"],
    bebidaEsperada: "agua",
    batataEsperada: false,
    etiquetas: [
      { texto: "Hambúrguer com Queijo e Água", correta: true },
      { texto: "Cheese Burger e Water", correta: false },
      { texto: "Hamburguer com Queijo", correta: false }
    ],
    valorBase: 14,
    explicacao: "Você preparou o hambúrguer no ponto e usou 'hambúrguer' (com acento) e 'água' em vez de palavras em inglês."
  },
  {
    numero: 2,
    avatar: "👩",
    nome: "Mariana",
    fala: "Hello! Quero um chicken sandwich com salada e batata frita!",
    lancheEsperado: ["pao", "frango", "salada"],
    bebidaEsperada: null,
    batataEsperada: true,
    etiquetas: [
      { texto: "Chicken Sandwich e Fries", correta: false },
      { texto: "Sanduíche de Frango e Batata Frita", correta: true },
      { texto: "Sanduiche de Frango", correta: false }
    ],
    valorBase: 16,
    explicacao: "Em português, substituímos 'chicken sandwich' por 'sanduíche de frango' (com acento no 'i') e 'fries' por 'batata frita'."
  },
  {
    numero: 3,
    avatar: "🧔",
    nome: "Carlos",
    fala: "Bom dia! Me vê um hambúrguer completo com queijo, salada e suco!",
    lancheEsperado: ["pao", "carne", "queijo", "salada"],
    bebidaEsperada: "suco",
    batataEsperada: false,
    etiquetas: [
      { texto: "Full Burger com Juice", correta: false },
      { texto: "Hambúrguer Completo e Suco", correta: true },
      { texto: "Burger Salada e Suco", correta: false }
    ],
    valorBase: 18,
    explicacao: "Ótimo! Você montou todas as camadas do lanche no ponto certo e evitou misturar 'burger' e 'juice'."
  },
  {
    numero: 4,
    avatar: "👩‍🎓",
    nome: "Beatriz",
    fala: "Oi! Quero frango com queijo, batata frita e refrigerante!",
    lancheEsperado: ["pao", "frango", "queijo"],
    bebidaEsperada: "refri",
    batataEsperada: true,
    etiquetas: [
      { texto: "Sanduíche de Frango, Batata Frita e Refrigerante", correta: true },
      { texto: "Chicken Cheese, French Fries e Soda", correta: false },
      { texto: "Sandwich de Frango e Refri", correta: false }
    ],
    valorBase: 20,
    explicacao: "Excelente! Usar 'refrigerante' e 'batata frita' mantém o cardápio claro e fiel à língua portuguesa."
  },
  {
    numero: 5,
    avatar: "👨‍💼",
    nome: "Sr. Roberto",
    fala: "Hi! I want a double burger with cheese and water, please!",
    lancheEsperado: ["pao", "carne", "carne", "queijo"],
    bebidaEsperada: "agua",
    batataEsperada: false,
    etiquetas: [
      { texto: "Double Cheese Burger e Water", correta: false },
      { texto: "Hambúrguer Duplo com Queijo e Água", correta: true },
      { texto: "Hamburguer Duplo com Queijo", correta: false }
    ],
    valorBase: 24,
    explicacao: "Mesmo quando o cliente fala em inglês ('double burger with cheese and water'), você respondeu perfeitamente em português!"
  },
  {
    numero: 6,
    avatar: "👩‍🚀",
    nome: "Comandante Lia",
    fala: "Super combo: hambúrguer com queijo e salada, batata frita e suco!",
    lancheEsperado: ["pao", "carne", "queijo", "salada"],
    bebidaEsperada: "suco",
    batataEsperada: true,
    etiquetas: [
      { texto: "Super Combo: Hambúrguer, Batata Frita e Suco", correta: true },
      { texto: "Super Combo: Burger, Fries e Juice", correta: false },
      { texto: "Combo Fast Food Completo", correta: false }
    ],
    valorBase: 28,
    explicacao: "Parabéns! Você dominou a cozinha e atendeu todos os clientes valorizando a norma padrão da língua portuguesa!"
  }
];

// Referências do Canvas e da interface
const canvas = document.getElementById("palco-cozinha");
const ctx = canvas.getContext("2d");

const telas = {
  inicio: document.getElementById("tela-inicio"),
  jogo: document.getElementById("tela-jogo"),
  feedback: document.getElementById("tela-feedback"),
  fim: document.getElementById("tela-fim")
};

const textoRodada = document.getElementById("texto-rodada");
const textoDinheiro = document.getElementById("texto-dinheiro");
const textoVidas = document.getElementById("texto-vidas");
const faixaAviso = document.getElementById("faixa-aviso");
const btnPegarChapa = document.getElementById("btn-pegar-chapa");

// Estado geral do jogo
let indiceCliente = 0;
let dinheiroTri = 0;
let vidas = 3;
let acertosTotais = 0;
let multiplicadorGanhos = 1;
let velocidadeChapa = 1;
let tempoInicioMs = Date.now();
let animacaoId = null;
let jogoAtivo = false;

// Estado da cozinha na rodada atual
let clienteX = -60;
let clienteEstado = "entrando"; // entrando, esperando, feliz, bravo
let etiquetaSelecionada = null;

// Bandeja atual do jogador
let camadasLanche = []; // Ex: ["pao", "carne", "queijo"]
let bebidaBandeja = null; // "agua", "suco", "refri"
let temBatata = false;

// Estado da Chapa
let chapa = {
  ocupada: false,
  tipo: null, // "carne" ou "frango"
  progresso: 0, // 0 a 100 (50 a 82 = No Ponto! > 82 = Queimado!)
  queimada: false
};

const reduzirAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function avisarTamanhoTela() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

function mostrarTela(nome) {
  Object.values(telas).forEach((t) => t.classList.remove("ativa"));
  telas[nome].classList.add("ativa");
  avisarTamanhoTela();
}

function atualizarPainelSuperior() {
  textoRodada.textContent = `${Math.min(indiceCliente + 1, CLIENTES.length)} / ${CLIENTES.length}`;
  textoDinheiro.textContent = `R$ ${dinheiroTri} Tri`;
  const coracoes = "❤️".repeat(Math.max(0, vidas)) + "🖤".repeat(Math.max(0, 3 - vidas));
  textoVidas.textContent = `${coracoes} • ${multiplicadorGanhos}x`;
}

function mostrarAviso(texto, tipo) {
  faixaAviso.textContent = texto;
  faixaAviso.className = `faixa-aviso ${tipo}`;
}

// Limpa a bandeja e a chapa para começar ou recomeçar o pedido
function limparBancada() {
  camadasLanche = [];
  bebidaBandeja = null;
  temBatata = false;
  chapa = { ocupada: false, tipo: null, progresso: 0, queimada: false };
  btnPegarChapa.disabled = true;
  btnPegarChapa.textContent = "🍳 Tirar da Chapa";
}

// Inicia o atendimento de um cliente
function carregarCliente() {
  const cliente = CLIENTES[indiceCliente];
  limparBancada();
  etiquetaSelecionada = null;
  clienteX = reduzirAnimacao ? 75 : -50;
  clienteEstado = "entrando";

  // Cria os botões de etiquetas em português
  const containerEtiquetas = document.getElementById("opcoes-etiqueta");
  containerEtiquetas.innerHTML = "";
  cliente.etiquetas.forEach((etiqueta, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-etiqueta";
    btn.textContent = etiqueta.texto;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".btn-etiqueta").forEach((b) => b.classList.remove("selecionada"));
      btn.classList.add("selecionada");
      etiquetaSelecionada = idx;
    });
    containerEtiquetas.appendChild(btn);
  });

  atualizarPainelSuperior();
  mostrarAviso(`Atenda ${cliente.nome}: monte o pedido e escolha a etiqueta em português!`, "");
  mostrarTela("jogo");

  jogoAtivo = true;
  animacaoId = requestAnimationFrame(loopCozinha);
}

// Atualiza o cozimento na chapa e a caminhada do cliente
function atualizarCozinha() {
  // Movimento do cliente até o balcão
  if (clienteEstado === "entrando") {
    if (clienteX < 75) {
      clienteX += 4;
    } else {
      clienteX = 75;
      clienteEstado = "esperando";
    }
  }

  // Cozimento na chapa
  if (chapa.ocupada) {
    chapa.progresso += 0.34 * velocidadeChapa;

    if (chapa.progresso >= 50 && chapa.progresso <= 82) {
      btnPegarChapa.disabled = false;
      btnPegarChapa.textContent = `✅ Tirar ${chapa.tipo === "carne" ? "Carne" : "Frango"} (NO PONTO!)`;
    } else if (chapa.progresso > 82 && !chapa.queimada) {
      chapa.queimada = true;
      btnPegarChapa.disabled = false;
      btnPegarChapa.textContent = "🔥 Queimou! Jogar Fora";
      mostrarAviso("Ops! Passou do ponto e queimou na chapa! Clique em 'Queimou! Jogar Fora' para limpar.", "erro");
    }

    if (chapa.progresso > 100) {
      chapa.progresso = 100;
    }
  }
}

// Desenha toda a lanchonete no Canvas
function desenharCozinha() {
  const escuro = document.documentElement.getAttribute("data-theme") === "dark";
  const cliente = CLIENTES[indiceCliente];

  // Parede superior (Salão do Cliente)
  ctx.fillStyle = escuro ? "#2c2520" : "#ffe8cc";
  ctx.fillRect(0, 0, canvas.width, 130);

  // Janela / Quadro do Cardápio ao fundo
  ctx.fillStyle = escuro ? "#1e2b24" : "#3b7a57";
  ctx.beginPath();
  ctx.roundRect(530, 14, 170, 56, 8);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("LANCHONETE 8º B", 615, 36);
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillText("Português Nota 10!", 615, 54);

  // Cliente animado no balcão
  let rosto = cliente.avatar;
  if (clienteEstado === "feliz") rosto = "😄";
  if (clienteEstado === "bravo") rosto = "😠";

  // Corpo do cliente
  ctx.fillStyle = "#d96b27";
  ctx.beginPath();
  ctx.roundRect(clienteX - 24, 88, 48, 44, 12);
  ctx.fill();

  // Cabeça do cliente
  ctx.fillStyle = escuro ? "#26221e" : "#ffffff";
  ctx.beginPath();
  ctx.arc(clienteX, 62, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d96b27";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.font = "30px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(rosto, clienteX, 64);

  // Balão de fala do cliente (aparece quando ele chega perto do balcão)
  if (clienteX >= 50) {
    ctx.fillStyle = escuro ? "#26221e" : "#ffffff";
    ctx.strokeStyle = "#d96b27";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(118, 22, 396, 82, 14);
    ctx.fill();
    ctx.stroke();

    // Pontinha do balão
    ctx.beginPath();
    ctx.moveTo(118, 56);
    ctx.lineTo(104, 64);
    ctx.lineTo(118, 72);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#d96b27";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${cliente.nome} pediu:`, 134, 42);

    ctx.fillStyle = escuro ? "#f5efe8" : "#26221e";
    ctx.font = "bold 14px system-ui, sans-serif";
    // Quebra o texto do pedido em duas linhas se for comprido
    const palavras = cliente.fala.split(" ");
    let linha1 = "";
    let linha2 = "";
    palavras.forEach((p) => {
      if ((linha1 + p).length < 44) linha1 += p + " ";
      else linha2 += p + " ";
    });
    ctx.fillText(`"${linha1.trim()}`, 134, 65);
    if (linha2) ctx.fillText(`${linha2.trim()}"`, 134, 85);
    else ctx.fillText(`"`, 134 + ctx.measureText(`"${linha1.trim()}`).width, 65);
  }

  // Balcão de Madeira da Cozinha (parte inferior)
  ctx.fillStyle = escuro ? "#3d3128" : "#d98a4e";
  ctx.fillRect(0, 130, canvas.width, 180);
  ctx.fillStyle = "#b85619";
  ctx.fillRect(0, 130, canvas.width, 8);

  // --- ESTAÇÃO 1: CHAPA DE FRITAR (Esquerda) ---
  ctx.fillStyle = "#3b4048";
  ctx.beginPath();
  ctx.roundRect(24, 155, 190, 115, 10);
  ctx.fill();
  ctx.strokeStyle = "#22262b";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#cfd6e0";
  ctx.font = "bold 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("CHAPA QUENTE", 119, 286);

  if (chapa.ocupada) {
    // Desenha a carne ou frango fritando na chapa
    let corAlimento = chapa.tipo === "carne" ? "#d97b7b" : "#f2c685"; // cru
    if (chapa.progresso >= 50 && !chapa.queimada) {
      corAlimento = chapa.tipo === "carne" ? "#5c3317" : "#d9822b"; // no ponto!
    } else if (chapa.queimada) {
      corAlimento = "#1f1d1c"; // queimado
    }

    ctx.fillStyle = corAlimento;
    ctx.beginPath();
    ctx.ellipse(119, 208, 46, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fumacinha animada
    if (!reduzirAnimacao) {
      const onda = Math.sin(performance.now() * 0.008) * 5;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(105 + onda, 182);
      ctx.lineTo(105 - onda, 165);
      ctx.moveTo(132 - onda, 182);
      ctx.lineTo(132 + onda, 165);
      ctx.stroke();
    }

    // Barra de cozimento abaixo da chapa
    ctx.fillStyle = "#22262b";
    ctx.fillRect(36, 244, 166, 14);

    // Zona verde (No Ponto: 50% a 82%)
    ctx.fillStyle = "rgba(76, 175, 80, 0.45)";
    ctx.fillRect(36 + 166 * 0.5, 244, 166 * 0.32, 14);

    // Progresso atual
    let corBarra = "#f5b041";
    if (chapa.progresso >= 50 && !chapa.queimada) corBarra = "#4caf50";
    if (chapa.queimada) corBarra = "#e53935";

    ctx.fillStyle = corBarra;
    ctx.fillRect(36, 244, (166 * chapa.progresso) / 100, 14);
  } else {
    ctx.fillStyle = "#7a828e";
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillText("Chapa livre", 119, 212);
  }

  // --- ESTAÇÃO 2: BANDEJA E MONTAGEM DO LANCHE (Centro) ---
  ctx.fillStyle = "#e6ebf2";
  ctx.strokeStyle = "#9aa5b4";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(245, 152, 260, 120, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#26221e";
  ctx.font = "bold 12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("BANDEJA DO PEDIDO", 375, 286);

  // Prato branco no centro da bandeja
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(340, 242, 68, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#cbd2d9";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Desenha cada camada do lanche empilhada no prato!
  let alturaAtual = 236;
  camadasLanche.forEach((camada) => {
    if (camada === "pao") {
      // Pão de baixo e pão de cima se já tiver recheio
      ctx.fillStyle = "#e59a3c";
      ctx.beginPath();
      ctx.roundRect(292, alturaAtual - 10, 96, 12, 6);
      ctx.fill();
      alturaAtual -= 12;
    } else if (camada === "carne") {
      ctx.fillStyle = "#5c3317";
      ctx.beginPath();
      ctx.roundRect(295, alturaAtual - 11, 90, 12, 6);
      ctx.fill();
      alturaAtual -= 12;
    } else if (camada === "frango") {
      ctx.fillStyle = "#d9822b";
      ctx.beginPath();
      ctx.roundRect(295, alturaAtual - 11, 90, 12, 6);
      ctx.fill();
      alturaAtual -= 12;
    } else if (camada === "queijo") {
      ctx.fillStyle = "#f5c542";
      ctx.fillRect(290, alturaAtual - 6, 100, 6);
      alturaAtual -= 7;
    } else if (camada === "salada") {
      ctx.fillStyle = "#3b7a57";
      ctx.beginPath();
      ctx.roundRect(288, alturaAtual - 7, 104, 8, 4);
      ctx.fill();
      alturaAtual -= 8;
    }
  });

  // Se já tem pão e pelo menos 1 recheio, desenha a tampa do pão por cima!
  if (camadasLanche.includes("pao") && camadasLanche.length > 1) {
    ctx.fillStyle = "#e59a3c";
    ctx.beginPath();
    ctx.path;
    ctx.ellipse(340, alturaAtual - 4, 48, 14, 0, Math.PI, 0);
    ctx.fill();
  }

  // Batata frita na bandeja (se adicionada)
  if (temBatata) {
    ctx.font = "34px system-ui, sans-serif";
    ctx.fillText("🍟", 455, 232);
  }

  // --- ESTAÇÃO 3: BEBIDAS (Direita) ---
  ctx.fillStyle = "#52606d";
  ctx.beginPath();
  ctx.roundRect(535, 152, 160, 120, 12);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 12px system-ui, sans-serif";
  ctx.fillText("BEBIDA NA BANDEJA", 615, 286);

  if (bebidaBandeja) {
    const emojisBebida = { agua: "💧", suco: "🧃", refri: "🥤" };
    const nomesBebida = { agua: "Água", suco: "Suco", refri: "Refrigerante" };
    ctx.font = "42px system-ui, sans-serif";
    ctx.fillText(emojisBebida[bebidaBandeja], 615, 205);
    ctx.font = "bold 13px system-ui, sans-serif";
    ctx.fillText(nomesBebida[bebidaBandeja], 615, 246);
  } else {
    ctx.fillStyle = "#cbd2d9";
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillText("Sem bebida", 615, 212);
  }
}

function loopCozinha() {
  if (!jogoAtivo) return;
  atualizarCozinha();
  desenharCozinha();
  animacaoId = requestAnimationFrame(loopCozinha);
}

// --- AÇÕES DOS BOTÕES DA COZINHA ---

document.getElementById("btn-pao").addEventListener("click", () => {
  if (camadasLanche.includes("pao")) {
    mostrarAviso("O pão já está no prato! Agora coloque o recheio.", "");
    return;
  }
  camadasLanche.unshift("pao");
  mostrarAviso("Pão colocado no prato!", "acerto");
});

function colocarNaChapa(tipo) {
  if (chapa.ocupada) {
    mostrarAviso("A chapa já está ocupada! Espere fritar e clique em 'Tirar da Chapa'.", "erro");
    return;
  }
  chapa = { ocupada: true, tipo: tipo, progresso: 0, queimada: false };
  btnPegarChapa.disabled = true;
  btnPegarChapa.textContent = "⏳ Fritando...";
  mostrarAviso(`Fritando ${tipo === "carne" ? "carne" : "frango"}... Tire quando a barra ficar VERDE!`, "");
}

document.getElementById("btn-chapa-carne").addEventListener("click", () => colocarNaChapa("carne"));
document.getElementById("btn-chapa-frango").addEventListener("click", () => colocarNaChapa("frango"));

btnPegarChapa.addEventListener("click", () => {
  if (!chapa.ocupada) return;

  if (chapa.queimada) {
    chapa = { ocupada: false, tipo: null, progresso: 0, queimada: false };
    btnPegarChapa.disabled = true;
    btnPegarChapa.textContent = "🍳 Tirar da Chapa";
    mostrarAviso("Chapa limpa! Frite outro com cuidado para não queimar.", "");
    return;
  }

  if (chapa.progresso >= 50 && chapa.progresso <= 82) {
    if (!camadasLanche.includes("pao")) {
      mostrarAviso("Coloque o 🍞 Pão no prato primeiro antes de pôr a carne!", "erro");
      return;
    }
    camadasLanche.push(chapa.tipo);
    mostrarAviso(`Perfeito! ${chapa.tipo === "carne" ? "Carne" : "Frango"} no ponto colocado no lanche!`, "acerto");
    chapa = { ocupada: false, tipo: null, progresso: 0, queimada: false };
    btnPegarChapa.disabled = true;
    btnPegarChapa.textContent = "🍳 Tirar da Chapa";
  }
});

function adicionarExtraLanche(extra, nomeExibicao) {
  if (!camadasLanche.includes("pao")) {
    mostrarAviso("Coloque o 🍞 Pão no prato primeiro!", "erro");
    return;
  }
  camadasLanche.push(extra);
  mostrarAviso(`${nomeExibicao} adicionado ao lanche!`, "acerto");
}

document.getElementById("btn-queijo").addEventListener("click", () => adicionarExtraLanche("queijo", "Queijo"));
document.getElementById("btn-salada").addEventListener("click", () => adicionarExtraLanche("salada", "Salada"));

document.getElementById("btn-batata").addEventListener("click", () => {
  temBatata = true;
  mostrarAviso("Porção de batata frita colocada na bandeja!", "acerto");
});

document.getElementById("btn-agua").addEventListener("click", () => {
  bebidaBandeja = "agua";
  mostrarAviso("Água colocada na bandeja!", "acerto");
});

document.getElementById("btn-suco").addEventListener("click", () => {
  bebidaBandeja = "suco";
  mostrarAviso("Suco natural colocado na bandeja!", "acerto");
});

document.getElementById("btn-refri").addEventListener("click", () => {
  bebidaBandeja = "refri";
  mostrarAviso("Refrigerante colocado na bandeja!", "acerto");
});

document.getElementById("btn-lixo").addEventListener("click", () => {
  limparBancada();
  mostrarAviso("Bandeja limpa! Monte o pedido novamente.", "");
});

// Conferência ao clicar em Servir Cliente
function conferirLanche(montado, esperado) {
  if (montado.length !== esperado.length) return false;
  const a = [...montado].sort();
  const b = [...esperado].sort();
  return a.every((val, i) => val === b[i]);
}

document.getElementById("btn-servir").addEventListener("click", () => {
  if (etiquetaSelecionada === null) {
    mostrarAviso("Escolha primeiro a etiqueta do pedido em bom português antes de servir!", "erro");
    return;
  }

  const cliente = CLIENTES[indiceCliente];
  const acertouEtiqueta = cliente.etiquetas[etiquetaSelecionada].correta;
  const acertouLanche = conferirLanche(camadasLanche, cliente.lancheEsperado);
  const acertouBebida = bebidaBandeja === cliente.bebidaEsperada;
  const acertouBatata = temBatata === cliente.batataEsperada;

  const tudoCerto = acertouEtiqueta && acertouLanche && acertouBebida && acertouBatata;

  clienteEstado = tudoCerto ? "feliz" : "bravo";
  desenharCozinha();
  jogoAtivo = false;
  cancelAnimationFrame(animacaoId);

  const caixaResultado = document.getElementById("caixa-resultado");
  const tituloResultado = document.getElementById("titulo-resultado");
  const explicacaoResultado = document.getElementById("explicacao-resultado");
  const ganhoRodada = document.getElementById("ganho-rodada");

  if (tudoCerto) {
    const ganho = cliente.valorBase * multiplicadorGanhos;
    dinheiroTri += ganho;
    acertosTotais += 1;

    caixaResultado.className = "resultado-box acerto";
    tituloResultado.textContent = `😄 ${cliente.nome} adorou o atendimento!`;
    explicacaoResultado.textContent = cliente.explicacao;
    ganhoRodada.textContent = `Você recebeu + R$ ${ganho} Trilhões!`;
  } else {
    vidas -= 1;
    caixaResultado.className = "resultado-box erro";
    tituloResultado.textContent = `😠 ${cliente.nome} reclamou do pedido!`;

    let motivoErro = "";
    if (!acertouEtiqueta) {
      motivoErro = "A etiqueta escolhida tinha palavra em inglês ou erro de ortografia! ";
    }
    if (!acertouLanche || !acertouBebida || !acertouBatata) {
      motivoErro += "Os itens da bandeja não batiam exatamente com o que o cliente pediu. ";
    }
    explicacaoResultado.textContent = `${motivoErro}Dica: ${cliente.explicacao}`;
    ganhoRodada.textContent = "Você perdeu 1 coração de reputação e ganhou R$ 0 nesta rodada.";
  }

  atualizarPainelSuperior();

  if (vidas <= 0) {
    setTimeout(() => finalizarJogo(false), 600);
    return;
  }

  const areaLoja = document.getElementById("area-loja");
  const btnProximo = document.getElementById("btn-proximo");

  if (indiceCliente < CLIENTES.length - 1) {
    areaLoja.style.display = "flex";
    atualizarLoja();
    btnProximo.textContent = "Próximo Cliente ➡️";
  } else {
    areaLoja.style.display = "none";
    btnProximo.textContent = "Ver Resultado Final 🏆";
  }

  mostrarTela("feedback");
});

// Lojinha de equipamentos
function atualizarLoja() {
  const btnChapa = document.getElementById("btn-upgrade-chapa");
  const btnVip = document.getElementById("btn-upgrade-vip");
  const btnGourmet = document.getElementById("btn-upgrade-gourmet");
  const btnVida = document.getElementById("btn-upgrade-vida");

  btnChapa.disabled = dinheiroTri < 15 || velocidadeChapa > 1;
  btnChapa.querySelector("strong").textContent =
    velocidadeChapa > 1 ? "✅ Chapa Industrial (Ativa)" : "🔥 Chapa Industrial (R$ 15 Tri)";

  btnVip.disabled = dinheiroTri < 25 || multiplicadorGanhos >= 2;
  btnVip.querySelector("strong").textContent =
    multiplicadorGanhos >= 2 ? "✅ Salão VIP (Ativo)" : "⭐ Salão VIP (R$ 25 Tri)";

  btnGourmet.disabled = dinheiroTri < 45 || multiplicadorGanhos >= 3;
  btnGourmet.querySelector("strong").textContent =
    multiplicadorGanhos >= 3 ? "✅ Chef Estrelado (Ativo)" : "👑 Chef Estrelado (R$ 45 Tri)";

  btnVida.disabled = dinheiroTri < 10 || vidas >= 3;
  btnVida.querySelector("strong").textContent =
    vidas >= 3 ? "✅ Reputação Cheia" : "❤️ Café Reforçado (R$ 10 Tri)";
}

document.getElementById("btn-upgrade-chapa").addEventListener("click", () => {
  if (dinheiroTri >= 15 && velocidadeChapa === 1) {
    dinheiroTri -= 15;
    velocidadeChapa = 1.9;
    atualizarPainelSuperior();
    atualizarLoja();
  }
});

document.getElementById("btn-upgrade-vip").addEventListener("click", () => {
  if (dinheiroTri >= 25 && multiplicadorGanhos < 2) {
    dinheiroTri -= 25;
    multiplicadorGanhos = 2;
    atualizarPainelSuperior();
    atualizarLoja();
  }
});

document.getElementById("btn-upgrade-gourmet").addEventListener("click", () => {
  if (dinheiroTri >= 45 && multiplicadorGanhos < 3) {
    dinheiroTri -= 45;
    multiplicadorGanhos = 3;
    atualizarPainelSuperior();
    atualizarLoja();
  }
});

document.getElementById("btn-upgrade-vida").addEventListener("click", () => {
  if (dinheiroTri >= 10 && vidas < 3) {
    dinheiroTri -= 10;
    vidas += 1;
    atualizarPainelSuperior();
    atualizarLoja();
  }
});

function finalizarJogo(sobreviveu) {
  jogoAtivo = false;
  cancelAnimationFrame(animacaoId);

  const tituloFinal = document.getElementById("titulo-final");
  const mensagemFinal = document.getElementById("mensagem-final");

  if (!sobreviveu) {
    tituloFinal.textContent = "💔 Lanchonete Fechada!";
    mensagemFinal.textContent =
      "A reputação caiu a zero! Na próxima vez, confira bem o pedido do cliente e evite etiquetas em inglês.";
  } else if (dinheiroTri >= 100) {
    tituloFinal.textContent = "🏆 Meta Batida! Lanchonete de 100 Trilhões!";
    mensagemFinal.textContent =
      "Sensacional! Você fritou os lanches no ponto certo, atendeu em bom português e passou dos R$ 100 Trilhões!";
  } else {
    tituloFinal.textContent = "🍔 Fim do Expediente!";
    mensagemFinal.textContent =
      "Bom trabalho! Compre os upgrades do Salão VIP e Chef Estrelado na lojinha para alcançar os R$ 100 Trilhões.";
  }

  document.getElementById("final-dinheiro").textContent = `R$ ${dinheiroTri} Trilhões`;
  document.getElementById("final-acertos").textContent = `${acertosTotais} de ${CLIENTES.length}`;

  mostrarTela("fim");

  const tempoTotalMs = Date.now() - tempoInicioMs;
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: Math.min(dinheiroTri, 100),
      maxScore: 100,
      timeMs: tempoTotalMs,
      detail: { jogo: "lanche-e-lingua", dinheiroTrilhoes: dinheiroTri, acertos: acertosTotais }
    },
    "*"
  );
}

// Navegação geral
document.getElementById("btn-comecar").addEventListener("click", () => {
  indiceCliente = 0;
  dinheiroTri = 0;
  vidas = 3;
  acertosTotais = 0;
  multiplicadorGanhos = 1;
  velocidadeChapa = 1;
  tempoInicioMs = Date.now();
  carregarCliente();
});

document.getElementById("btn-proximo").addEventListener("click", () => {
  if (indiceCliente < CLIENTES.length - 1) {
    indiceCliente += 1;
    carregarCliente();
  } else {
    finalizarJogo(true);
  }
});

document.getElementById("btn-reiniciar").addEventListener("click", () => {
  mostrarTela("inicio");
});

document.getElementById("btn-tema").addEventListener("click", () => {
  const atual = document.documentElement.getAttribute("data-theme");
  const novoTema = atual === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", novoTema);
  avisarTamanhoTela();
});

document.getElementById("btn-tela-cheia").addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
});

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && (dados.theme === "dark" || dados.theme === "light")) {
    document.documentElement.setAttribute("data-theme", dados.theme);
    avisarTamanhoTela();
  }

  if (dados.type === "vrgame:fullscreen") {
    if (dados.fullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (!dados.fullscreen && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }
});

window.addEventListener("resize", avisarTamanhoTela);

window.addEventListener("load", () => {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  avisarTamanhoTela();
});