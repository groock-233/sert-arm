// Configuração dos 8 clientes (com avatar, balão de fala e itens do pedido)
const RODADAS = [
  {
    numero: 1,
    avatar: "🧑",
    nomeCliente: "Lucas",
    falaCliente: "Oi! Quero um hambúrguer com queijo, por favor!",
    itensPedido: [
      { texto: "Hambúrguer", emoji: "🍔" },
      { texto: "Queijo", emoji: "🧀" }
    ],
    distratores: [
      { texto: "Burger", emoji: "🍔", motivo: "Evite o inglês 'burger'; o certo em português é 'hambúrguer'!" },
      { texto: "Água", emoji: "💧", motivo: "O Lucas não pediu água neste pedido!" }
    ],
    velocidadeQueda: 2.0,
    intervaloSpawn: 1400,
    valorPedido: 10,
    resumoRegra: "Você atendeu o Lucas usando 'hambúrguer' (com acento e em bom português) e entregou os itens exatos do pedido!"
  },
  {
    numero: 2,
    avatar: "👩",
    nomeCliente: "Mariana",
    falaCliente: "Hello! Eu quero uma water e batata frita!",
    itensPedido: [
      { texto: "Água", emoji: "💧" },
      { texto: "Batata Frita", emoji: "🍟" }
    ],
    distratores: [
      { texto: "Water", emoji: "💧", motivo: "'Water' é inglês! No atendimento em português usamos 'água'." },
      { texto: "French Fries", emoji: "🍟", motivo: "'French fries' é inglês; em português dizemos 'batata frita'." }
    ],
    velocidadeQueda: 2.3,
    intervaloSpawn: 1320,
    valorPedido: 12,
    resumoRegra: "Muito bem! Você entendeu 'water' (água) e serviu o pedido completo em português."
  },
  {
    numero: 3,
    avatar: "🧔",
    nomeCliente: "Carlos",
    falaCliente: "Bom dia! Me vê um chicken sandwich e um suco natural!",
    itensPedido: [
      { texto: "Sanduíche", emoji: "🥪" },
      { texto: "Frango", emoji: "🍗" },
      { texto: "Suco Natural", emoji: "🧃" }
    ],
    distratores: [
      { texto: "Chicken", emoji: "🍗", motivo: "'Chicken' significa frango em inglês. Use o termo em português!" },
      { texto: "Sandwich", emoji: "🥪", motivo: "Em português escrevemos 'sanduíche', com acento no 'i'." }
    ],
    velocidadeQueda: 2.6,
    intervaloSpawn: 1240,
    valorPedido: 15,
    resumoRegra: "Excelente atendimento! Você traduziu 'chicken sandwich' para sanduíche de frango."
  },
  {
    numero: 4,
    avatar: "👩‍🎓",
    nomeCliente: "Beatriz",
    falaCliente: "Oi! Quero um hambúrguer com salada e refrigerante!",
    itensPedido: [
      { texto: "Hambúrguer", emoji: "🍔" },
      { texto: "Salada", emoji: "🥗" },
      { texto: "Refrigerante", emoji: "🥤" }
    ],
    distratores: [
      { texto: "Hamburguer", emoji: "🍔", motivo: "Faltou o acento! O certo na norma padrão é 'hambúrguer'." },
      { texto: "Soda", emoji: "🥤", motivo: "Evite o estrangeirismo 'soda'; prefira 'refrigerante'." }
    ],
    velocidadeQueda: 2.9,
    intervaloSpawn: 1160,
    valorPedido: 18,
    resumoRegra: "Ótimo! Além de evitar inglês, você acertou a acentuação de 'hambúrguer'."
  },
  {
    numero: 5,
    avatar: "👨‍💼",
    nomeCliente: "Sr. Roberto",
    falaCliente: "Hi! I want a burger with bacon and cheese, please!",
    itensPedido: [
      { texto: "Hambúrguer", emoji: "🍔" },
      { texto: "Bacon", emoji: "🥓" },
      { texto: "Queijo", emoji: "🧀" }
    ],
    distratores: [
      { texto: "Cheese", emoji: "🧀", motivo: "'Cheese' é queijo em inglês. Pegue a placa em português!" },
      { texto: "Burger", emoji: "🍔", motivo: "Prefira 'hambúrguer' em português no seu restaurante." }
    ],
    velocidadeQueda: 3.2,
    intervaloSpawn: 1080,
    valorPedido: 22,
    resumoRegra: "Mesmo com o cliente falando tudo em inglês, você preparou o hambúrguer com bacon e queijo em português!"
  },
  {
    numero: 6,
    avatar: "🧓",
    nomeCliente: "Dona Helena",
    falaCliente: "Olá! Quero uma vitamina gelada, batata frita e salada!",
    itensPedido: [
      { texto: "Vitamina", emoji: "🍨" },
      { texto: "Batata Frita", emoji: "🍟" },
      { texto: "Salada", emoji: "🥗" }
    ],
    distratores: [
      { texto: "Milkshake", emoji: "🍨", motivo: "Evite 'milkshake'; use 'vitamina' ou 'batido de leite'." },
      { texto: "French Fries", emoji: "🍟", motivo: "'French fries' é inglês; pegue 'Batata Frita'." }
    ],
    velocidadeQueda: 3.5,
    intervaloSpawn: 1000,
    valorPedido: 26,
    resumoRegra: "Atendimento impecável para a Dona Helena, substituindo 'milkshake' por vitamina!"
  },
  {
    numero: 7,
    avatar: "👩‍🔬",
    nomeCliente: "Dra. Sofia",
    falaCliente: "Good afternoon! Quero chicken, french fries e natural juice!",
    itensPedido: [
      { texto: "Frango", emoji: "🍗" },
      { texto: "Batata Frita", emoji: "🍟" },
      { texto: "Suco Natural", emoji: "🧃" }
    ],
    distratores: [
      { texto: "Juice", emoji: "🧃", motivo: "'Juice' é suco em inglês. Pegue 'Suco Natural'!" },
      { texto: "Chicken", emoji: "🍗", motivo: "'Chicken' é frango em inglês. Pegue 'Frango'!" }
    ],
    velocidadeQueda: 3.8,
    intervaloSpawn: 940,
    valorPedido: 30,
    resumoRegra: "Você traduziu todo o pedido da Dra. Sofia: frango, batata frita e suco natural!"
  },
  {
    numero: 8,
    avatar: "👩‍🚀",
    nomeCliente: "Comandante Lia",
    falaCliente: "Super combo: cheese burger, bacon, batata frita e água!",
    itensPedido: [
      { texto: "Hambúrguer", emoji: "🍔" },
      { texto: "Queijo", emoji: "🧀" },
      { texto: "Bacon", emoji: "🥓" },
      { texto: "Batata Frita", emoji: "🍟" },
      { texto: "Água", emoji: "💧" }
    ],
    distratores: [
      { texto: "Cheese Burger", emoji: "🍔", motivo: "Inglês! Pegue 'Hambúrguer' e 'Queijo' em português." },
      { texto: "Water", emoji: "💧", motivo: "Inglês! Pegue 'Água' em português." }
    ],
    velocidadeQueda: 4.1,
    intervaloSpawn: 880,
    valorPedido: 38,
    resumoRegra: "Parabéns! Você atendeu todos os clientes da lanchonete usando o português com maestria!"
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
let itensColetadosPedido = [];
let jogoRodando = false;
let tempoInicioMs = Date.now();
let animacaoId = null;
let ultimoSpawnMs = 0;
let passoAnimacaoChef = 0;
let clienteFeliz = false;

const reduzirAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Personagem Chef
const chef = {
  x: canvas.width / 2 - 42,
  y: canvas.height - 86,
  largura: 84,
  altura: 74,
  velocidadeBase: 6.4,
  direcao: 0
};

const teclas = {
  esquerda: false,
  direita: false
};

let itensCaindo = [];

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

  // Mostra na barra quais itens faltam pegar para o cliente
  const faltam = rodadaAtual.itensPedido
    .filter((item) => !itensColetadosPedido.includes(item.texto))
    .map((item) => `${item.emoji} ${item.texto}`)
    .join(", ");

  textoPedidoAtual.textContent = faltam ? `Falta pegar: ${faltam}` : "Pedido completo! Entregando...";
  textoProgressoRodada.textContent = `${itensColetadosPedido.length} / ${rodadaAtual.itensPedido.length}`;
}

function mostrarDicaRapida(mensagem, tipo) {
  faixaDica.textContent = mensagem;
  faixaDica.className = `faixa-dica ${tipo}`;
}

// Cria um item caindo (prioriza os itens que ainda faltam no pedido do cliente)
function criarItemCaindo() {
  const rodada = RODADAS[indiceRodada];
  const faltantes = rodada.itensPedido.filter(
    (item) => !itensColetadosPedido.includes(item.texto)
  );

  // 65% de chance de cair um item que falta no pedido; 35% de cair um distrator
  const cairItemCerto = faltantes.length > 0 && Math.random() < 0.65;
  let escolhido;
  let ehCerto = false;

  if (cairItemCerto) {
    escolhido = faltantes[Math.floor(Math.random() * faltantes.length)];
    ehCerto = true;
  } else {
    escolhido = rodada.distratores[Math.floor(Math.random() * rodada.distratores.length)];
    ehCerto = false;
  }

  const larguraCaixa = 152;
  const margem = 16;
  const posX = margem + Math.random() * (canvas.width - larguraCaixa - margem * 2);

  itensCaindo.push({
    x: posX,
    y: 78, // Cai logo abaixo da área do balcão do cliente
    largura: larguraCaixa,
    altura: 44,
    velocidade: rodada.velocidadeQueda + Math.random() * 0.5,
    texto: escolhido.texto,
    emoji: escolhido.emoji,
    correta: ehCerto,
    motivo: ehCerto
      ? `Certo! '${escolhido.texto}' faz parte do pedido em bom português!`
      : escolhido.motivo
  });
}

// Desenha o fundo da cozinha e o cliente esperando no balcão
function desenharCozinhaECliente() {
  const escuro = document.documentElement.getAttribute("data-theme") === "dark";
  const rodada = RODADAS[indiceRodada];

  // Parede da cozinha
  ctx.fillStyle = escuro ? "#25211e" : "#fdf6ec";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Azulejos suaves
  ctx.strokeStyle = escuro ? "#332e2a" : "#efe3d1";
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 82);
    ctx.lineTo(x, canvas.height - 22);
    ctx.stroke();
  }

  // Área superior: Balcão de Atendimento onde fica o Cliente
  ctx.fillStyle = escuro ? "#332922" : "#ffe8cc";
  ctx.fillRect(0, 0, canvas.width, 82);

  // Linha divisória do balcão do cliente
  ctx.fillStyle = "#d96b27";
  ctx.fillRect(0, 78, canvas.width, 4);

  // Avatar do cliente no canto superior esquerdo
  ctx.fillStyle = escuro ? "#26221e" : "#ffffff";
  ctx.beginPath();
  ctx.arc(46, 40, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d96b27";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.font = "32px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(clienteFeliz ? "😄" : rodada.avatar, 46, 42);

  // Balão de fala do cliente com o pedido
  ctx.fillStyle = escuro ? "#26221e" : "#ffffff";
  ctx.strokeStyle = "#d96b27";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(88, 12, canvas.width - 104, 56, 12);
  ctx.fill();
  ctx.stroke();

  // Nome do cliente e texto do pedido
  ctx.fillStyle = "#d96b27";
  ctx.font = "bold 12px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`${rodada.nomeCliente} diz:`, 102, 26);

  ctx.fillStyle = escuro ? "#f5efe8" : "#26221e";
  ctx.font = "bold 14px system-ui, sans-serif";
  ctx.fillText(`"${rodada.falaCliente}"`, 102, 48);

  // Chão da cozinha
  ctx.fillStyle = escuro ? "#3b332d" : "#d96b27";
  ctx.fillRect(0, canvas.height - 22, canvas.width, 22);
}

