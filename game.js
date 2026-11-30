// Configuração das 8 rodadas (cada rodada aumenta a velocidade e a meta)
const RODADAS = [
  {
    numero: 1,
    titulo: "Cliente 1: Pedido Simples",
    metaItens: 3,
    velocidadeQueda: 2.1,
    intervaloSpawn: 1450,
    valorPorItem: 3,
    resumoRegra: "Em português, usamos 'hambúrguer' (com acento) e 'água' em vez de 'burger' ou 'water'.",
    itens: [
      { texto: "Hambúrguer", emoji: "🍔", correta: true, dica: "Certo! 'Hambúrguer' é a forma correta em português." },
      { texto: "Água", emoji: "💧", correta: true, dica: "Certo! Usamos 'água' em bom português." },
      { texto: "Queijo", emoji: "🧀", correta: true, dica: "Certo! 'Queijo' está perfeito." },
      { texto: "Burger", emoji: "🍔", correta: false, dica: "Ops! Evite o inglês 'burger'; prefira 'hambúrguer'." },
      { texto: "Water", emoji: "💧", correta: false, dica: "Ops! 'Water' é inglês; use 'água'." }
    ]
  },
  {
    numero: 2,
    titulo: "Cliente 2: Acompanhamentos",
    metaItens: 4,
    velocidadeQueda: 2.4,
    intervaloSpawn: 1350,
    valorPorItem: 3,
    resumoRegra: "Substituir 'french fries' por 'batata frita' e 'juice' por 'suco' deixa o atendimento claro.",
    itens: [
      { texto: "Batata Frita", emoji: "🍟", correta: true, dica: "Muito bem! 'Batata frita' em vez de 'french fries'." },
      { texto: "Suco Natural", emoji: "🧃", correta: true, dica: "Isso aí! 'Suco natural' em português." },
      { texto: "Salada", emoji: "🥗", correta: true, dica: "Ótimo! 'Salada' está certinho." },
      { texto: "French Fries", emoji: "🍟", correta: false, dica: "Erro! 'French fries' é inglês para batata frita." },
      { texto: "Juice", emoji: "🧃", correta: false, dica: "Erro! Use 'suco' em vez de 'juice'." }
    ]
  },
  {
    numero: 3,
    titulo: "Cliente 3: Sanduíche de Frango",
    metaItens: 4,
    velocidadeQueda: 2.7,
    intervaloSpawn: 1250,
    valorPorItem: 4,
    resumoRegra: "A palavra 'sanduíche' já existe na língua portuguesa; não precisamos escrever 'sandwich'.",
    itens: [
      { texto: "Sanduíche", emoji: "🥪", correta: true, dica: "Perfeito! 'Sanduíche' com acento agudo no 'i'." },
      { texto: "Frango", emoji: "🍗", correta: true, dica: "Certo! 'Frango' em vez de 'chicken'." },
      { texto: "Refrigerante", emoji: "🥤", correta: true, dica: "Boa! 'Refrigerante' está correto." },
      { texto: "Chicken", emoji: "🍗", correta: false, dica: "Ops! 'Chicken' significa frango em inglês." },
      { texto: "Sandwich", emoji: "🥪", correta: false, dica: "Ops! Em português escrevemos 'sanduíche'." }
    ]
  },
  {
    numero: 4,
    titulo: "Cliente 4: Atenção à Ortografia",
    metaItens: 5,
    velocidadeQueda: 3.0,
    intervaloSpawn: 1180,
    valorPorItem: 4,
    resumoRegra: "Além de evitar estrangeirismos, fique atento aos acentos: 'hambúrguer' e 'sanduíche'.",
    itens: [
      { texto: "Hambúrguer", emoji: "🍔", correta: true, dica: "Acertou! Com acento no 'ú'." },
      { texto: "Sanduíche", emoji: "🥪", correta: true, dica: "Acertou! Com acento no 'í'." },
      { texto: "Vitamina", emoji: "🍨", correta: true, dica: "Certo! Boa alternativa para 'milkshake'." },
      { texto: "Hamburguer", emoji: "🍔", correta: false, dica: "Faltou o acento! O certo é 'hambúrguer'." },
      { texto: "Milkshake", emoji: "🍨", correta: false, dica: "Estrangeirismo! Prefira 'vitamina' ou 'batido'." }
    ]
  },
  {
    numero: 5,
    titulo: "Cliente 5: Atendimento Educado",
    metaItens: 5,
    velocidadeQueda: 3.3,
    intervaloSpawn: 1100,
    valorPorItem: 4,
    resumoRegra: "Cumprimentos como 'Bom dia' e 'Por favor' valorizam a comunicação cordial em português.",
    itens: [
      { texto: "Bom dia!", emoji: "☀️", correta: true, dica: "Ótimo! Cumprimento educado em português." },
      { texto: "Por favor", emoji: "🤝", correta: true, dica: "Isso! Gentileza na norma padrão." },
      { texto: "Obrigado!", emoji: "😊", correta: true, dica: "Perfeito! Boa educação no balcão." },
      { texto: "Good morning", emoji: "☀️", correta: false, dica: "Inglês! Use 'Bom dia!' no atendimento." },
      { texto: "Please", emoji: "🤝", correta: false, dica: "Inglês! Em português dizemos 'por favor'." }
    ]
  },
  {
    numero: 6,
    titulo: "Cliente 6: Hora do Rush",
    metaItens: 6,
    velocidadeQueda: 3.6,
    intervaloSpawn: 1020,
    valorPorItem: 5,
    resumoRegra: "Mesmo na pressa, evitamos expressões como 'fast food' e 'drink' quando temos equivalentes claros.",
    itens: [
      { texto: "Lanche Rápido", emoji: "⚡", correta: true, dica: "Boa! Tradução clara para 'fast food'." },
      { texto: "Bebida Gelada", emoji: "🥤", correta: true, dica: "Certo! Melhor que usar 'drink'." },
      { texto: "Cardápio", emoji: "📋", correta: true, dica: "Excelente! 'Cardápio' em bom português." },
      { texto: "Fast Food", emoji: "⚡", correta: false, dica: "Estrangeirismo! Prefira 'lanche rápido'." },
      { texto: "Drink", emoji: "🥤", correta: false, dica: "Inglês! Use 'bebida' ou 'refresco'." }
    ]
  },
  {
    numero: 7,
    titulo: "Cliente 7: Combo Completo",
    metaItens: 6,
    velocidadeQueda: 3.9,
    intervaloSpawn: 950,
    valorPorItem: 5,
    resumoRegra: "Palavras como 'entrega' e 'desconto' substituem perfeitamente 'delivery' e 'sale'.",
    itens: [
      { texto: "Entrega", emoji: "🛵", correta: true, dica: "Muito bem! 'Entrega' em vez de 'delivery'." },
      { texto: "Desconto", emoji: "🏷️", correta: true, dica: "Certo! 'Desconto' em vez de 'sale'." },
      { texto: "Sobremesa", emoji: "🍮", correta: true, dica: "Delícia! Palavra correta em português." },
      { texto: "Delivery", emoji: "🛵", correta: false, dica: "Estrangeirismo! Use 'entrega' em português." },
      { texto: "Dessert", emoji: "🍮", correta: false, dica: "Inglês! O certo é 'sobremesa'." }
    ]
  },
  {
    numero: 8,
    titulo: "Cliente 8: Desafio Final da Lanchonete",
    metaItens: 7,
    velocidadeQueda: 4.2,
    intervaloSpawn: 880,
    valorPorItem: 6,
    resumoRegra: "Parabéns! Você mostrou que sabe usar a língua portuguesa com clareza, sem misturas desnecessárias.",
    itens: [
      { texto: "Hambúrguer", emoji: "🍔", correta: true, dica: "Perfeito! Ortografia e idioma corretos." },
      { texto: "Batata Frita", emoji: "🍟", correta: true, dica: "Show! Português claro." },
      { texto: "Sanduíche", emoji: "🥪", correta: true, dica: "Acentuação impecável!" },
      { texto: "Cheese Burger", emoji: "🍔", correta: false, dica: "Inglês! Prefira 'hambúrguer com queijo'." },
      { texto: "Snack", emoji: "🍿", correta: false, dica: "Estrangeirismo! Use 'lanche' ou 'petisco'." }
    ]
  }
];

