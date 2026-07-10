//Recebe o botão de início
let botãoIniciar = document.querySelector('button#iniciar');

//Recebe as pontuações
let pont1 = document.querySelector('div#pont1');
let pont2 = document.querySelector('div#pont2');

//criação das pontuações
let pontPlayer1 = 0;
let pontPlayer2 = 0;

//Define a aceleração a cada toque na bola
let aceleracao = 1.1;

//Recebe as medidas do campo
let alturaCampo = 400;
let larguraCampo = 600;

//Recebe a bola
let bola = document.querySelector('div#bola');

//Recebe as posições da bola
let xBola = 300;
let yBola = 200;

//Recebe o tamanho da bola
let TamBola = 20;

//Recebe as medidas das barras
let alturaBarra = 65;
let larguraBarra = 5;

//criação da função de mostrar a bola
function MostrarBola(){
  bola.style.top = yBola + 'px';
  bola.style.left = xBola + 'px';
}

//Recebe as barras
let barra1 = document.querySelector('div#barra1');
let barra2 = document.querySelector('div#barra2');

//Recebe as posições das barras
let ybarra1 = 167.5;
let ybarra2 = 167.5;

//criação da função de mostrar as barras
function MostrarBarras() {
  barra1.style.top = ybarra1 + 'px';
  barra2.style.top = ybarra2 + 'px';
}

let VerPont1 = 0;
let VerPont2 = 0;

//Determina a velocidade da bola
let Velocidade = 3;

//velocidades (direção)
let vx = 0;
let vy = 0;

//Criação da função do primeiro movimento da bola
function MovimentoInicioBola (){
  let num = 1 + Math.floor(Math.random() * 100);

  //sempre começa no meio (como você fazia)
  xBola = 300;
  yBola = 200;

  if (num <= 50){
    vy = -Velocidade;
    vx = -Velocidade;
  } else {
    vy = Velocidade;
    vx = Velocidade;
  }
}

//Mover sem setTimeout (vai rodar todo frame)
function MoverBola () {
  xBola += vx;
  yBola += vy;
}

//Resetar para a reinicialização do jogo
function Resetar() {
  xBola = 300;
  yBola = 200;
  ybarra1 = 200;
  ybarra2 = 200;

  MovimentoInicioBola();
}
function pontuacao () {
  if (xBola < 0){
    pontPlayer2 += 1;
    Resetar();
  } else if (xBola > larguraCampo - TamBola){
    pontPlayer1 += 1;
    Resetar();
  }
}

function MostrarPontuacao () {
  pont1.style.color = 'white';
  pont1.textContent = pontPlayer1;

  pont2.style.color = 'white';
  pont2.textContent = pontPlayer2;
}

//Colisão do campo (topo/baixo) invertendo vy
function ColisaoBolaCampo () {
  if (yBola <= 0){
    yBola = 0;
    vy = Velocidade; // manda pra baixo
  } else if (yBola >= alturaCampo - TamBola){
    yBola = alturaCampo - TamBola; 
    vy = -Velocidade; // manda pra cima
  }
}

//Colisão entre a bola eas barras
function ColisaoBolaBarrasAABB() {
  const xB1 = larguraCampo * 0.0625;
  const xB2 = larguraCampo * 0.9375;

  const ball = { x: xBola, y: yBola, w: TamBola, h: TamBola };
  const b1   = { x: xB1,   y: ybarra1, w: larguraBarra, h: alturaBarra };
  const b2   = { x: xB2,   y: ybarra2, w: larguraBarra, h: alturaBarra };

  const colisao1 =
    ball.x < b1.x + b1.w && ball.x + ball.w > b1.x &&
    ball.y < b1.y + b1.h && ball.y + ball.h > b1.y;

  const colisao2 =
    ball.x < b2.x + b2.w && ball.x + ball.w > b2.x &&
    ball.y < b2.y + b2.h && ball.y + ball.h > b2.y;

  if (colisao1){ vx = Math.abs(vx) * aceleracao};     // bola vai pra direita
  if (colisao2){ vx = -Math.abs(vx) * aceleracao};    // bola vai pra esquerda
}
//Velocidade das barras
let VelocidadeBarras = 10;

// Flags de tecla pressionada
let teclas = {
  w: false,
  s: false,
  ArrowUp: false,
  ArrowDown: false
};

document.addEventListener('keydown', (event) => {
  if (event.key === 'w' || event.key === 'W') teclas.w = true;
  if (event.key === 's' || event.key === 'S') teclas.s = true;

  if (event.key === 'ArrowUp') teclas.ArrowUp = true;
  if (event.key === 'ArrowDown') teclas.ArrowDown = true;
});

document.addEventListener('keyup', (event) => {
  if (event.key === 'w' || event.key === 'W') teclas.w = false;
  if (event.key === 's' || event.key === 'S') teclas.s = false;

  if (event.key === 'ArrowUp') teclas.ArrowUp = false;
  if (event.key === 'ArrowDown') teclas.ArrowDown = false;
});

// Movimento das barras (executa todo frame no GameLoop)
function AtualizarBarras() {
  if (teclas.w && !teclas.s) ybarra1 -= VelocidadeBarras;
  if (teclas.s && !teclas.w) ybarra1 += VelocidadeBarras;

  if (teclas.ArrowUp && !teclas.ArrowDown) ybarra2 -= VelocidadeBarras;
  if (teclas.ArrowDown && !teclas.ArrowUp) ybarra2 += VelocidadeBarras;
  
  //verificação de saída do campo
  const maxY = alturaCampo - alturaBarra;
ybarra1 = Math.max(0, Math.min(maxY, ybarra1));
ybarra2 = Math.max(0, Math.min(maxY, ybarra2));
}
//cria a função do game loop
function GameLoop () {
  ColisaoBolaBarrasAABB();
  MoverBola();
  ColisaoBolaCampo();
  pontuacao();
  AtualizarBarras();
  MostrarPontuacao();
  MostrarBola();
  MostrarBarras();
  requestAnimationFrame(GameLoop);
}

//Chama e começa o jogo após clicar no botão (uma vez, depois de 3s)
botãoIniciar.addEventListener('click', () => {
  MovimentoInicioBola();
  setTimeout(() => {
    GameLoop();
  }, 3000);
});