// Desenha o personagem Chef animado e os itens já pegos na bandeja
function desenharChef() {
  const centroX = chef.x + chef.largura / 2;
  const baseY = chef.y + chef.altura;

  const deslocamentoPerna =
    !reduzirAnimacao && chef.direcao !== 0 ? Math.sin(passoAnimacaoChef * 0.35) * 6 : 0;

  // Pernas
  ctx.fillStyle = "#2b3a4a";
  ctx.fillRect(centroX - 16, baseY - 18 + deslocamentoPerna, 11, 18 - deslocamentoPerna);
  ctx.fillRect(centroX + 5, baseY - 18 - deslocamentoPerna, 11, 18 + deslocamentoPerna);

  // Corpo (uniforme branco)
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#cccccc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(centroX - 22, baseY - 48, 44, 32, 8);
  ctx.fill();
  ctx.stroke();

  // Botões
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

  // Olhos
  const olharX = chef.direcao * 3;
  ctx.fillStyle = "#26221e";
  ctx.beginPath();
  ctx.arc(centroX - 4 + olharX, baseY - 59, 2, 0, Math.PI * 2);
  ctx.arc(centroX + 4 + olharX, baseY - 59, 2, 0, Math.PI * 2);
  ctx.fill();

  // Chapéu de Chef
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#cccccc";
  ctx.beginPath();
  ctx.roundRect(centroX - 14, baseY - 82, 28, 16, 6);
  ctx.fill();
  ctx.stroke();

  // Bandeja metálica
  ctx.fillStyle = "#7a869a";
  ctx.strokeStyle = "#3e4756";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(chef.x, baseY - 52, chef.largura, 10, 5);
  ctx.fill();
  ctx.stroke();

  // Desenha miniaturas dos itens já pegos em cima da bandeja!
  const rodada = RODADAS[indiceRodada];
  itensColetadosPedido.forEach((nomeItem, idx) => {
    const info = rodada.itensPedido.find((i) => i.texto === nomeItem);
    if (info) {
      ctx.font = "18px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(info.emoji, chef.x + 16 + idx * 18, baseY - 62);
    }
  });
}