// Referências do Canvas e da interface
const canvas = document.getElementById("palco-jogo");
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
const textoPedidoAtual = document.getElementById("texto-pedido-atual");
const textoProgressoRodada = document.getElementById("texto-progresso-rodada");
const faixaDica = document.getElementById("faixa-dica");

// Estado geral do jogo
let indiceRodada = 0;
let dinheiroTri = 0;
let vidas = 3;
let multiplicadorGanhos = 1;
let velocidadeExtraChef = 0;
let acertosTotais = 0;
let acertosNaRodada = 0;
let jogoRodando = false;
let tempoInicioMs = Date.now();
let animacaoId = null;
let ultimoSpawnMs = 0;
let passoAnimacaoChef = 0;

// Respeita preferência de menos animação
const reduzirAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Objeto do personagem Chef
const chef = {
  x: canvas.width / 2 - 42,
  y: canvas.height - 86,
  largura: 84,
  altura: 74,
  velocidadeBase: 6.2,
  direcao: 0 // -1 esquerda, 0 parado, 1 direita
};

// Controles pressionados
const teclas = {
  esquerda: false,
  direita: false
};

// Lista de itens caindo na tela
let itensCaindo = [];

// Comunica altura ao portal
function avisarTamanhoTela() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

function mostrarTela(nome) {
  Object.values(telas).forEach((t) => t.classList.remove("ativa"));
  telas[nome].classList.add("ativa");
  avisarTamanhoTela();
}

