export default class Game {
  constructor(board, scoreService, gameControl) {
    this.board = board;
    this.scoreService = scoreService;
    this.gameControl = gameControl;
    this.misses = 0;
    this.maxMisses = 5;
    this.goblinTimer = null;
    this.isRunning = false;
  }

  start() {
    this.isRunning = true;
    this.scoreService.reset();
    this.misses = 0;
    this.scoreService.updateMisses(0);
    this.board.clear();

    const gameLoop = () => {
      if (!this.isRunning) return;

      if (this.board.hasGoblin()) {
        this.misses += 1;
        this.scoreService.updateMisses(this.misses);
        this.board.hideGoblin();

        if (this.misses >= this.maxMisses) {
          this.gameOver();
          return;
        }
      }

      this.board.showGoblin();

      this.goblinTimer = setTimeout(gameLoop, 1000);
    };

    gameLoop();
  }

  handleCellClick(cellIndex) {
    if (!this.isRunning) return;

    if (this.board.isGoblinInCell(cellIndex)) {
      this.scoreService.increase();
      this.board.hideGoblin();
    }
  }

  gameOver() {
    this.isRunning = false;
    if (this.goblinTimer) {
      clearTimeout(this.goblinTimer);
      this.goblinTimer = null;
    }
    this.gameControl.showGameOver(this.scoreService.score);
  }

  stop() {
    this.isRunning = false;
    if (this.goblinTimer) {
      clearTimeout(this.goblinTimer);
      this.goblinTimer = null;
    }
  }
}