// Desenha as placas caindo
function desenharItens() {
  const escuro = document.documentElement.getAttribute("data-theme") === "dark";

  itensCaindo.forEach((item) => {
    ctx.fillStyle = escuro ? "#38322e" : "#ffffff";
    ctx.strokeStyle = "#d96b27";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(item.x, item.y, item.largura, item.altura, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = escuro ? "#f5efe8" : "#26221e";
    ctx.font = "bold 14px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${item.emoji} ${item.texto}`, item.x + item.largura / 2, item.y + item.altura / 2);
  });
}

function atualizarLogica(agoraMs) {
  const rodada = RODADAS[indiceRodada];

  if (teclas.esquerda && !teclas.direita) {
    chef.direcao = -1;
  } else if (teclas.direita && !teclas.esquerda) {
    chef.direcao = 1;
  } else {
    chef.direcao = 0;
  }

  const velocidadeAtual = chef.velocidadeBase + velocidadeExtraChef;
  chef.x += chef.direcao * velocidadeAtual;

  if (chef.x < 8) chef.x = 8;
  if (chef.x + chef.largura > canvas.width - 8) {
    chef.x = canvas.width - chef.largura - 8;
  }

  if (chef.direcao !== 0) {
    passoAnimacaoChef += 1;
  }

  if (agoraMs - ultimoSpawnMs > rodada.intervaloSpawn) {
    criarItemCaindo();
    ultimoSpawnMs = agoraMs;
  }

  const bandejaTopo = chef.y + 18;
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

      if (item.correta && !itensColetadosPedido.includes(item.texto)) {
        itensColetadosPedido.push(item.texto);
        acertosTotais += 1;
        mostrarDicaRapida(item.motivo, "acerto");
        atualizarPainel();

        // Quando completa todos os itens do pedido do cliente
        if (itensColetadosPedido.length >= rodada.itensPedido.length) {
          clienteFeliz = true;
          desenharCozinhaECliente();
          desenharChef();
          const ganho = rodada.valorPedido * multiplicadorGanhos;
          dinheiroTri += ganho;
          atualizarPainel();
          setTimeout(() => encerrarRodada(ganho), 450);
          jogoRodando = false;
          return;
        }
      } else {
        vidas -= 1;
        mostrarDicaRapida(item.motivo, "erro");
        atualizarPainel();

        if (vidas <= 0) {
          finalizarJogo(false);
          return;
        }
      }
      continue;
    }

    if (item.y > canvas.height) {
      itensCaindo.splice(i, 1);
    }
  }
}