function atualizarPainel() {
  const rodadaAtual = RODADAS[indiceRodada] || RODADAS[RODADAS.length - 1];
  textoRodada.textContent = `${Math.min(indiceRodada + 1, RODADAS.length)} / ${RODADAS.length}`;
  textoDinheiro.textContent = `R$ ${dinheiroTri} Tri`;
  const coracoes = "❤️".repeat(Math.max(0, vidas)) + "🖤".repeat(Math.max(0, 3 - vidas));
  textoVidas.textContent = `${coracoes} • ${multiplicadorGanhos}x`;
  textoPedidoAtual.textContent = `${rodadaAtual.titulo} (Vale R$ ${rodadaAtual.valorPorItem * multiplicadorGanhos} Tri/item)`;
  textoProgressoRodada.textContent = `${acertosNaRodada} / ${rodadaAtual.metaItens}`;
}

function mostrarDicaRapida(mensagem, tipo) {
  faixaDica.textContent = mensagem;
  faixaDica.className = `faixa-dica ${tipo}`;
}

// Cria um novo item caindo no topo da cozinha
function criarItemCaindo() {
  const rodada = RODADAS[indiceRodada];
  const modelo = rodada.itens[Math.floor(Math.random() * rodada.itens.length)];
  const larguraCaixa = 148;
  const margem = 16;
  const posX = margem + Math.random() * (canvas.width - larguraCaixa - margem * 2);

  itensCaindo.push({
    x: posX,
    y: -52,
    largura: larguraCaixa,
    altura: 46,
    velocidade: rodada.velocidadeQueda + Math.random() * 0.6,
    texto: modelo.texto,
    emoji: modelo.emoji,
    correta: modelo.correta,
    dica: modelo.dica
  });
}

// Desenha o fundo da cozinha (muda conforme tema claro ou escuro)
function desenharCozinha() {
  const escuro = document.documentElement.getAttribute("data-theme") === "dark";

  // Parede da cozinha
  ctx.fillStyle = escuro ? "#25211e" : "#fdf6ec";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Azulejos suaves
  ctx.strokeStyle = escuro ? "#332e2a" : "#efe3d1";
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height - 22);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height - 22; y += 50) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  // Prateleira superior
  ctx.fillStyle = escuro ? "#4a3b31" : "#c98a5b";
  ctx.fillRect(0, 0, canvas.width, 14);

  // Balcão / Chão da cozinha
  ctx.fillStyle = escuro ? "#3b332d" : "#d96b27";
  ctx.fillRect(0, canvas.height - 22, canvas.width, 22);
}

