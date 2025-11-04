let order = [];
let clickedOrder = [];
let score = 0;

//Mapeamento de cores
const colorMap = {
  0: document.querySelector('.green'),
  1: document.querySelector('.red'),
  2: document.querySelector('.yellow'),
  3: document.querySelector('.blue')
};

//Cria ordem aleatoria de cores
const shuffleOrder = () => {
  const colorOrder = Math.floor(Math.random() * 4);
  order.push(colorOrder);
  clickedOrder = [];

  order.forEach((color, index) => {
    const elementColor = createColorElement(color);
    lightColor(elementColor, index + 1);
  });
};

// Acende a próxima cor
const lightColor = (element, position) => {
  const delay = position + 500;
  setTimeout(() => {
    element.classList.add('selected');
  }, delay - 250);
  setTimeout(() => {
    element.classList.remove('selected');
  }, delay);
};

// Checa se os botões clicados são os memos da ordem gerada
const checkOrder = () => {
  for (let i = 0; i < clickedOrder.length; i++) {
    if (clickedOrder[i] !== order[i]) {
      return gameOver();
    }
  }

  if (clickedOrder.length === order.length) {
    alert(`Pontuação: ${score}\nVocê acertou! Iniciando próximo nível!`);
    nextLevel()
  }
};

// Função para o clique o usuário
const click = (color) => {
  clickedOrder.push(color);
  const element = createColorElement(color);
  element.classList.add('selected');

  setTimeout(() => {
    element.classList.remove('selected');
    checkOrder();
  }, 250);
};

// Retorna o elemento da cor
const createColorElement = (color) => colorMap[color];

// Próximo nível do jogo
const nextLevel = () => {
  score++;
  shuffleOrder();
}

// Game over
const gameOver = () => {
  alert(`Pontuação: ${score}!\nVocê perdeu o jogo!\nClique em OK para iniciar um novo jogo`);
  order = [];
  clickedOrder = [];
  playGame();
}

// Início do jogo
const playGame = () => {
  alert('Bem-vindo ao Gênesis! Iniciando um novo jogo!');
  score = 0;
  nextLevel();
}

// Eventos de clique
colorMap[0].onclick = () => click(0);
colorMap[1].onclick = () => click(1);
colorMap[2].onclick = () => click(2);
colorMap[3].onclick = () => click(3);

// Inicia jogo
playGame()