function loopJogo(agoraMs) {
  if (!jogoRodando) return;

  atualizarLogica(agoraMs);
  if (!jogoRodando) return;

  desenharCozinhaECliente();
  desenharItens();
  desenharChef();

  animacaoId = requestAnimationFrame(loopJogo);
}

function iniciarRodada() {
  const rodada = RODADAS[indiceRodada];
  itensColetadosPedido = [];
  itensCaindo = [];
  clienteFeliz = false;
  chef.x = canvas.width / 2 - chef.largura / 2;
  chef.direcao = 0;
  ultimoSpawnMs = performance.now();

  atualizarPainel();
  mostrarDicaRapida(`Atenda ${rodada.nomeCliente}: pegue os itens do pedido em bom português!`, "");
  mostrarTela("jogo");

  jogoRodando = true;
  animacaoId = requestAnimationFrame(loopJogo);
}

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

function encerrarRodada(ganhoRodada) {
  jogoRodando = false;
  cancelAnimationFrame(animacaoId);

  const rodada = RODADAS[indiceRodada];
  document.getElementById("titulo-resultado").textContent = `😄 ${rodada.nomeCliente} saiu satisfeito! (+R$ ${ganhoRodada} Tri)`;
  document.getElementById("explicacao-resultado").textContent = rodada.resumoRegra;
  document.getElementById("ganho-rodada").textContent = `Saldo atual no caixa: R$ ${dinheiroTri} Trilhões`;

  const areaLoja = document.getElementById("area-loja");
  const btnProximo = document.getElementById("btn-proximo");

  if (indiceRodada < RODADAS.length - 1) {
    areaLoja.style.display = "flex";
    atualizarLoja();
    btnProximo.textContent = "Atender Próximo Cliente ➡️";
  } else {
    areaLoja.style.display = "none";
    btnProximo.textContent = "Ver Resultado Final 🏆";
  }

  mostrarTela("feedback");
}