// Desenha o personagem Chef animado e sua bandeja
function desenharChef() {
  const centroX = chef.x + chef.largura / 2;
  const baseY = chef.y + chef.altura;

  // Animação simples das pernas ao andar
  const deslocamentoPerna =
    !reduzirAnimacao && chef.direcao !== 0 ? Math.sin(passoAnimacaoChef * 0.35) * 6 : 0;

  // Pernas
  ctx.fillStyle = "#2b3a4a";
  ctx.fillRect(centroX - 16, baseY - 18 + deslocamentoPerna, 11, 18 - deslocamentoPerna);
  ctx.fillRect(centroX + 5, baseY - 18 - deslocamentoPerna, 11, 18 + deslocamentoPerna);

  // Corpo (dólmã branco de chef)
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#cccccc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(centroX - 22, baseY - 48, 44, 32, 8);
  ctx.fill();
  ctx.stroke();

  // Botões do uniforme
  ctx.fillStyle = "#d96b27";
  ctx.beginPath();
  ctx.arc(centroX, baseY - 38, 2.5, 0, Math.PI * 2);
  ctx.arc(centroX, baseY - 28, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Cabeça
  ctx.fillStyle = "#f2c29b";
  ctx.beginPath();
  ctx.arc(centroX, baseY - 58, 13, 0, Math.PI * 2);
  ctx.fill();

  // Olhos (olham para o lado que o chef corre)
  const olharX = chef.direcao * 3;
  ctx.fillStyle = "#26221e";
  ctx.beginPath();
  ctx.arc(centroX - 4 + olharX, baseY - 59, 2, 0, Math.PI * 2);
  ctx.arc(centroX + 4 + olharX, baseY - 59, 2, 0, Math.PI * 2);
  ctx.fill();

  // Chapéu de Chef (Toque)
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#cccccc";
  ctx.beginPath();
  ctx.roundRect(centroX - 14, baseY - 82, 28, 16, 6);
  ctx.fill();
  ctx.stroke();

  // Bandeja metálica onde caem os ingredientes
  ctx.fillStyle = "#7a869a";
  ctx.strokeStyle = "#3e4756";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(chef.x, baseY - 52, chef.largura, 10, 5);
  ctx.fill();
  ctx.stroke();
}

// Desenha cada placa de ingrediente caindo
function desenharItens() {
  const escuro = document.documentElement.getAttribute("data-theme") === "dark";

  itensCaindo.forEach((item) => {
    // Cartão do item
    ctx.fillStyle = escuro ? "#38322e" : "#ffffff";
    ctx.strokeStyle = "#d96b27";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(item.x, item.y, item.largura, item.altura, 12);
    ctx.fill();
    ctx.stroke();

    // Emoji + Texto da palavra
    ctx.fillStyle = escuro ? "#f5efe8" : "#26221e";
    ctx.font = "bold 14px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${item.emoji} ${item.texto}`, item.x + item.largura / 2, item.y + item.altura / 2);
  });
}

// Atualiza movimento do chef e colisões
function atualizarLogica(agoraMs) {
  const rodada = RODADAS[indiceRodada];

  // Movimento horizontal do chef
  if (teclas.esquerda && !teclas.direita) {
    chef.direcao = -1;
  } else if (teclas.direita && !teclas.esquerda) {
    chef.direcao = 1;
  } else {
    chef.direcao = 0;
  }

  const velocidadeAtual = chef.velocidadeBase + velocidadeExtraChef;
  chef.x += chef.direcao * velocidadeAtual;

  // Limites laterais da tela
  if (chef.x < 8) chef.x = 8;
  if (chef.x + chef.largura > canvas.width - 8) {
    chef.x = canvas.width - chef.largura - 8;
  }

  if (chef.direcao !== 0) {
    passoAnimacaoChef += 1;
  }

  // Gera novos itens no topo
  if (agoraMs - ultimoSpawnMs > rodada.intervaloSpawn) {
    criarItemCaindo();
    ultimoSpawnMs = agoraMs;
  }

  // Atualiza posição dos itens e verifica se caíram na bandeja
  const bandejaTopo = chef.y + 20;
  const bandejaFundo = chef.y + 42;

  for (let i = itensCaindo.length - 1; i >= 0; i--) {
    const item = itensCaindo[i];
    item.y += item.velocidade;

    const colidiuHorizontal =
      item.x + item.largura > chef.x + 4 && item.x < chef.x + chef.largura - 4;
    const colidiuVertical =
      item.y + item.altura >= bandejaTopo && item.y <= bandejaFundo;

    if (colidiuHorizontal && colidiuVertical) {
      itensCaindo.splice(i, 1);

      if (item.correta) {
        const ganho = rodada.valorPorItem * multiplicadorGanhos;
        dinheiroTri += ganho;
        acertosTotais += 1;
        acertosNaRodada += 1;
        mostrarDicaRapida(`+R$ ${ganho} Tri! ${item.dica}`, "acerto");
        atualizarPainel();

        // Verifica se completou a meta da rodada
        if (acertosNaRodada >= rodada.metaItens) {
          encerrarRodada();
          return;
        }
      } else {
        vidas -= 1;
        mostrarDicaRapida(item.dica, "erro");
        atualizarPainel();

        if (vidas <= 0) {
          finalizarJogo(false);
          return;
        }
      }
      continue;
    }

    // Remove item que passou do chão sem ser pego
    if (item.y > canvas.height) {
      itensCaindo.splice(i, 1);
    }
  }
}

// Loop principal de animação
function loopJogo(agoraMs) {
  if (!jogoRodando) return;

  atualizarLogica(agoraMs);
  if (!jogoRodando) return;

  desenharCozinha();
  desenharItens();
  desenharChef();

  animacaoId = requestAnimationFrame(loopJogo);
}

// Inicia uma rodada
function iniciarRodada() {
  const rodada = RODADAS[indiceRodada];
  acertosNaRodada = 0;
  itensCaindo = [];
  chef.x = canvas.width / 2 - chef.largura / 2;
  chef.direcao = 0;
  ultimoSpawnMs = performance.now();

  atualizarPainel();
  mostrarDicaRapida(`Pegue ${rodada.metaItens} itens certos em português e desvie do inglês!`, "");
  mostrarTela("jogo");

  jogoRodando = true;
  animacaoId = requestAnimationFrame(loopJogo);
}

// Atualiza os botões da lojinha
function atualizarLoja() {
  const btnChapa = document.getElementById("btn-upgrade-chapa");
  const btnTenis = document.getElementById("btn-upgrade-tenis");
  const btnBalcao = document.getElementById("btn-upgrade-balcao");
  const btnVida = document.getElementById("btn-upgrade-vida");

  btnChapa.disabled = dinheiroTri < 15 || multiplicadorGanhos >= 2;
  btnChapa.querySelector("strong").textContent =
    multiplicadorGanhos >= 2 ? "✅ Chapa Turbo (Ativa)" : "🔥 Chapa Turbo (R$ 15 Tri)";

  btnTenis.disabled = dinheiroTri < 20 || velocidadeExtraChef > 0;
  btnTenis.querySelector("strong").textContent =
    velocidadeExtraChef > 0 ? "✅ Tênis Veloz (Ativo)" : "👟 Tênis Veloz (R$ 20 Tri)";

  btnBalcao.disabled = dinheiroTri < 35 || multiplicadorGanhos >= 3;
  btnBalcao.querySelector("strong").textContent =
    multiplicadorGanhos >= 3 ? "✅ Balcão VIP (Ativo)" : "⭐ Balcão VIP (R$ 35 Tri)";

  btnVida.disabled = dinheiroTri < 10 || vidas >= 3;
  btnVida.querySelector("strong").textContent =
    vidas >= 3 ? "✅ Vidas Cheias" : "❤️ Lanche Extra (R$ 10 Tri)";
}

// Pausa entre rodadas para mostrar aprendizado e lojinha
function encerrarRodada() {
  jogoRodando = false;
  cancelAnimationFrame(animacaoId);

  const rodada = RODADAS[indiceRodada];
  document.getElementById("titulo-resultado").textContent = `✅ ${rodada.titulo} Concluído!`;
  document.getElementById("explicacao-resultado").textContent = rodada.resumoRegra;
  document.getElementById("ganho-rodada").textContent = `Saldo atual no caixa: R$ ${dinheiroTri} Trilhões`;

  const areaLoja = document.getElementById("area-loja");
  const btnProximo = document.getElementById("btn-proximo");

  if (indiceRodada < RODADAS.length - 1) {
    areaLoja.style.display = "flex";
    atualizarLoja();
    btnProximo.textContent = "Próxima Rodada ➡️";
  } else {
    areaLoja.style.display = "none";
    btnProximo.textContent = "Ver Resultado Final 🏆";
  }

  mostrarTela("feedback");
}

// Tela final e envio de pontuação ao portal
function finalizarJogo(completouTudo) {
  jogoRodando = false;
  cancelAnimationFrame(animacaoId);

  const tituloFinal = document.getElementById("titulo-final");
  const mensagemFinal = document.getElementById("mensagem-final");

  if (!completouTudo) {
    tituloFinal.textContent = "💔 Fim das Vidas!";
    mensagemFinal.textContent =
      "Você pegou muitas palavras em inglês ou escritas errado! Tente novamente desviando dos estrangeirismos.";
  } else if (dinheiroTri >= 100) {
    tituloFinal.textContent = "🏆 Meta Batida! Lanchonete de 100 Trilhões!";
    mensagemFinal.textContent =
      "Incrível! Você correu pela cozinha, escolheu o português correto e bateu a meta dos R$ 100 Trilhões!";
  } else {
    tituloFinal.textContent = "🍔 Expediente Encerrado!";
    mensagemFinal.textContent =
      "Você completou todas as rodadas! Na próxima vez, compre os bônus da lojinha para passar dos R$ 100 Trilhões.";
  }

  document.getElementById("final-dinheiro").textContent = `R$ ${dinheiroTri} Trilhões`;
  document.getElementById("final-acertos").textContent = `${acertosTotais} itens certos`;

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

// Controles de teclado (Setas ou A/D)
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.esquerda = true;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.direita = true;
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.esquerda = false;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.direita = false;
});

