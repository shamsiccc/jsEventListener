import '../css/style.css';
import goblinImage from '../css/goblin.png';
import Board from './Board';
import ScoreService from './ScoreService';
import GameControl from './GameControl';
import Game from './Game';

class App {
  constructor() {
    this.board = new Board(4, goblinImage);
    this.scoreService = new ScoreService();
    this.gameControl = new GameControl();
    this.game = null;

    this.init();
  }

  init() {
    this.gameControl.init(
      () => this.startGame(),
      () => this.restartGame(),
    );

    this.setupClickHandler();
    this.resetInterface();
  }

  setupClickHandler() {
    const gameBoard = document.getElementById('game-board');

    gameBoard.addEventListener('click', (event) => {
      const cell = event.target.closest('.cell');
      if (cell && this.game && this.game.isRunning) {
        const cellIndex = parseInt(cell.dataset.index, 10);
        this.game.handleCellClick(cellIndex);

        cell.classList.add('clicked');
        setTimeout(() => cell.classList.remove('clicked'), 200);
      }
    });
  }

  resetInterface() {
    this.scoreService.reset();

    this.board.clear();

    this.gameControl.hideGameOver();

    this.gameControl.enableStartButton();
  }

  startGame() {
    this.gameControl.hideGameOver();
    this.gameControl.disableStartButton();

    this.game = new Game(this.board, this.scoreService, this.gameControl);
    this.game.start();
  }

  restartGame() {
    if (this.game) {
      this.game.stop();
      this.game = null;
    }
    this.resetInterface();

    this.startGame();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new App();
});