function finalizarJogo(completouTudo) {
  jogoRodando = false;
  cancelAnimationFrame(animacaoId);

  const tituloFinal = document.getElementById("titulo-final");
  const mensagemFinal = document.getElementById("mensagem-final");

  if (!completouTudo) {
    tituloFinal.textContent = "💔 Fim das Vidas!";
    mensagemFinal.textContent =
      "Os clientes reclamaram dos erros no pedido ou das palavras em inglês! Tente novamente com atenção.";
  } else if (dinheiroTri >= 100) {
    tituloFinal.textContent = "🏆 Meta Batida! Lanchonete de 100 Trilhões!";
    mensagemFinal.textContent =
      "Incrível! Você atendeu todos os clientes em excelente português e ultrapassou os R$ 100 Trilhões!";
  } else {
    tituloFinal.textContent = "🍔 Expediente Encerrado!";
    mensagemFinal.textContent =
      "Você atendeu todos os clientes! Use os multiplicadores da lojinha na próxima partida para passar dos R$ 100 Trilhões.";
  }

  document.getElementById("final-dinheiro").textContent = `R$ ${dinheiroTri} Trilhões`;
  document.getElementById("final-acertos").textContent = `${acertosTotais} itens entregues`;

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

// Controles de teclado
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.esquerda = true;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.direita = true;
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.esquerda = false;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.direita = false;
});

// Controles de toque/mouse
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

configurarBotaoDirecao(document.getElementById("btn-esquerda"), "esquerda");
configurarBotaoDirecao(document.getElementById("btn-direita"), "direita");

// Eventos dos botões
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