// Controles de toque/mouse nos botões Esquerda e Direita
const btnEsquerda = document.getElementById("btn-esquerda");
const btnDireita = document.getElementById("btn-direita");

function configurarBotaoDirecao(botao, lado) {
  const ativar = (e) => {
    e.preventDefault();
    teclas[lado] = true;
  };
  const desativar = (e) => {
    e.preventDefault();
    teclas[lado] = false;
  };

  botao.addEventListener("pointerdown", ativar);
  botao.addEventListener("pointerup", desativar);
  botao.addEventListener("pointerleave", desativar);
  botao.addEventListener("pointercancel", desativar);
}

configurarBotaoDirecao(btnEsquerda, "esquerda");
configurarBotaoDirecao(btnDireita, "direita");

// Eventos dos botões de navegação e loja
document.getElementById("btn-comecar").addEventListener("click", () => {
  indiceRodada = 0;
  dinheiroTri = 0;
  vidas = 3;
  multiplicadorGanhos = 1;
  velocidadeExtraChef = 0;
  acertosTotais = 0;
  tempoInicioMs = Date.now();
  iniciarRodada();
});

document.getElementById("btn-upgrade-chapa").addEventListener("click", () => {
  if (dinheiroTri >= 15 && multiplicadorGanhos < 2) {
    dinheiroTri -= 15;
    multiplicadorGanhos = 2;
    atualizarPainel();
    atualizarLoja();
    document.getElementById("ganho-rodada").textContent = `Saldo atual no caixa: R$ ${dinheiroTri} Trilhões`;
  }
});

document.getElementById("btn-upgrade-tenis").addEventListener("click", () => {
  if (dinheiroTri >= 20 && velocidadeExtraChef === 0) {
    dinheiroTri -= 20;
    velocidadeExtraChef = 3.2;
    atualizarLoja();
    document.getElementById("ganho-rodada").textContent = `Saldo atual no caixa: R$ ${dinheiroTri} Trilhões`;
  }
});

document.getElementById("btn-upgrade-balcao").addEventListener("click", () => {
  if (dinheiroTri >= 35 && multiplicadorGanhos < 3) {
    dinheiroTri -= 35;
    multiplicadorGanhos = 3;
    atualizarPainel();
    atualizarLoja();
    document.getElementById("ganho-rodada").textContent = `Saldo atual no caixa: R$ ${dinheiroTri} Trilhões`;
  }
});

document.getElementById("btn-upgrade-vida").addEventListener("click", () => {
  if (dinheiroTri >= 10 && vidas < 3) {
    dinheiroTri -= 10;
    vidas += 1;
    atualizarPainel();
    atualizarLoja();
    document.getElementById("ganho-rodada").textContent = `Saldo atual no caixa: R$ ${dinheiroTri} Trilhões`;
  }
});

document.getElementById("btn-proximo").addEventListener("click", () => {
  if (indiceRodada < RODADAS.length - 1) {
    indiceRodada += 1;
    iniciarRodada();
  } else {
    finalizarJogo(true);
  }
});

document.getElementById("btn-reiniciar").addEventListener("click", () => {
  mostrarTela("inicio");
});

// Tema claro/escuro
document.getElementById("btn-tema").addEventListener("click", () => {
  const atual = document.documentElement.getAttribute("data-theme");
  const novoTema = atual === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", novoTema);
  avisarTamanhoTela();
});

// Tela cheia
document.getElementById("btn-tela-cheia").addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
});

// Contrato com o portal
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